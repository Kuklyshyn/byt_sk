<template>
  <div
    class="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8"
  >
    <div class="max-w-md w-full space-y-8">
      <div>
        <div
          class="mx-auto h-12 w-12 flex items-center justify-center rounded-full bg-orange-100"
        >
          <svg
            class="h-6 w-6 text-orange-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"
            />
          </svg>
        </div>
        <h2 class="mt-6 text-center text-3xl font-extrabold text-gray-900">
          Vytvorenie nového účtu
        </h2>
        <p class="mt-2 text-center text-sm text-gray-600">
          Alebo
          <NuxtLink
            to="/auth/login"
            class="font-medium text-orange-600 hover:text-orange-500"
          >
            sa prihláste do existujúceho účtu
          </NuxtLink>
        </p>
      </div>

      <div class="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
        <!-- Google Sign Up Button -->
        <div class="mb-6">
          <button
            type="button"
            class="w-full flex justify-center items-center px-4 py-3 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            :disabled="isLoading"
            @click="handleGoogleSignUp"
          >
            <svg v-if="!isLoading" class="w-5 h-5 mr-3" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            <div
              v-else
              class="animate-spin rounded-full h-5 w-5 border-b-2 border-orange-500 mr-3"
            ></div>
            {{ isLoading ? "Registrácia..." : "Registrovať sa cez Google" }}
          </button>
        </div>

        <div class="relative">
          <div class="absolute inset-0 flex items-center">
            <div class="w-full border-t border-gray-300" />
          </div>
          <div class="relative flex justify-center text-sm">
            <span class="px-2 bg-white text-gray-500"
              >Alebo pokračujte s emailom</span
            >
          </div>
        </div>

        <!-- Email Registration Form -->
        <form class="mt-6 space-y-6" @submit.prevent="handleEmailSignUp">
          <div>
            <label
              for="fullName"
              class="block text-sm font-medium text-gray-700"
            >
              Celé meno
            </label>
            <div class="mt-1">
              <input
                id="fullName"
                v-model="fullName"
                name="fullName"
                type="text"
                autocomplete="name"
                required
                class="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md placeholder-gray-400 focus:outline-none focus:ring-orange-500 focus:border-orange-500 sm:text-sm"
                placeholder="Ján Novák"
              />
            </div>
          </div>

          <div>
            <label for="email" class="block text-sm font-medium text-gray-700">
              Email adresa
            </label>
            <div class="mt-1">
              <input
                id="email"
                v-model="email"
                name="email"
                type="email"
                autocomplete="email"
                required
                class="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md placeholder-gray-400 focus:outline-none focus:ring-orange-500 focus:border-orange-500 sm:text-sm"
                placeholder="vas@email.com"
              />
            </div>
          </div>

          <div>
            <label
              for="password"
              class="block text-sm font-medium text-gray-700"
            >
              Heslo
            </label>
            <div class="mt-1">
              <input
                id="password"
                v-model="password"
                name="password"
                type="password"
                autocomplete="new-password"
                required
                class="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md placeholder-gray-400 focus:outline-none focus:ring-orange-500 focus:border-orange-500 sm:text-sm"
                placeholder="Minimálne 6 znakov"
              />
            </div>
            <p class="mt-1 text-xs text-gray-500">
              Heslo musí mať minimálne 6 znakov
            </p>
          </div>

          <div>
            <label
              for="confirmPassword"
              class="block text-sm font-medium text-gray-700"
            >
              Potvrdiť heslo
            </label>
            <div class="mt-1">
              <input
                id="confirmPassword"
                v-model="confirmPassword"
                name="confirmPassword"
                type="password"
                autocomplete="new-password"
                required
                class="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md placeholder-gray-400 focus:outline-none focus:ring-orange-500 focus:border-orange-500 sm:text-sm"
                placeholder="Zopakujte heslo"
              />
            </div>
          </div>

          <div class="flex items-center">
            <input
              id="agree-terms"
              v-model="agreeTerms"
              name="agree-terms"
              type="checkbox"
              required
              class="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded"
            />
            <label for="agree-terms" class="ml-2 block text-sm text-gray-900">
              Súhlasím s
              <NuxtLink
                to="/legal/terms"
                class="text-orange-600 hover:text-orange-500"
              >
                Podmienkami používania
              </NuxtLink>
              a
              <NuxtLink
                to="/legal/privacy"
                class="text-orange-600 hover:text-orange-500"
              >
                Zásadami ochrany súkromia
              </NuxtLink>
            </label>
          </div>

          <!-- Error message -->
          <div
            v-if="error"
            class="p-3 bg-red-50 border border-red-200 rounded-md"
          >
            <p class="text-sm text-red-600">{{ error }}</p>
          </div>

          <!-- Success message -->
          <div
            v-if="successMessage"
            class="p-3 bg-green-50 border border-green-200 rounded-md"
          >
            <p class="text-sm text-green-600">{{ successMessage }}</p>
          </div>

          <div>
            <button
              type="submit"
              class="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 disabled:opacity-50 disabled:cursor-not-allowed"
              :disabled="isLoading || !isFormValid"
            >
              <div
                v-if="isLoading"
                class="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"
              ></div>
              {{ isLoading ? "Registrácia..." : "Vytvoriť účet" }}
            </button>
          </div>
        </form>

        <!-- Additional info -->
        <div class="mt-6 text-center">
          <p class="text-xs text-gray-500">
            Po registrácii vám pošleme potvrdzovací email na zadanú adresu.
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: false,
  middleware: "guest",
});

