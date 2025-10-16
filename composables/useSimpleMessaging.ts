// Simple messaging composable that works with the existing messages table
// without requiring a conversations table

export interface SimpleMessage {
  id: string;
  created_at: string;
  sender_id: string;
  recipient_id: string;
  property_id?: string;
  subject?: string;
  content: string;
  read_at?: string;
  replied_at?: string;
  // Joined data from getUserMessages
  sender_profile?: {
    id: string;
    name: string;
    picture?: string;
  };
  recipient_profile?: {
    id: string;
    name: string;
    picture?: string;
  };
  property?: {
    id: string;
    title: string;
    price?: number;
    images?: string[];
  };
}

export interface SendSimpleMessageData {
  recipient_id: string;
  property_id: string;
  subject?: string;
  content: string;
}

export default function useSimpleMessaging() {
  const supabase = useSupabaseClient();

  // Send a simple message
  const sendSimpleMessage = async (
    data: SendSimpleMessageData
  ): Promise<SimpleMessage> => {
    try {
      // Get current user session
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session?.user) {
        throw new Error("User must be authenticated");
      }

      // Verify that the property exists
      const { data: property, error: propertyError } = await supabase
        .from("properties")
        .select("id, user_id, title")
        .eq("id", data.property_id)
        .single();

      if (propertyError || !property) {
        throw new Error("Property not found");
      }

      // Create the message
      const messageData = {
        sender_id: session.user.id,
        recipient_id: data.recipient_id,
        property_id: data.property_id,
        subject: data.subject || `Správa ohľadom: ${property.title}`,
        content: data.content,
      };

      const { data: message, error } = await supabase
        .from("messages")
        .insert(messageData)
        .select()
        .single();

      if (error) {
        throw error;
      }

      return message;
    } catch (error: any) {
      console.error("Error sending message:", error);
      throw error;
    }
  };

  // Get messages for a property (conversation-like view)
  const getPropertyMessages = async (
    propertyId: string
  ): Promise<SimpleMessage[]> => {
    try {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session?.user) {
        throw new Error("User must be authenticated");
      }

      const { data, error } = await supabase
        .from("messages")
        .select(
          `
          *,
          sender_profile:profiles!messages_sender_id_fkey(id, name, picture),
          recipient_profile:profiles!messages_recipient_id_fkey(id, name, picture),
          property:properties!messages_property_id_fkey(id, title, price, images)
        `
        )
        .eq("property_id", propertyId)
        .or(
          `sender_id.eq.${session.user.id},recipient_id.eq.${session.user.id}`
        )
        .order("created_at", { ascending: true });

      if (error) {
        throw error;
      }

      return data || [];
    } catch (error: any) {
      console.error("Error fetching property messages:", error);
      throw error;
    }
  };

  // Get user's messages (inbox)
  const getUserMessages = async (): Promise<SimpleMessage[]> => {
    try {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session?.user) {
        throw new Error("User must be authenticated");
      }

      const { data, error } = await supabase
        .from("messages")
        .select(
          `
          *,
          sender_profile:profiles!messages_sender_id_fkey(id, name, picture),
          recipient_profile:profiles!messages_recipient_id_fkey(id, name, picture),
          property:properties!messages_property_id_fkey(id, title, price, images)
        `
        )
        .or(
          `sender_id.eq.${session.user.id},recipient_id.eq.${session.user.id}`
        )
        .order("created_at", { ascending: false });

      if (error) {
        throw error;
      }

      return data || [];
    } catch (error: any) {
      console.error("Error fetching user messages:", error);
      throw error;
    }
  };

  // Mark message as read
  const markMessageAsRead = async (messageId: string): Promise<void> => {
    try {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session?.user) {
        throw new Error("User must be authenticated");
      }

      const { error } = await supabase
        .from("messages")
        .update({ read_at: new Date().toISOString() })
        .eq("id", messageId)
        .eq("recipient_id", session.user.id); // Only recipient can mark as read

      if (error) {
        throw error;
      }
    } catch (error: any) {
      console.error("Error marking message as read:", error);
      throw error;
    }
  };

  // Reply to a message
  const replyToMessage = async (
    originalMessage: any,
    replyContent: string
  ): Promise<SimpleMessage> => {
    try {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session?.user) {
        throw new Error("User must be authenticated");
      }

      // Create reply message
      const replyData = {
        sender_id: session.user.id,
        recipient_id:
          originalMessage.sender_id === session.user.id
            ? originalMessage.recipient_id
            : originalMessage.sender_id,
        property_id: originalMessage.property_id,
        subject: `Re: ${originalMessage.subject || "Správa"}`,
        content: replyContent,
      };

      const { data: message, error } = await supabase
        .from("messages")
        .insert(replyData)
        .select()
        .single();

      if (error) {
        throw error;
      }

      return message;
    } catch (error: any) {
      console.error("Error replying to message:", error);
      throw error;
    }
  };

  return {
    sendSimpleMessage,
    getPropertyMessages,
    getUserMessages,
    markMessageAsRead,
    replyToMessage,
  };
}
