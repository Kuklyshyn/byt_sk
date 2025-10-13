// Notification system composable for managing user notifications
// Handles in-app notifications, email notifications, and lifecycle management

export interface Notification {
  id: string;
  user_id: string;
  type: string;
  title: string;
  message: string;
  data: any;
  read: boolean;
  created_at: string;
  updated_at: string;
}

export interface NotificationStats {
  total: number;
  unread: number;
  byType: Record<string, number>;
}

export const useNotificationSystem = () => {
  const supabase = useSupabaseClient();
  const user = useSupabaseUser();

  // State
  const notifications = ref<Notification[]>([]);
  const unreadCount = ref(0);
  const isLoading = ref(false);

  // Get user notifications
  const getNotifications = async (
    limit: number = 50,
    offset: number = 0
  ): Promise<Notification[]> => {
    try {
      if (!user.value?.id) return [];

      isLoading.value = true;

      const { data, error } = await supabase
        .from("notifications")
        .select("*")
        .eq("user_id", user.value.id)
        .order("created_at", { ascending: false })
        .range(offset, offset + limit - 1);

      if (error) {
        console.error("Error fetching notifications:", error);
        throw error;
      }

      return data || [];
    } catch (error) {
      console.error("Error getting notifications:", error);
      return [];
    } finally {
      isLoading.value = false;
    }
  };

  // Get notification statistics
  const getNotificationStats = async (): Promise<NotificationStats> => {
    try {
      if (!user.value?.id) {
        return { total: 0, unread: 0, byType: {} };
      }

      const { data, error } = await supabase
        .from("notifications")
        .select("type, read")
        .eq("user_id", user.value.id);

      if (error) {
        console.error("Error fetching notification stats:", error);
        throw error;
      }

      const stats: NotificationStats = {
        total: data?.length || 0,
        unread: data?.filter((n) => !n.read).length || 0,
        byType: {},
      };

      // Count by type
      data?.forEach((notification) => {
        stats.byType[notification.type] =
          (stats.byType[notification.type] || 0) + 1;
      });

      return stats;
    } catch (error) {
      console.error("Error getting notification stats:", error);
      return { total: 0, unread: 0, byType: {} };
    }
  };

  // Mark notification as read
  const markAsRead = async (notificationId: string): Promise<void> => {
    try {
      const { error } = await supabase.rpc("mark_notification_as_read", {
        notification_id: notificationId,
      });

      if (error) {
        console.error("Error marking notification as read:", error);
        throw error;
      }

      // Update local state
      const notification = notifications.value.find(
        (n) => n.id === notificationId
      );
      if (notification && !notification.read) {
        notification.read = true;
        unreadCount.value = Math.max(0, unreadCount.value - 1);
      }
    } catch (error) {
      console.error("Error marking notification as read:", error);
      throw error;
    }
  };

  // Mark all notifications as read
  const markAllAsRead = async (): Promise<void> => {
    try {
      const { error } = await supabase.rpc("mark_all_notifications_as_read");

      if (error) {
        console.error("Error marking all notifications as read:", error);
        throw error;
      }

      // Update local state
      notifications.value.forEach((notification) => {
        notification.read = true;
      });
      unreadCount.value = 0;
    } catch (error) {
      console.error("Error marking all notifications as read:", error);
      throw error;
    }
  };

  // Delete notification
  const deleteNotification = async (notificationId: string): Promise<void> => {
    try {
      const { error } = await supabase
        .from("notifications")
        .delete()
        .eq("id", notificationId)
        .eq("user_id", user.value?.id);

      if (error) {
        console.error("Error deleting notification:", error);
        throw error;
      }

      // Update local state
      const index = notifications.value.findIndex(
        (n) => n.id === notificationId
      );
      if (index > -1) {
        const notification = notifications.value[index];
        if (!notification.read) {
          unreadCount.value = Math.max(0, unreadCount.value - 1);
        }
        notifications.value.splice(index, 1);
      }
    } catch (error) {
      console.error("Error deleting notification:", error);
      throw error;
    }
  };

  // Subscribe to real-time notifications
  const subscribeToNotifications = () => {
    if (!user.value?.id) return null;

    const subscription = supabase
      .channel(`notifications:${user.value.id}`)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "notifications",
          filter: `user_id=eq.${user.value.id}`,
        },
        (payload) => {
          const newNotification = payload.new as Notification;
          notifications.value.unshift(newNotification);
          if (!newNotification.read) {
            unreadCount.value += 1;
          }

          // Show browser notification if permission granted
          showBrowserNotification(newNotification);
        }
      )
      .on(
        "postgres_changes",
        {
          event: "UPDATE",
          schema: "public",
          table: "notifications",
          filter: `user_id=eq.${user.value.id}`,
        },
        (payload) => {
          const updatedNotification = payload.new as Notification;
          const index = notifications.value.findIndex(
            (n) => n.id === updatedNotification.id
          );
          if (index > -1) {
            const oldNotification = notifications.value[index];
            notifications.value[index] = updatedNotification;

            // Update unread count
            if (oldNotification.read !== updatedNotification.read) {
              if (updatedNotification.read) {
                unreadCount.value = Math.max(0, unreadCount.value - 1);
              } else {
                unreadCount.value += 1;
              }
            }
          }
        }
      )
      .subscribe();

    return subscription;
  };

  // Show browser notification
  const showBrowserNotification = (notification: Notification) => {
    if (!("Notification" in window)) return;

    if (Notification.permission === "granted") {
      new Notification(notification.title, {
        body: notification.message,
        icon: "/favicon.ico",
        tag: notification.id,
      });
    } else if (Notification.permission !== "denied") {
      Notification.requestPermission().then((permission) => {
        if (permission === "granted") {
          new Notification(notification.title, {
            body: notification.message,
            icon: "/favicon.ico",
            tag: notification.id,
          });
        }
      });
    }
  };

  // Request notification permission
  const requestNotificationPermission = async (): Promise<boolean> => {
    if (!("Notification" in window)) {
      console.warn("This browser does not support notifications");
      return false;
    }

    if (Notification.permission === "granted") {
      return true;
    }

    if (Notification.permission !== "denied") {
      const permission = await Notification.requestPermission();
      return permission === "granted";
    }

    return false;
  };

  // Load initial notifications
  const loadNotifications = async () => {
    try {
      const data = await getNotifications();
      notifications.value = data;

      const stats = await getNotificationStats();
      unreadCount.value = stats.unread;
    } catch (error) {
      console.error("Error loading notifications:", error);
    }
  };

  // Format notification date
  const formatNotificationDate = (dateString: string): string => {
    const { formatRelativeTime } = useLocalization();
    return formatRelativeTime(dateString);
  };

  // Get notification icon based on type
  const getNotificationIcon = (type: string): string => {
    const icons: Record<string, string> = {
      ad_expired: "⏰",
      ad_expiring_soon: "⚠️",
      ad_renewal_reminder: "🔄",
      message_received: "💬",
      ad_sold: "✅",
      system: "🔔",
      default: "📢",
    };

    return icons[type] || icons.default;
  };

  // Get notification color based on type
  const getNotificationColor = (type: string): string => {
    const colors: Record<string, string> = {
      ad_expired: "text-red-600",
      ad_expiring_soon: "text-yellow-600",
      ad_renewal_reminder: "text-blue-600",
      message_received: "text-green-600",
      ad_sold: "text-green-600",
      system: "text-gray-600",
      default: "text-gray-600",
    };

    return colors[type] || colors.default;
  };

  // Initialize notifications on mount
  onMounted(() => {
    if (user.value?.id) {
      loadNotifications();
    }
  });

  // Watch for user changes
  watch(user, (newUser) => {
    if (newUser?.id) {
      loadNotifications();
    } else {
      notifications.value = [];
      unreadCount.value = 0;
    }
  });

  return {
    // State
    notifications: readonly(notifications),
    unreadCount: readonly(unreadCount),
    isLoading: readonly(isLoading),

    // Methods
    getNotifications,
    getNotificationStats,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    subscribeToNotifications,
    requestNotificationPermission,
    loadNotifications,
    formatNotificationDate,
    getNotificationIcon,
    getNotificationColor,
  };
};