const supabase = useSupabaseClient();
const user = useSupabaseUser();
const route = useRoute();
const router = useRouter();

// Manual auth check instead of middleware
onMounted(async () => {
  try {
    const {
      data: { session },
    } = await supabase.auth.getSession();
    if (session?.user) {
      console.log("Register page: User is already authenticated, redirecting");
      const redirectTo = (route.query.redirect as string) || "/";
      await navigateTo(redirectTo);
    } else {
      console.log(
        "Register page: User not authenticated, showing register form"
      );
    }
  } catch (error) {
    console.error("Error checking auth status:", error);
  }
});

// Reactive data
const fullName = ref("");
const email = ref("");
const password = ref("");
const confirmPassword = ref("");
const agreeTerms = ref(false);
const isLoading = ref(false);
const error = ref("");
const successMessage = ref("");

// Computed properties
const isFormValid = computed(() => {
  return (
    fullName.value.trim() &&
    email.value.trim() &&
    password.value.length >= 6 &&
    password.value === confirmPassword.value &&
    agreeTerms.value
  );
});

// Handle Google sign up
const handleGoogleSignUp = async () => {
  try {
    isLoading.value = true;
    error.value = "";

    const { error: authError } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback${
          route.query.redirect
            ? `?redirect=${encodeURIComponent(route.query.redirect as string)}`
            : ""
        }`,
      },
    });

    if (authError) {
      throw authError;
    }
  } catch (err: any) {
    console.error("Google sign up error:", err);
    error.value =
      err.message ||
      "Nastala chyba pri registrácii cez Google. Skúste to znovu.";
    isLoading.value = false;
  }
};

// Handle email sign up
const handleEmailSignUp = async () => {
  try {
    isLoading.value = true;
    error.value = "";

    // Validate passwords match
    if (password.value !== confirmPassword.value) {
      throw new Error("Heslá sa nezhodujú.");
    }

    // Validate password length
    if (password.value.length < 6) {
      throw new Error("Heslo musí mať minimálne 6 znakov.");
    }

    const { error: authError } = await supabase.auth.signUp({
      email: email.value,
      password: password.value,
      options: {
        data: {
          full_name: fullName.value,
        },
      },
    });

    if (authError) {
      throw authError;
    }

    successMessage.value =
      "Registrácia bola úspešná! Skontrolujte si email pre potvrdenie účtu.";

    // Clear form
    fullName.value = "";
    email.value = "";
    password.value = "";
    confirmPassword.value = "";
    agreeTerms.value = false;
  } catch (err: any) {
    console.error("Email sign up error:", err);
    error.value =
      err.message || "Nastala chyba pri registrácii. Skúste to znovu.";
  } finally {
    isLoading.value = false;
  }
};

useHead({
  title: "Registrácia - Topbyt",
  meta: [
    {
      name: "description",
      content:
        "Vytvorte si účet na Topbyt a začnite nakupovať alebo predávať nehnuteľnosti na Slovensku.",
    },
  ],
});
</script>
