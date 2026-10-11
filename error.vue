<template>
  <div class="min-h-screen flex flex-col bg-gray-50">
    <AppHeader />
    <main class="flex-1 flex items-center justify-center px-4 py-16">
      <div class="max-w-lg text-center">
        <p class="text-6xl font-bold text-orange-500 mb-4">
          {{ is404 ? "404" : error?.statusCode || "Chyba" }}
        </p>
        <h1 class="text-2xl font-bold text-gray-900 mb-3">
          {{ is404 ? "Stránka sa nenašla" : "Niečo sa pokazilo" }}
        </h1>
        <p class="text-gray-600 mb-8">
          {{
            is404
              ? "Odkaz môže byť zastaraný alebo stránka už neexistuje. Skúste sa vrátiť na hlavnú stránku alebo prehliadať nehnuteľnosti."
              : "Pri načítaní stránky nastala chyba. Skúste to prosím znova o chvíľu."
          }}
        </p>
        <div class="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            class="px-6 py-3 rounded-xl bg-orange-500 text-white font-semibold hover:bg-orange-600 transition-colors"
            @click="handleError"
          >
            Späť na hlavnú stránku
          </button>
          <NuxtLink
            to="/properties"
            class="px-6 py-3 rounded-xl border border-gray-300 text-gray-700 font-semibold hover:bg-white transition-colors"
            @click="clearError()"
          >
            Prehliadať nehnuteľnosti
          </NuxtLink>
        </div>
      </div>
    </main>
    <AppFooter />
  </div>
</template>

<script setup lang="ts">
import type { NuxtError } from "#app";

const props = defineProps<{ error: NuxtError }>();

const is404 = computed(() => props.error?.statusCode === 404);
const handleError = () => clearError({ redirect: "/" });

useHead({
  title: is404.value ? "Stránka sa nenašla | Topbyt" : "Chyba | Topbyt",
  meta: [{ name: "robots", content: "noindex" }],
});
</script>
