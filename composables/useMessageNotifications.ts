// Composable for message notifications

export default function useMessageNotifications() {
  const supabase = useSupabaseClient();
  const user = useSupabaseUser();

  const unreadCount = ref(0);
  const isLoading = ref(false);

  // Get unread messages count
  const getUnreadCount = async (): Promise<number> => {
    if (!user.value) return 0;

    try {
      const { count, error } = await supabase
        .from("messages")
        .select("*", { count: "exact", head: true })
        .eq("recipient_id", user.value.id)
        .is("read_at", null);

      if (error) {
        console.error("Error getting unread count:", error);
        return 0;
      }

      return count || 0;
    } catch (error) {
      console.error("Error getting unread count:", error);
      return 0;
    }
  };

  // Update unread count
  const updateUnreadCount = async () => {
    if (!user.value) {
      unreadCount.value = 0;
      return;
    }

    isLoading.value = true;
    try {
      const count = await getUnreadCount();
      unreadCount.value = count;
    } catch (error) {
      console.error("Error updating unread count:", error);
      unreadCount.value = 0;
    } finally {
      isLoading.value = false;
    }
  };

  // Subscribe to new messages
  const subscribeToMessages = () => {
    if (!user.value) return;

    const channel = supabase
      .channel("messages")
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "messages",
          filter: `recipient_id=eq.${user.value.id}`,
        },
        () => {
          // New message received, update count
          updateUnreadCount();
        }
      )
      .on(
        "postgres_changes",
        {
          event: "UPDATE",
          schema: "public",
          table: "messages",
          filter: `recipient_id=eq.${user.value.id}`,
        },
        () => {
          // Message updated (possibly marked as read), update count
          updateUnreadCount();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  };

  // Initialize on user change
  watch(
    user,
    (newUser) => {
      if (newUser) {
        updateUnreadCount();
      } else {
        unreadCount.value = 0;
      }
    },
    { immediate: true }
  );

  return {
    unreadCount: readonly(unreadCount),
    isLoading: readonly(isLoading),
    updateUnreadCount,
    subscribeToMessages,
  };
}
