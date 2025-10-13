// User profile management composable
// Provides comprehensive profile operations with Supabase integration

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  picture?: string;
  phone?: string;
  location?: string;
  created_at: string;
  updated_at: string;
}

export const useProfile = () => {
  const supabase = useSupabaseClient();
  const user = useSupabaseUser();

  // Get current user profile
  const getProfile = async (): Promise<UserProfile | null> => {
    if (!user.value?.id) return null;

    try {
      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.value.id)
        .single();

      if (error) {
        // If profile doesn't exist, return null instead of throwing
        if (error.code === "PGRST116") {
          return null;
        }
        throw error;
      }

      return data;
    } catch (error) {
      console.error("Error fetching profile:", error);
      return null;
    }
  };

  // Update user profile
  const updateProfile = async (
    profileData: Partial<Pick<UserProfile, "name" | "phone" | "location">>
  ) => {
    if (!user.value?.id) {
      throw new Error("User not authenticated or user ID is missing");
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
      console.error("Error updating profile:", error);
      throw error;
    }
  };

  // Check if profile exists and create if not
  const ensureProfile = async (): Promise<UserProfile | null> => {
    if (!user.value) return null;

    try {
      // First try to get existing profile
      let profile = await getProfile();

      if (!profile) {
        // Create profile if it doesn't exist
        const { data, error } = await supabase
          .from("profiles")
          .insert({
            id: user.value.id,
            email: user.value.email!,
            name:
              user.value.user_metadata?.name ||
              user.value.user_metadata?.full_name ||
              user.value.email?.split("@")[0] ||
              "Používateľ",
            picture: user.value.user_metadata?.picture || null,
          })
          .select()
          .single();

        if (error) {
          throw error;
        }

        profile = data;
      }

      return profile;
    } catch (error) {
      console.error("Error ensuring profile:", error);
      return null;
    }
  };

  // Validate profile data
  const validateProfile = (profileData: Partial<UserProfile>) => {
    const errors: Record<string, string> = {};

    if (profileData.name !== undefined) {
      if (!profileData.name || profileData.name.trim().length < 2) {
        errors.name = "Meno musí mať aspoň 2 znaky";
      }
      if (profileData.name.trim().length > 100) {
        errors.name = "Meno môže mať maximálne 100 znakov";
      }
    }

    if (profileData.phone !== undefined && profileData.phone) {
      const phoneRegex = /^(\+421|0)[0-9]{9}$/;
      if (!phoneRegex.test(profileData.phone.replace(/\s/g, ""))) {
        errors.phone =
          "Neplatné telefónne číslo (použite formát +421xxxxxxxxx alebo 0xxxxxxxxx)";
      }
    }

    if (profileData.location !== undefined && profileData.location) {
      if (profileData.location.trim().length > 100) {
        errors.location = "Lokalita môže mať maximálne 100 znakov";
      }
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors,
    };
  };

  // Format phone number for display
  const formatPhoneNumber = (phone: string | null | undefined): string => {
    if (!phone) return "";

    const cleaned = phone.replace(/\s/g, "");

    if (cleaned.startsWith("+421")) {
      return `+421 ${cleaned.slice(4, 7)} ${cleaned.slice(
        7,
        10
      )} ${cleaned.slice(10)}`;
    }

    if (cleaned.startsWith("0")) {
      return `${cleaned.slice(0, 4)} ${cleaned.slice(4, 7)} ${cleaned.slice(
        7
      )}`;
    }

    return phone;
  };

  // Get profile completion percentage
  const getProfileCompletion = (profile: UserProfile | null): number => {
    if (!profile) return 0;

    const fields = ["name", "email", "phone", "location"];
    const completedFields = fields.filter((field) => {
      const value = profile[field as keyof UserProfile];
      return value && value.toString().trim().length > 0;
    });

    return Math.round((completedFields.length / fields.length) * 100);
  };

  // Check if profile is complete enough for selling
  const canSell = (profile: UserProfile | null): boolean => {
    if (!profile) return false;
    return !!(profile.name && profile.phone);
  };

  return {
    getProfile,
    updateProfile,
    ensureProfile,
    validateProfile,
    formatPhoneNumber,
    getProfileCompletion,
    canSell,
  };
};
