<template>
  <aside class="space-y-6">
    <!-- Recent Posts -->
    <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
      <h3 class="text-lg font-semibold text-gray-900 mb-4 flex items-center">
        <svg
          class="w-5 h-5 mr-2 text-orange-500"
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
        Najnovšie články
      </h3>
      <div class="space-y-3">
        <NuxtLink
          v-for="post in recentPosts"
          :key="post.id"
          :to="`/blog/${post.slug}`"
          class="block group"
        >
          <div class="flex space-x-3">
            <div class="flex-shrink-0">
              <img
                v-if="post.featuredImage"
                :src="post.featuredImage"
                :alt="post.title"
                class="w-16 h-12 object-cover rounded-lg"
                loading="lazy"
              />
              <div
                v-else
                class="w-16 h-12 bg-gray-100 rounded-lg flex items-center justify-center"
              >
                <svg
                  class="w-6 h-6 text-gray-400"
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
            </div>
            <div class="flex-1 min-w-0">
              <h4
                class="text-sm font-medium text-gray-900 group-hover:text-orange-500 transition-colors line-clamp-2"
              >
                {{ post.title }}
              </h4>
              <p class="text-xs text-gray-500 mt-1">
                {{ formatDate(post.publishedAt) }}
              </p>
            </div>
          </div>
        </NuxtLink>
      </div>
    </div>

    <!-- Popular Tags -->
    <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
      <h3 class="text-lg font-semibold text-gray-900 mb-4 flex items-center">
        <svg
          class="w-5 h-5 mr-2 text-orange-500"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
          />
        </svg>
        Populárne témy
      </h3>
      <div class="flex flex-wrap gap-2">
        <button
          v-for="tag in popularTags"
          :key="tag.name"
          @click="$emit('tagClick', tag.name)"
          class="inline-flex items-center px-3 py-1 rounded-full text-sm bg-gray-100 text-gray-700 hover:bg-orange-100 hover:text-orange-800 transition-colors"
        >
          {{ tag.name }}
          <span class="ml-1 text-xs text-gray-500">({{ tag.count }})</span>
        </button>
      </div>
    </div>

    <!-- Related Posts (if current post is provided) -->
    <div
      v-if="currentPost && relatedPosts.length > 0"
      class="bg-white rounded-lg shadow-sm border border-gray-200 p-4"
    >
      <h3 class="text-lg font-semibold text-gray-900 mb-4 flex items-center">
        <svg
          class="w-5 h-5 mr-2 text-orange-500"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
          />
        </svg>
        Súvisiace články
      </h3>
      <div class="space-y-3">
        <NuxtLink
          v-for="post in relatedPosts"
          :key="post.id"
          :to="`/blog/${post.slug}`"
          class="block group"
        >
          <div class="flex space-x-3">
            <div class="flex-shrink-0">
              <img
                v-if="post.featuredImage"
                :src="post.featuredImage"
                :alt="post.title"
                class="w-16 h-12 object-cover rounded-lg"
                loading="lazy"
              />
              <div
                v-else
                class="w-16 h-12 bg-gray-100 rounded-lg flex items-center justify-center"
              >
                <svg
                  class="w-6 h-6 text-gray-400"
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
            </div>
            <div class="flex-1 min-w-0">
              <h4
                class="text-sm font-medium text-gray-900 group-hover:text-orange-500 transition-colors line-clamp-2"
              >
                {{ post.title }}
              </h4>
              <div class="flex flex-wrap gap-1 mt-1">
                <span
                  v-for="tag in getSharedTags(post)"
                  :key="tag"
                  class="text-xs text-orange-600 bg-orange-50 px-1 py-0.5 rounded"
                >
                  {{ tag }}
                </span>
              </div>
            </div>
          </div>
        </NuxtLink>
      </div>
    </div>

    <!-- Blog Statistics -->
    <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
      <h3 class="text-lg font-semibold text-gray-900 mb-4 flex items-center">
        <svg
          class="w-5 h-5 mr-2 text-orange-500"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
          />
        </svg>
        Štatistiky blogu
      </h3>
      <div class="space-y-3">
        <div class="flex justify-between items-center">
          <span class="text-sm text-gray-600">Celkom článkov:</span>
          <span class="text-sm font-semibold text-gray-900">{{
            blogStats.publishedPosts
          }}</span>
        </div>
        <div class="flex justify-between items-center">
          <span class="text-sm text-gray-600">Kategórií:</span>
          <span class="text-sm font-semibold text-gray-900">{{
            blogStats.totalTags
          }}</span>
        </div>
        <div class="flex justify-between items-center">
          <span class="text-sm text-gray-600">Autorov:</span>
          <span class="text-sm font-semibold text-gray-900">{{
            blogStats.totalAuthors
          }}</span>
        </div>
      </div>
    </div>

    <!-- Newsletter Signup (Optional) -->
    <div
      class="bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg border border-orange-200 p-4"
    >
      <h3 class="text-lg font-semibold text-gray-900 mb-2 flex items-center">
        <svg
          class="w-5 h-5 mr-2 text-orange-500"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
          />
        </svg>
        Novinky z blogu
      </h3>
      <p class="text-sm text-gray-600 mb-3">
        Prihláste sa na odber a nezmeškajte najnovšie články o nehnuteľnostiach.
      </p>
      <div class="flex flex-col space-y-2">
        <input
          v-model="newsletterEmail"
          type="email"
          placeholder="Váš email"
          class="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm"
        />
        <button
          @click="subscribeNewsletter"
          :disabled="!isValidEmail"
          class="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors text-sm font-medium"
        >
          Prihlásiť sa
        </button>
      </div>
    </div>
  </aside>
