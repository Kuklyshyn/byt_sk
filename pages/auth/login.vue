<template>
  <div class="min-h-screen bg-gray-50 flex items-center justify-center">
    <div class="max-w-md w-full bg-white rounded-lg shadow-md p-8">
      <div class="text-center">
        <h1 class="text-2xl font-bold text-gray-900 mb-4">Prihlásenie</h1>
        <p class="text-gray-600 mb-6">Prihláste sa do Tralo</p>

        <button
          type="button"
          class="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-3 px-4 rounded-lg transition-colors"
          @click="goHome"
        >
          Späť na hlavnú stránku
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// Simple login page redirect

definePageMeta({
  layout: false,
});

const goHome = () => {
  navigateTo("/");
};

useHead({
  title: "Prihlásenie - Tralo",
});
</script>
