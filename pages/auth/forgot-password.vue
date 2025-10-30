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
              d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
            />
          </svg>
        </div>
        <h2 class="mt-6 text-center text-3xl font-extrabold text-gray-900">
          Zabudnuté heslo
        </h2>
        <p class="mt-2 text-center text-sm text-gray-600">
          Zadajte váš email a pošleme vám link na obnovenie hesla
        </p>
      </div>

      <div class="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
        <form class="space-y-6" @submit.prevent="handleForgotPassword">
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
              :disabled="isLoading || !email"
            >
              <div
                v-if="isLoading"
                class="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"
              ></div>
              {{ isLoading ? "Odosielanie..." : "Odoslať link na obnovenie" }}
            </button>
          </div>
        </form>

        <div class="mt-6 text-center space-y-2">
          <NuxtLink
            to="/auth/login"
            class="text-sm text-orange-600 hover:text-orange-500 block"
          >
            Späť na prihlásenie
          </NuxtLink>
          <span class="text-gray-400">|</span>
          <NuxtLink
            to="/auth/register"
            class="text-sm text-orange-600 hover:text-orange-500 block"
          >
            Vytvoriť nový účet
          </NuxtLink>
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

// Reactive data
const email = ref("");
const isLoading = ref(false);
const error = ref("");
const successMessage = ref("");

// Handle forgot password
const handleForgotPassword = async () => {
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

    successMessage.value =
      "Link na obnovenie hesla bol odoslaný na váš email. Skontrolujte si doručenú poštu.";
    email.value = "";
  } catch (err: any) {
    console.error("Password reset error:", err);
    error.value =
      err.message || "Nastala chyba pri odosielaní emailu. Skúste to znovu.";
  } finally {
    isLoading.value = false;
  }
};

useHead({
  title: "Zabudnuté heslo - Topbyt",
  meta: [
    {
      name: "description",
      content: "Obnovte si prístup k vášmu Topbyt účtu pomocou emailu.",
    },
  ],
});
</script>
