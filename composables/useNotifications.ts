// Notifications composable for real-time message notifications
// Handles unread message count and sound notifications

export const useNotifications = () => {
  const supabase = useSupabaseClient();
  const user = useSupabaseUser();

  // Alternative way to get current user
  const getCurrentUser = async () => {
    const {
      data: { user: authUser },
    } = await supabase.auth.getUser();
    return authUser;
  };

  // State
  const unreadCount = ref(0);
  const isLoading = ref(false);

  // Get unread messages count
  const getUnreadCount = async (): Promise<number> => {
    try {
      let userId = user.value?.id;
      if (!userId) {
        const authUser = await getCurrentUser();
        userId = authUser?.id;
      }

      if (!userId) return 0;

      isLoading.value = true;

      // Get unread messages count for the user
      const { count, error: countError } = await supabase
        .from("messages")
        .select("*", { count: "exact", head: true })
        .eq("recipient_id", userId)
        .is("read_at", null);

      if (countError) {
        console.error("Error fetching unread messages:", countError);
        return 0;
      }

      return count || 0;
    } catch (error) {
      console.error("Error getting unread count:", error);
      return 0;
    } finally {
      isLoading.value = false;
    }
  };

  // Update unread count
  const updateUnreadCount = async () => {
    const previousCount = unreadCount.value;
    const count = await getUnreadCount();
    unreadCount.value = count;

    // Force reactivity update and emit global event
    if (process.client) {
      nextTick(() => {
        // Emit event for other components that might not be using the composable
        window.dispatchEvent(
          new CustomEvent("unread-count-changed", {
            detail: { count, previousCount },
          })
        );
      });
    }
  };

  // Play notification sound
  const playNotificationSound = () => {
    try {
      // Create audio context for notification sound
      const audioContext = new (window.AudioContext ||
        (window as any).webkitAudioContext)();

      // Create a simple notification beep
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);

      oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
      oscillator.frequency.setValueAtTime(600, audioContext.currentTime + 0.1);

      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(
        0.01,
        audioContext.currentTime + 0.3
      );

      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.3);
    } catch (error) {
      console.warn("Could not play notification sound:", error);
    }
  };

  // Subscribe to new messages globally
  const subscribeToNewMessages = async () => {
    let userId = user.value?.id;
    if (!userId) {
      const authUser = await getCurrentUser();
      userId = authUser?.id;
    }

    if (!userId) return null;

    const subscription = supabase
      .channel("global-messages")
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "messages",
        },
        async (payload) => {
          // Check if this message is for the current user
          if (
            payload.new.recipient_id === userId &&
            payload.new.sender_id !== userId
          ) {
            // This is a new message for the current user
            await updateUnreadCount();
            playNotificationSound();
          }
        }
      )
      .subscribe();

    return subscription;
  };

  // Mark messages as read for a property
  const markPropertyMessagesAsRead = async (propertyId: string) => {
    try {
      let userId = user.value?.id;
      if (!userId) {
        const authUser = await getCurrentUser();
        userId = authUser?.id;
      }

      if (!userId) {
        return;
      }

      const { data, error } = await supabase
        .from("messages")
        .update({ read_at: new Date().toISOString() })
        .eq("property_id", propertyId)
        .eq("recipient_id", userId)
        .is("read_at", null)
        .select("id");

      if (error) {
        console.error("❌ Error marking property messages as read:", error);
        return;
      }

      const updatedCount = data?.length || 0;
      // Update unread count
      if (updatedCount > 0) {
        await updateUnreadCount();

        // Emit global event to update all UI components
        if (process.client) {
          window.dispatchEvent(new CustomEvent("force-update-unread-count"));
        }
      }
    } catch (error) {
      console.error("❌ Error marking property messages as read:", error);
    }
  };

  // Initialize notifications
  const initializeNotifications = async () => {
    let userId = user.value?.id;
    if (!userId) {
      const authUser = await getCurrentUser();
      userId = authUser?.id;
    }

    if (!userId) {
      return;
    }

    await updateUnreadCount();

    // Listen for messages marked as read events
    if (process.client) {
      window.addEventListener("messages-marked-read", async (event: any) => {
        await updateUnreadCount();
      });
    }

    return await subscribeToNewMessages();
  };

  return {
    unreadCount: readonly(unreadCount),
    isLoading: readonly(isLoading),
    getUnreadCount,
    updateUnreadCount,
    playNotificationSound,
    subscribeToNewMessages,
    markPropertyMessagesAsRead,
    initializeNotifications,
  };
};