</template>

<script setup lang="ts">
import type { BlogPost } from "~/types/blog";

interface Props {
  currentPost?: BlogPost;
  recentPostsLimit?: number;
  relatedPostsLimit?: number;
}

const props = withDefaults(defineProps<Props>(), {
  recentPostsLimit: 5,
  relatedPostsLimit: 3,
});

// Emits
const emit = defineEmits<{
  tagClick: [tag: string];
}>();

// Composables
const { getRecentPosts, getAllTags, getRelatedPosts, getPostStats } = useBlog();

// Newsletter state
const newsletterEmail = ref("");

// Computed properties
const recentPosts = computed(() => {
  return getRecentPosts(props.recentPostsLimit).filter(
    (post) => post.status === "published"
  );
});

const popularTags = computed(() => {
  const allTags = getAllTags();
  const posts = getRecentPosts(100); // Get more posts for better tag statistics

  const tagCounts = allTags.map((tag) => ({
    name: tag,
    count: posts.filter(
      (post) =>
        post.status === "published" &&
        post.tags.some((postTag) => postTag.toLowerCase() === tag.toLowerCase())
    ).length,
  }));

  return tagCounts
    .filter((tag) => tag.count > 0)
    .sort((a, b) => b.count - a.count)
    .slice(0, 8); // Show top 8 tags
});

const relatedPosts = computed(() => {
  if (!props.currentPost) return [];
  return getRelatedPosts(props.currentPost, props.relatedPostsLimit);
});

const blogStats = computed(() => {
  return getPostStats();
});

const isValidEmail = computed(() => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(newsletterEmail.value);
});

// Helper functions
const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleDateString("sk-SK", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

const getSharedTags = (post: BlogPost) => {
  if (!props.currentPost) return [];
  return post.tags
    .filter((tag) =>
      props.currentPost!.tags.some(
        (currentTag) => currentTag.toLowerCase() === tag.toLowerCase()
      )
    )
    .slice(0, 2); // Show max 2 shared tags
};

// Newsletter subscription
const subscribeNewsletter = () => {
  if (!isValidEmail.value) return;

  // Here you would typically send the email to your newsletter service
  // For now, just show a success message
  alert("Ďakujeme za prihlásenie! Budeme vás informovať o nových článkoch.");
  newsletterEmail.value = "";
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
