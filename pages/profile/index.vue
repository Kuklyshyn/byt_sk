<template>
  <div class="container mx-auto px-4 py-8">
    <div class="max-w-2xl mx-auto">
      <h1 class="text-3xl font-bold text-teal-800 mb-8">Môj profil</h1>

      <!-- Not authenticated message -->
      <div
        v-if="!isAuthenticated && !isLoading"
        class="bg-yellow-50 border border-yellow-200 rounded-lg p-6 text-center"
      >
        <h2 class="text-xl font-semibold text-yellow-800 mb-4">
          Nie ste prihlásený
        </h2>
        <p class="text-yellow-700 mb-4">
          Pre prístup k profilu sa musíte prihlásiť.
        </p>
        <NuxtLink
          to="/"
          class="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-medium transition-colors"
        >
          Späť na hlavnú a prihlásiť sa
        </NuxtLink>
      </div>

      <!-- Loading state -->
      <div
        v-else-if="isLoading"
        class="bg-white rounded-lg shadow-sm p-8 text-center"
      >
        <div
          class="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500 mx-auto mb-4"
        ></div>
        <p class="text-gray-600">Načítavam profil...</p>
      </div>

      <!-- Profile form -->
      <div v-else class="bg-white rounded-lg shadow-sm p-8">
        <form @submit.prevent="handleSubmit">
          <!-- User info -->
          <div
            class="flex items-center space-x-6 mb-8 pb-8 border-b border-gray-200"
          >
            <div
              class="h-20 w-20 rounded-full bg-orange-500 flex items-center justify-center"
            >
              <span class="text-white text-2xl font-medium">
                {{ (userDisplayName || "U").charAt(0).toUpperCase() }}
              </span>
            </div>

            <div class="flex-1">
              <h2 class="text-xl font-semibold text-gray-900">
                {{ userDisplayName || "Používateľ" }}
              </h2>
              <p class="text-gray-600">
                {{ user?.email || supabaseUser?.email }}
              </p>
            </div>
          </div>

          <!-- Form fields -->
          <div class="space-y-6">
            <!-- Name field -->
            <div>
              <label
                for="name"
                class="block text-sm font-medium text-gray-700 mb-2"
              >
                Meno *
              </label>
              <input
                id="name"
                v-model="form.name"
                type="text"
                required
                class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-orange-500 focus:border-orange-500"
                placeholder="Vaše meno"
              />
            </div>

            <!-- Phone field -->
            <div>
              <label
                for="phone"
                class="block text-sm font-medium text-gray-700 mb-2"
              >
                Telefónne číslo
              </label>
              <input
                id="phone"
                v-model="form.phone"
                type="tel"
                class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-orange-500 focus:border-orange-500"
                placeholder="+421 xxx xxx xxx"
              />
            </div>

            <!-- Location field -->
            <div>
              <LocationSelector v-model="form.location" />
            </div>
          </div>

          <!-- Error message -->
          <div
            v-if="error"
            class="mt-6 p-4 bg-red-50 border border-red-200 rounded-md"
          >
            <p class="text-sm text-red-600">{{ error }}</p>
          </div>

          <!-- Success message -->
          <div
            v-if="success"
            class="mt-6 p-4 bg-green-50 border border-green-200 rounded-md"
          >
            <p class="text-sm text-green-600">{{ success }}</p>
          </div>

          <!-- Form actions -->
          <div class="mt-8 flex justify-between">
            <NuxtLink
              to="/"
              class="border border-gray-300 hover:border-gray-400 text-gray-700 hover:text-gray-800 font-medium py-2 px-4 rounded transition-colors bg-white hover:bg-gray-50"
            >
              Späť na hlavnú
            </NuxtLink>

            <button
              type="submit"
              :disabled="isSaving || !isAuthenticated"
              class="bg-orange-500 hover:bg-orange-600 text-white font-medium py-2 px-6 rounded transition-colors disabled:opacity-50"
            >
              {{ isSaving ? "Ukladám..." : "Uložiť zmeny" }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
// Enhanced user profile page - fixed version

definePageMeta({
  ssr: false, // Disable SSR to avoid hydration issues
});

// Get Supabase user directly
const supabaseUser = useSupabaseUser();

// Try to get auth state with error handling
let user, userDisplayName, userAvatar, isAuthenticated;
try {
  const auth = useAuth();
  user = auth.user;
  userDisplayName = auth.userDisplayName;
  userAvatar = auth.userAvatar;
  isAuthenticated = auth.isAuthenticated;
} catch (error) {
  console.error("Error getting auth state:", error);
  user = ref(null);
  userDisplayName = ref("");
  userAvatar = ref(null);
  isAuthenticated = ref(false);
}

// Form state
const form = reactive({
  name: "",
  phone: "",
  location: "",
});

// Component state
const isLoading = ref(true);
const isSaving = ref(false);
const error = ref("");
const success = ref("");

// Load profile data - using direct Supabase user
const loadProfile = async () => {
  try {
    isLoading.value = true;
    error.value = "";

    // Wait for Supabase session to be initialized
    const supabase = useSupabaseClient();

    // Get the current session to ensure user is loaded
    const {
      data: { session },
    } = await supabase.auth.getSession();

    if (session?.user) {
      // Try to load profile from database
      try {
        const { data: profile, error: profileError } = await supabase
          .from("profiles")
          .select("*")
          .eq("id", session.user.id)
          .single();

        if (profile) {
          console.log("Loaded profile:", profile);
          form.name = profile[0].name || "";
          form.phone = profile[0].phone || "";
          form.location = profile[0].location || "";
        } else {
          // Use session user metadata if no profile exists
          form.name =
            session.user.user_metadata?.name ||
            session.user.user_metadata?.full_name ||
            session.user.email?.split("@")[0] ||
            "";
        }
      } catch (profileError) {
        console.warn("Could not load profile, using basic info:", profileError);
        form.name =
          session.user.user_metadata?.name ||
          session.user.user_metadata?.full_name ||
          session.user.email?.split("@")[0] ||
          "";
      }
    } else {
      // No session found, user needs to login
      await navigateTo("/?login=required");
      return;
    }
  } catch (err) {
    console.error("Error loading profile:", err);
    error.value = "Nepodarilo sa načítať profil";
  } finally {
    isLoading.value = false;
  }
};

// Handle form submission
const handleSubmit = async () => {
  try {
    isSaving.value = true;
    error.value = "";
    success.value = "";

    // Get current session to ensure we have user ID
    const supabase = useSupabaseClient();
    const {
      data: { session },
    } = await supabase.auth.getSession();

    if (!session?.user?.id) {
      error.value = "Používateľ nie je prihlásený";
      return;
    }

    // Check if profile exists first to avoid conflicts
    const { data: existingProfile } = await supabase
      .from("profiles")
      .select("id")
      .eq("id", session.user.id)
      .single();

    const profileData = {
      id: session.user.id,
      email: session.user.email,
      name: form.name.trim(),
      phone: form.phone.trim() || null,
      location: form.location.trim() || null,
      picture: session.user.user_metadata?.picture || null,
      updated_at: new Date().toISOString(),
    };

    let saveError;
    if (existingProfile) {
      // Update existing profile
      const { error } = await supabase
        .from("profiles")
        .update(profileData)
        .eq("id", session.user.id);
      saveError = error;
    } else {
      // Create new profile
      profileData.created_at = new Date().toISOString();
      const { error } = await supabase.from("profiles").insert(profileData);
      saveError = error;
    }

    if (saveError) {
      throw saveError;
    }

    success.value = "Profil bol úspešne aktualizovaný";

    setTimeout(() => {
      success.value = "";
    }, 3000);
  } catch (err) {
    console.error("Error saving profile:", err);
    error.value = err.message || "Nastala chyba pri ukladaní profilu";
  } finally {
    isSaving.value = false;
  }
};

// Load profile on mount
onMounted(async () => {
  // Wait a bit for Supabase to initialize
  await nextTick();
  loadProfile();
});

useHead({
  title: "Môj profil - Topbyt",
});
</script>
