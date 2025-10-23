<template>
  <NuxtLink
    :to="`/blog/${post.slug}`"
    class="group bg-white rounded-2xl shadow-sm hover:shadow-lg active:shadow-md transition-all duration-300 overflow-hidden border border-gray-100 hover:border-orange-200 active:scale-[0.98] touch-manipulation block w-full max-w-full"
  >
    <!-- Featured Image -->
    <div class="relative aspect-video bg-gray-100 overflow-hidden">
      <img
        v-if="post.featuredImage"
        :src="post.featuredImage"
        :alt="post.title"
        class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        loading="lazy"
      />
      <div
        v-else
        class="w-full h-full flex items-center justify-center bg-gray-100"
      >
        <svg
          class="w-12 h-12 text-gray-400"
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
      </div>

      <!-- Status Badge -->
      <div
        v-if="post.status === 'draft'"
        class="absolute top-3 left-3 bg-yellow-500 text-white text-xs font-semibold px-2 py-1 rounded-full"
      >
        Koncept
      </div>

      <!-- Reading Time -->
      <div
        class="absolute bottom-3 right-3 bg-black bg-opacity-60 text-white text-xs px-2 py-1 rounded-full flex items-center"
      >
        <svg
          class="w-3 h-3 mr-1"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        {{ readingTime }} min
      </div>
    </div>

    <!-- Content -->
    <div class="p-3 sm:p-4">
      <!-- Title -->
      <h3
        class="font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-orange-500 transition-colors text-sm sm:text-base"
      >
        {{ post.title }}
      </h3>

      <!-- Excerpt -->
      <p class="text-gray-600 text-sm mb-3 line-clamp-3">
        {{ post.excerpt }}
      </p>

      <!-- Tags -->
      <div
        v-if="post.tags && post.tags.length > 0"
        class="flex flex-wrap gap-1 mb-3"
      >
        <span
          v-for="tag in post.tags.slice(0, 3)"
          :key="tag"
          class="inline-block bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded"
        >
          {{ tag }}
        </span>
        <span
          v-if="post.tags.length > 3"
          class="inline-block bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded"
        >
          +{{ post.tags.length - 3 }}
        </span>
      </div>

      <!-- Author and Date -->
      <div
        class="flex items-center justify-between text-xs sm:text-sm text-gray-500"
      >
        <div class="flex items-center min-w-0 flex-1 mr-2">
          <div
            class="w-5 h-5 sm:w-6 sm:h-6 bg-orange-500 rounded-full flex items-center justify-center mr-2"
          >
            <span class="text-white text-xs font-medium">
              {{ post.author.charAt(0).toUpperCase() }}
            </span>
          </div>
          <span class="truncate">{{ post.author }}</span>
        </div>
        <span class="flex-shrink-0">{{ formatDate(post.publishedAt) }}</span>
      </div>

      <!-- Updated indicator -->
      <div
        v-if="post.updatedAt && post.updatedAt !== post.publishedAt"
        class="mt-2 text-xs text-gray-400"
      >
        Aktualizované {{ formatDate(post.updatedAt) }}
      </div>
    </div>
  </NuxtLink>
</template>

<script setup lang="ts">
import type { BlogPost } from "~/types/blog";

interface Props {
  post: BlogPost;
}

const props = defineProps<Props>();

// Calculate reading time based on content length
const readingTime = computed(() => {
  const wordsPerMinute = 200;
  const wordCount = props.post.content.split(/\s+/).length;
  return Math.max(1, Math.ceil(wordCount / wordsPerMinute));
});

// Format date helper
const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleDateString("sk-SK", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
