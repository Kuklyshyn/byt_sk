<template>
  <div class="min-h-screen bg-gray-50 flex items-center justify-center px-4">
    <div class="max-w-md w-full text-center">
      <!-- Error Icon -->
      <div class="mb-6">
        <svg
          class="w-20 h-20 mx-auto text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            v-if="errorType === '404'"
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.29-1.007-5.824-2.562M15 6.306a7.962 7.962 0 00-6-.306M15 6.306V6a2 2 0 00-2-2h-4a2 2 0 00-2 2v.306m8 0V7a2 2 0 012 2v9a2 2 0 01-2 2H7a2 2 0 01-2-2V9a2 2 0 012-2h8a2 2 0 012 2v-.694z"
          />
          <path
            v-else
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
          />
        </svg>
      </div>

      <!-- Error Title -->
      <h1 class="text-3xl font-bold text-gray-900 mb-4">
        {{ errorTitle }}
      </h1>

      <!-- Error Message -->
      <p class="text-gray-600 mb-8">
        {{ errorMessage }}
      </p>

      <!-- Action Buttons -->
      <div class="space-y-4">
        <NuxtLink
          to="/blog"
          class="inline-flex items-center px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors w-full justify-center"
        >
          <svg
            class="w-5 h-5 mr-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"
            />
          </svg>
          Všetky články
        </NuxtLink>

        <button
          @click="goBack"
          class="inline-flex items-center px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors w-full justify-center"
        >
          <svg
            class="w-5 h-5 mr-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Späť
        </button>
      </div>

      <!-- Suggested Articles (if available) -->
      <div v-if="suggestedPosts && suggestedPosts.length > 0" class="mt-12">
        <h3 class="text-lg font-semibold text-gray-900 mb-4">
          Možno vás zaujmú tieto články:
        </h3>
        <div class="space-y-3">
          <NuxtLink
            v-for="post in suggestedPosts.slice(0, 3)"
            :key="post.id"
            :to="`/blog/${post.slug}`"
            class="block p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow text-left"
          >
            <h4 class="font-medium text-gray-900 mb-1 line-clamp-2">
              {{ post.title }}
            </h4>
            <p class="text-sm text-gray-600 line-clamp-2">
              {{ post.excerpt }}
            </p>
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { BlogPost } from "~/types/blog";

interface Props {
  errorType?: "404" | "error" | "loading";
  customTitle?: string;
  customMessage?: string;
  suggestedPosts?: BlogPost[];
}

const props = withDefaults(defineProps<Props>(), {
  errorType: "404",
  customTitle: "",
  customMessage: "",
  suggestedPosts: () => [],
});

const router = useRouter();

const errorTitle = computed(() => {
  if (props.customTitle) return props.customTitle;

  switch (props.errorType) {
    case "404":
      return "Článok nenájdený";
    case "error":
      return "Chyba pri načítaní";
    case "loading":
      return "Načítava sa...";
    default:
      return "Niečo sa pokazilo";
  }
});

const errorMessage = computed(() => {
  if (props.customMessage) return props.customMessage;

  switch (props.errorType) {
    case "404":
      return "Požadovaný článok neexistuje alebo bol odstránený.";
    case "error":
      return "Vyskytla sa chyba pri načítaní článku. Skúste to znovu.";
    case "loading":
      return "Článok sa načítava, prosím čakajte...";
    default:
      return "Vyskytla sa neočakávaná chyba.";
  }
});

const goBack = () => {
  if (typeof window !== "undefined" && window.history.length > 1) {
    router.back();
  } else {
    router.push("/blog");
  }
};
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
