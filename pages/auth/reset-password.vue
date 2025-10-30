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
              d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"
            />
          </svg>
        </div>
        <h2 class="mt-6 text-center text-3xl font-extrabold text-gray-900">
          Obnovenie hesla
        </h2>
        <p class="mt-2 text-center text-sm text-gray-600">
          Zadajte nové heslo pre váš účet
        </p>
      </div>

      <div class="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
        <form class="space-y-6" @submit.prevent="handleResetPassword">
          <div>
            <label
              for="password"
              class="block text-sm font-medium text-gray-700"
            >
              Nové heslo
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
              Potvrdiť nové heslo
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
                placeholder="Zopakujte nové heslo"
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
              :disabled="isLoading || !isFormValid"
            >
              <div
                v-if="isLoading"
                class="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"
              ></div>
              {{ isLoading ? "Ukladanie..." : "Obnoviť heslo" }}
            </button>
          </div>
        </form>

        <div class="mt-6 text-center">
          <NuxtLink
            to="/auth/login"
            class="text-sm text-orange-600 hover:text-orange-500"
          >
            Späť na prihlásenie
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: false,
});

const supabase = useSupabaseClient();
const route = useRoute();
const router = useRouter();

// Reactive data
const password = ref("");
const confirmPassword = ref("");
const isLoading = ref(false);
const error = ref("");
const successMessage = ref("");

// Computed properties
const isFormValid = computed(() => {
  return password.value.length >= 6 && password.value === confirmPassword.value;
});

// Handle password reset
const handleResetPassword = async () => {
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

    const { error: updateError } = await supabase.auth.updateUser({
      password: password.value,
    });

    if (updateError) {
      throw updateError;
    }

    successMessage.value = "Heslo bolo úspešne obnovené. Presmerovávame vás...";

    // Redirect to home after 2 seconds
    setTimeout(() => {
      navigateTo("/");
    }, 2000);
  } catch (err: any) {
    console.error("Password reset error:", err);
    error.value =
      err.message || "Nastala chyba pri obnovovaní hesla. Skúste to znovu.";
  } finally {
    isLoading.value = false;
  }
};

// Check if user has valid session for password reset
onMounted(() => {
  const session = supabase.auth.getSession();
  if (!session) {
    // If no session, redirect to login
    navigateTo("/auth/login");
  }
});

useHead({
  title: "Obnovenie hesla - Topbyt",
  meta: [
    {
      name: "description",
      content: "Obnovte si heslo pre váš Topbyt účet.",
    },
  ],
});
</script>
