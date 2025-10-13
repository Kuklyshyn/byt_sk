<template>
  <div
    v-if="isOpen"
    class="fixed inset-0 z-50 overflow-y-auto"
    @click="closeModal"
  >
    <div
      class="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center"
    >
      <!-- Background overlay -->
      <div
        class="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity"
      ></div>

      <!-- Modal panel -->
      <div
        class="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full"
        @click.stop
      >
        <div class="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
          <!-- Close button -->
          <div class="absolute top-0 right-0 pt-4 pr-4">
            <button
              type="button"
              class="bg-white rounded-md text-gray-400 hover:text-gray-600 focus:outline-none"
              @click="closeModal"
            >
              <span class="sr-only">Zavrieť</span>
              ✕
            </button>
          </div>

          <div class="sm:flex sm:items-start">
            <div class="mt-3 text-center sm:mt-0 sm:text-left w-full">
              <h3 class="text-lg leading-6 font-medium text-gray-900 mb-4">
                Prihlásenie do účtu
              </h3>

              <div class="mt-2">
                <p class="text-sm text-gray-500 mb-6">
                  Prihláste sa pomocou vášho Google účtu a začnite nakupovať
                  alebo predávať na slovenskom trhovisku.
                </p>

                <!-- Google Sign In Button -->
                <button
                  type="button"
                  class="w-full flex justify-center items-center px-4 py-3 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                  :disabled="isLoading"
                  @click="handleGoogleSignIn"
                >
                  <div
                    v-if="isLoading"
                    class="animate-spin rounded-full h-5 w-5 border-b-2 border-orange-500 mr-3"
                  ></div>
                  <span v-else class="mr-3">🔐</span>

                  {{
                    isLoading ? "Prihlasovanie..." : "Prihlásiť sa cez Google"
                  }}
                </button>

                <!-- Error message -->
                <div
                  v-if="error"
                  class="mt-4 p-3 bg-red-50 border border-red-200 rounded-md"
                >
                  <p class="text-sm text-red-600">
                    {{ error }}
                  </p>
                </div>

                <!-- Terms and privacy -->
                <p class="mt-4 text-xs text-gray-500 text-center">
                  Prihlásením súhlasíte s našimi
                  <a href="#" class="text-orange-600 hover:text-orange-500"
                    >Podmienkami používania</a
                  >
                  a
                  <a href="#" class="text-orange-600 hover:text-orange-500"
                    >Zásadami ochrany súkromia</a
                  >.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
// Simple auth modal without TypeScript interfaces

const props = defineProps({
  isOpen: Boolean,
});

const emit = defineEmits(["close", "success"]);

const isLoading = ref(false);
const error = ref("");

// Handle Google sign in with Supabase
const handleGoogleSignIn = async () => {
  try {
    isLoading.value = true;
    error.value = "";

    const supabase = useSupabaseClient();

    const { error: authError } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    if (authError) {
      throw authError;
    }

    // OAuth redirect will happen automatically
    // No need to emit success here as user will be redirected
  } catch (err) {
    console.error("Sign in error:", err);
    error.value =
      err.message || "Nastala chyba pri prihlasovaní. Skúste to znovu.";
    isLoading.value = false;
  }
};

// Close modal
const closeModal = () => {
  if (!isLoading.value) {
    emit("close");
    error.value = "";
  }
};
</script>
