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
                  Prihláste sa alebo si vytvorte účet a začnite nakupovať alebo
                  predávať na slovenskom trhovisku.
                </p>

                <!-- Login Button -->
                <NuxtLink
                  to="/auth/login"
                  class="w-full flex justify-center items-center px-4 py-3 mb-3 border border-transparent rounded-md shadow-sm bg-orange-600 text-sm font-medium text-white hover:bg-orange-700 transition-colors"
                  @click="closeModal"
                >
                  Prihlásiť sa
                </NuxtLink>

                <!-- Register Button -->
                <NuxtLink
                  to="/auth/register"
                  class="w-full flex justify-center items-center px-4 py-3 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                  @click="closeModal"
                >
                  Vytvoriť účet
                </NuxtLink>

                <!-- Terms and privacy -->
                <p class="mt-4 text-xs text-gray-500 text-center">
                  Pokračovaním súhlasíte s našimi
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

// Close modal
const closeModal = () => {
  emit("close");
};
</script>
