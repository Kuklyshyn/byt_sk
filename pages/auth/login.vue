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
              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
            />
          </svg>
        </div>
        <h2 class="mt-6 text-center text-3xl font-extrabold text-gray-900">
          Prihlásenie do účtu
        </h2>
        <p class="mt-2 text-center text-sm text-gray-600">
          Alebo
          <NuxtLink
            to="/auth/register"
            class="font-medium text-orange-600 hover:text-orange-500"
          >
            vytvorte si nový účet
          </NuxtLink>
        </p>
      </div>

      <div class="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
        <!-- Google Sign In Button -->
        <div class="mb-6">
          <button
            type="button"
            class="w-full flex justify-center items-center px-4 py-3 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            :disabled="isLoading"
            @click="handleGoogleSignIn"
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
            {{ isLoading ? "Prihlasovanie..." : "Prihlásiť sa cez Google" }}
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

        <!-- Email Login Form -->
        <form class="mt-6 space-y-6" @submit.prevent="handleEmailSignIn">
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
                autocomplete="current-password"
                required
                class="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md placeholder-gray-400 focus:outline-none focus:ring-orange-500 focus:border-orange-500 sm:text-sm"
                placeholder="Vaše heslo"
              />
            </div>
          </div>

          <div class="flex items-center justify-between">
            <div class="flex items-center">
              <input
                id="remember-me"
                v-model="rememberMe"
                name="remember-me"
                type="checkbox"
                class="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded"
              />
              <label for="remember-me" class="ml-2 block text-sm text-gray-900">
                Zapamätať si ma
              </label>
            </div>

            <div class="text-sm">
              <NuxtLink
                to="/auth/forgot-password"
                class="font-medium text-orange-600 hover:text-orange-500"
              >
                Zabudli ste heslo?
              </NuxtLink>
            </div>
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
              :disabled="isLoading || !email || !password"
            >
              <div
                v-if="isLoading"
                class="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"
              ></div>
              {{ isLoading ? "Prihlasovanie..." : "Prihlásiť sa" }}
            </button>
          </div>
        </form>

        <!-- Terms and privacy -->
        <p class="mt-6 text-xs text-gray-500 text-center">
          Prihlásením súhlasíte s našimi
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
        </p>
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
      console.log("Login page: User is already authenticated, redirecting");
      const redirectTo = (route.query.redirect as string) || "/";
      await navigateTo(redirectTo);
    } else {
      console.log("Login page: User not authenticated, showing login form");
    }
  } catch (error) {
    console.error("Error checking auth status:", error);
  }
});

// Reactive data
const email = ref("");
const password = ref("");
const rememberMe = ref(false);
const isLoading = ref(false);
const error = ref("");
const successMessage = ref("");

// Handle Google sign in
const handleGoogleSignIn = async () => {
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
    console.error("Google sign in error:", err);
    error.value =
      err.message ||
      "Nastala chyba pri prihlasovaní cez Google. Skúste to znovu.";
    isLoading.value = false;
  }
};

// Handle email sign in
const handleEmailSignIn = async () => {
  try {
    isLoading.value = true;
    error.value = "";

    const { error: authError } = await supabase.auth.signInWithPassword({
      email: email.value,
      password: password.value,
    });

    if (authError) {
      throw authError;
    }

    // Successful login - redirect
    const redirectTo = (route.query.redirect as string) || "/";
    await navigateTo(redirectTo);
  } catch (err: any) {
    console.error("Email sign in error:", err);
    error.value = err.message || "Nesprávny email alebo heslo.";
    isLoading.value = false;
  }
};

// Handle forgot password
const handleForgotPassword = async () => {
  if (!email.value) {
    error.value = "Prosím zadajte váš email pre obnovenie hesla.";
    return;
  }

  try {
    isLoading.value = true;
    error.value = "";

    const { error: resetError } = await supabase.auth.resetPasswordForEmail(
      email.value,
      {
        redirectTo: `${window.location.origin}/auth/reset-password`,
      }
    );

    if (resetError) {
      throw resetError;
    }

    successMessage.value = "Link na obnovenie hesla bol odoslaný na váš email.";
  } catch (err: any) {
    console.error("Password reset error:", err);
    error.value =
      err.message || "Nastala chyba pri odosielaní emailu. Skúste to znovu.";
  } finally {
    isLoading.value = false;
  }
};

useHead({
  title: "Prihlásenie - Topbyt",
  meta: [
    {
      name: "description",
      content:
        "Prihláste sa do svojho Topbyt účtu a začnite nakupovať alebo predávať nehnuteľnosti na Slovensku.",
    },
  ],
});
</script>
