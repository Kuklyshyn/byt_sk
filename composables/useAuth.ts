// Authentication composable for Topbyt
// Provides authentication state management and Google OAuth integration

export const useAuth = () => {
  const supabase = useSupabaseClient();
  const user = useSupabaseUser();

  // Sign in with Google OAuth
  const signInWithGoogle = async () => {
    try {
      const config = useRuntimeConfig();
      const baseUrl = config.public.baseUrl || "http://localhost:3001";

      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${baseUrl}/auth/callback`,
          scopes: "openid email profile",
        },
      });

      if (error) {
        throw error;
      }
    } catch (error) {
      if (process.dev) {
        console.error("Error signing in with Google:", error);
      }
      throw error;
    }
  };

  // Sign out
  const signOut = async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) {
        throw error;
      }

      // Redirect to home page after sign out
      await navigateTo("/");
    } catch (error) {
      if (process.dev) {
        console.error("Error signing out:", error);
      }
      throw error;
    }
  };

  // Get user profile from database
  const getUserProfile = async () => {
    if (!user.value) return null;

    try {
      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.value.id)
        .single();

      if (error) {
        throw error;
      }

      return data;
    } catch (error) {
      if (process.dev) {
        console.error("Error fetching user profile:", error);
      }
      return null;
    }
  };

  // Update user profile
  const updateUserProfile = async (profileData: {
    name?: string;
    phone?: string;
    location?: string;
  }) => {
    if (!user.value) {
      throw new Error("User not authenticated");
    }

    try {
      const { data, error } = await supabase
        .from("profiles")
        .update({
          ...profileData,
          updated_at: new Date().toISOString(),
        })
        .eq("id", user.value.id)
        .select()
        .single();

      if (error) {
        throw error;
      }

      return data;
    } catch (error) {
      if (process.dev) {
        console.error("Error updating user profile:", error);
      }
      throw error;
    }
  };

  // Check if user is authenticated
  const isAuthenticated = computed(() => !!user.value);

  // Get user display name
  const userDisplayName = computed(() => {
    if (!user.value) return null;
    return (
      user.value.user_metadata?.name ||
      user.value.user_metadata?.full_name ||
      user.value.email?.split("@")[0] ||
      "Používateľ"
    );
  });

  // Get user avatar
  const userAvatar = computed(() => {
    if (!user.value) return null;

    // Get user avatar from metadata

    let avatarUrl =
      user.value.user_metadata?.picture ||
      user.value.user_metadata?.avatar_url ||
      user.value.user_metadata?.photo ||
      user.value.user_metadata?.image ||
      null;

    // If it's a Google avatar URL, try to make it more reliable
    if (avatarUrl && avatarUrl.includes("googleusercontent.com")) {
      // Remove size parameter and add a more reliable one
      avatarUrl = avatarUrl.replace(/=s\d+.*$/, "=s96-c");
    }

    return avatarUrl;
  });

  return {
    user: readonly(user),
    isAuthenticated,
    userDisplayName,
    userAvatar,
    signInWithGoogle,
    signOut,
    getUserProfile,
    updateUserProfile,
  };
};
