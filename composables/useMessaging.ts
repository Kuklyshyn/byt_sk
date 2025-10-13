// Messaging composable for user-to-user communication
// Handles conversations, messages, and real-time updates

export interface Conversation {
  id: string;
  ad_id: string;
  buyer_id: string;
  seller_id: string;
  created_at: string;
  updated_at: string;
  // Joined data
  ads?: {
    id: string;
    title: string;
    price: number;
    images: string[];
    status: string;
  };
  buyer_profile?: {
    id: string;
    name: string;
    picture: string;
  };
  seller_profile?: {
    id: string;
    name: string;
    picture: string;
  };
  last_message?: {
    content: string;
    created_at: string;
    sender_id: string;
  };
  unread_count?: number;
}

export interface Message {
  id: string;
  conversation_id: string;
  sender_id: string;
  content: string;
  is_read: boolean;
  created_at: string;
  updated_at: string;
  // Joined data
  sender_profile?: {
    id: string;
    name: string;
    picture: string;
  };
}

export interface CreateConversationData {
  ad_id: string;
  seller_id: string;
  initial_message: string;
}

export interface SendMessageData {
  conversation_id: string;
  content: string;
}

export const useMessaging = () => {
  const supabase = useSupabaseClient();

  // Get or create conversation
  const getOrCreateConversation = async (
    data: CreateConversationData
  ): Promise<Conversation> => {
    try {
      // Get current user session
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session?.user) {
        throw new Error("User must be authenticated");
      }

      // Verify that the ad exists and get seller info
      const { data: ad, error: adError } = await supabase
        .from("ads")
        .select("id, user_id, title")
        .eq("id", data.ad_id)
        .maybeSingle();

      if (adError || !ad) {
        throw new Error("Advertisement not found");
      }

      if (ad.user_id !== data.seller_id) {
        throw new Error("Seller ID does not match ad owner");
      }

      if (session.user.id === data.seller_id) {
        console.warn("Attempt to message self:", {
          userId: session.user.id,
          sellerId: data.seller_id,
          adId: data.ad_id,
        });
        throw new Error("Cannot message yourself");
      }

      // Check if conversation already exists
      const { data: existingConversation, error: findError } = await supabase
        .from("conversations")
        .select(
          `
          *,
          ads:ad_id (
            id,
            title,
            price,
            images,
            status
          )
        `
        )
        .eq("ad_id", data.ad_id)
        .eq("buyer_id", session.user.id)
        .maybeSingle();

      if (existingConversation && !findError) {
        // Fetch buyer and seller profiles separately
        const [buyerProfile, sellerProfile] = await Promise.all([
          supabase
            .from("profiles")
            .select("id, name, picture")
            .eq("id", existingConversation.buyer_id)
            .maybeSingle(),
          supabase
            .from("profiles")
            .select("id, name, picture")
            .eq("id", existingConversation.seller_id)
            .maybeSingle(),
        ]);

        return {
          ...existingConversation,
          buyer_profile: buyerProfile.data,
          seller_profile: sellerProfile.data,
        };
      }

      if (existingConversation && !findError) {
        return existingConversation;
      }

      // Create new conversation
      const { data: newConversation, error: createError } = await supabase
        .from("conversations")
        .insert({
          ad_id: data.ad_id,
          buyer_id: session.user.id,
          seller_id: data.seller_id,
        })
        .select(
          `
          *,
          ads:ad_id (
            id,
            title,
            price,
            images,
            status
          )
        `
        )
        .single();

      if (createError) {
        throw createError;
      }

      // Fetch buyer and seller profiles separately
      const [buyerProfile, sellerProfile] = await Promise.all([
        supabase
          .from("profiles")
          .select("id, name, picture")
          .eq("id", newConversation.buyer_id)
          .maybeSingle(),
        supabase
          .from("profiles")
          .select("id, name, picture")
          .eq("id", newConversation.seller_id)
          .maybeSingle(),
      ]);

      const conversationWithProfiles = {
        ...newConversation,
        buyer_profile: buyerProfile.data,
        seller_profile: sellerProfile.data,
      };

      // Send initial message
      if (data.initial_message.trim()) {
        await sendMessage({
          conversation_id: conversationWithProfiles.id,
          content: data.initial_message.trim(),
        });
      }

      return conversationWithProfiles;
    } catch (error) {
      console.error("Error creating conversation:", error);
      console.error("Conversation data:", {
        ad_id: data.ad_id,
        seller_id: data.seller_id,
        initial_message: data.initial_message,
      });
      throw error;
    }
  };

  // Get user's conversations
  const getUserConversations = async (): Promise<Conversation[]> => {
    try {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session?.user) {
        return [];
      }

      const { data, error } = await supabase
        .from("conversations")
        .select(
          `
          *,
          ads:ad_id (
            id,
            title,
            price,
            images,
            status
          )
        `
        )
        .or(`buyer_id.eq.${session.user.id},seller_id.eq.${session.user.id}`)
        .order("updated_at", { ascending: false });

      if (error) {
        throw error;
      }

      // Get profiles, last message and unread count for each conversation
      const conversationsWithMessages = await Promise.all(
        (data || []).map(async (conversation) => {
          // Get buyer and seller profiles
          const [buyerProfile, sellerProfile] = await Promise.all([
            supabase
              .from("profiles")
              .select("id, name, picture")
              .eq("id", conversation.buyer_id)
              .maybeSingle(),
            supabase
              .from("profiles")
              .select("id, name, picture")
              .eq("id", conversation.seller_id)
              .maybeSingle(),
          ]);

          // Get last message
          const { data: lastMessage } = await supabase
            .from("messages")
            .select("content, created_at, sender_id")
            .eq("conversation_id", conversation.id)
            .order("created_at", { ascending: false })
            .limit(1)
            .maybeSingle();

          // Get unread count
          const { count: unreadCount } = await supabase
            .from("messages")
            .select("*", { count: "exact", head: true })
            .eq("conversation_id", conversation.id)
            .eq("is_read", false)
            .neq("sender_id", session.user.id);

          return {
            ...conversation,
            buyer_profile: buyerProfile.data,
            seller_profile: sellerProfile.data,
            last_message: lastMessage,
            unread_count: unreadCount || 0,
          };
        })
      );

      return conversationsWithMessages;
    } catch (error) {
      console.error("Error fetching conversations:", error);
      return [];
    }
  };

  // Get conversation messages
  const getConversationMessages = async (
    conversationId: string
  ): Promise<Message[]> => {
    try {
      const { data, error } = await supabase
        .from("messages")
        .select("*")
        .eq("conversation_id", conversationId)
        .order("created_at", { ascending: true });

      if (error) {
        throw error;
      }

      // Fetch sender profiles for each message
      const messagesWithProfiles = await Promise.all(
        (data || []).map(async (message) => {
          const { data: senderProfile } = await supabase
            .from("profiles")
            .select("id, name, picture")
            .eq("id", message.sender_id)
            .maybeSingle();

          return {
            ...message,
            sender_profile: senderProfile,
          };
        })
      );

      return messagesWithProfiles;
    } catch (error) {
      console.error("Error fetching messages:", error);
      return [];
    }
  };

  // Send email notification for new message (enhanced version with better logging and validation)
  const sendMessageEmailNotification = async (
    conversationId: string,
    message: any,
    senderProfile: any
  ) => {
    try {
      // Validate input parameters
      if (!conversationId || !message || !message.id || !message.sender_id) {
        console.error("❌ Invalid parameters for email notification:", {
          conversationId,
          messageId: message?.id,
          senderId: message?.sender_id,
        });
        return;
      }

      // Get conversation details to find recipient email
      const { data: conversation, error: conversationError } = await supabase
        .from("conversations")
        .select("*, ads(title)")
        .eq("id", conversationId)
        .single();

      if (conversationError) {
        console.error(
          "❌ Error fetching conversation for email notification:",
          {
            conversationId,
            error: conversationError,
          }
        );
        return;
      }

      if (!conversation) {
        return;
      }

      // Determine recipient ID (not the sender)
      const recipientId =
        message.sender_id === conversation.buyer_id
          ? conversation.seller_id
          : conversation.buyer_id;

      const senderRole =
        message.sender_id === conversation.buyer_id ? "buyer" : "seller";
      const recipientRole =
        recipientId === conversation.buyer_id ? "buyer" : "seller";

      // Get recipient profile with email
      const { data: recipient, error: profileError } = await supabase
        .from("profiles")
        .select("email, name")
        .eq("id", recipientId)
        .single();

      // Use the email from profile (should be populated by database triggers)
      let recipientEmail = recipient?.email;

      if (profileError) {
        console.error("❌ Error fetching recipient profile:", {
          recipientId,
          error: profileError,
        });
        // Continue with fallback email
      }

      if (!recipient) {
        console.warn("⚠️ Recipient profile not found:", {
          recipientId,
          recipientRole,
        });
        // Continue with fallback email
      }

      if (!recipientEmail) {
        console.warn("⚠️ Recipient email not found in profile or auth.users:", {
          recipientId,
          recipientName: recipient?.name,
          recipientRole,
        });
        recipientEmail = "kuklishinnick@gmail.com"; // fallback to test email
      }

      // TEMPORARY FIX: In development, send all emails to test address due to Resend limitations
      const originalRecipientEmail = recipientEmail;
      const isDevelopment = process.env.NODE_ENV !== "production";

      if (isDevelopment && recipientEmail !== "kuklishinnick@gmail.com") {
        recipientEmail = "kuklishinnick@gmail.com";
      }

      const isUsingFallback =
        recipientEmail === "kuklishinnick@gmail.com" &&
        originalRecipientEmail !== "kuklishinnick@gmail.com";

      const emailResult = await $fetch("/api/send-message-notification", {
        method: "POST",
        body: {
          conversation_id: conversationId,
          sender_name: senderProfile?.name || "Користувач",
          message_content: message.content,
          recipient_email: recipientEmail,
          ad_title: conversation.ads?.title || "Інзерат",
          original_recipient_name: recipient?.name,
          original_recipient_email: isDevelopment
            ? originalRecipientEmail
            : recipientEmail,
          is_development_redirect:
            isDevelopment && recipientEmail !== originalRecipientEmail,
        },
      });

      return {
        success: true,
        recipientEmail,
        recipientRole,
        senderRole,
        isUsingFallback,
      };
    } catch (error) {
      console.error("❌ Error sending message email notification:", {
        conversationId,
        messageId: message?.id,
        senderId: message?.sender_id,
        error:
          error instanceof Error
            ? {
                message: error.message,
                stack: error.stack,
              }
            : error,
        timestamp: new Date().toISOString(),
      });

      // Don't throw error - message should still be sent even if email fails
      return {
        success: false,
        error: error instanceof Error ? error.message : String(error),
      };
    }
  };

  // Send message
  const sendMessage = async (data: SendMessageData): Promise<Message> => {
    try {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session?.user) {
        throw new Error("User must be authenticated");
      }

      const { data: message, error } = await supabase
        .from("messages")
        .insert({
          conversation_id: data.conversation_id,
          sender_id: session.user.id,
          content: data.content.trim(),
        })
        .select("*")
        .single();

      if (error) {
        throw error;
      }

      // Fetch sender profile
      const { data: senderProfile } = await supabase
        .from("profiles")
        .select("id, name, picture")
        .eq("id", message.sender_id)
        .maybeSingle();

      // Send email notification to recipient
      await sendMessageEmailNotification(
        data.conversation_id,
        message,
        senderProfile
      );

      return {
        ...message,
        sender_profile: senderProfile,
      };
    } catch (error) {
      console.error("Error sending message:", error);
      throw error;
    }
  };

  // Mark messages as read
  const markMessagesAsRead = async (conversationId: string): Promise<void> => {
    try {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session?.user) {
        return;
      }

      const { data, error } = await supabase
        .from("messages")
        .update({ is_read: true })
        .eq("conversation_id", conversationId)
        .neq("sender_id", session.user.id)
        .eq("is_read", false)
        .select("id");

      if (error) {
        console.error("❌ Error in markMessagesAsRead:", error);
        throw error;
      }

      const updatedCount = data?.length || 0;

      // Trigger unread count update by emitting an event
      if (updatedCount > 0 && process.client) {
        window.dispatchEvent(
          new CustomEvent("messages-marked-read", {
            detail: { conversationId, updatedCount },
          })
        );
      }
    } catch (error) {
      console.error("❌ Error marking messages as read:", error);
    }
  };

  // Get conversation by ID
  const getConversation = async (
    conversationId: string
  ): Promise<Conversation | null> => {
    try {
      const { data, error } = await supabase
        .from("conversations")
        .select(
          `
          *,
          ads:ad_id (
            id,
            title,
            price,
            images,
            status
          )
        `
        )
        .eq("id", conversationId)
        .maybeSingle();

      if (error) {
        throw error;
      }

      if (!data) {
        throw new Error("Conversation not found");
      }

      // Fetch buyer and seller profiles separately
      const [buyerProfile, sellerProfile] = await Promise.all([
        supabase
          .from("profiles")
          .select("id, name, picture")
          .eq("id", data.buyer_id)
          .maybeSingle(),
        supabase
          .from("profiles")
          .select("id, name, picture")
          .eq("id", data.seller_id)
          .maybeSingle(),
      ]);

      return {
        ...data,
        buyer_profile: buyerProfile.data,
        seller_profile: sellerProfile.data,
      };
    } catch (error) {
      console.error("Error fetching conversation:", error);
      return null;
    }
  };

  // Subscribe to new messages in a conversation
  const subscribeToMessages = (
    conversationId: string,
    callback: (message: Message) => void
  ) => {
    const subscription = supabase
      .channel(`messages:${conversationId}`)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "messages",
          filter: `conversation_id=eq.${conversationId}`,
        },
        async (payload) => {
          // Fetch the complete message with profile data
          const { data: message } = await supabase
            .from("messages")
            .select("*")
            .eq("id", payload.new.id)
            .maybeSingle();

          if (message) {
            // Fetch sender profile
            const { data: senderProfile } = await supabase
              .from("profiles")
              .select("id, name, picture")
              .eq("id", message.sender_id)
              .maybeSingle();

            callback({
              ...message,
              sender_profile: senderProfile,
            });
          }
        }
      )
      .subscribe();

    return subscription;
  };

  // Use localized date formatting
  const { formatRelativeTime } = useLocalization();

  // Format date for messages
  const formatMessageDate = (dateString: string): string => {
    return formatRelativeTime(dateString);
  };

  return {
    getOrCreateConversation,
    getUserConversations,
    getConversationMessages,
    sendMessage,
    markMessagesAsRead,
    getConversation,
    subscribeToMessages,
    formatMessageDate,
  };
};
