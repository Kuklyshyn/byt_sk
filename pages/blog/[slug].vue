<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <AppHeader />

    <!-- Loading State -->
    <div v-if="isLoading" class="py-16">
      <div class="max-w-4xl mx-auto px-4">
        <div class="animate-pulse">
          <!-- Breadcrumb skeleton -->
          <div class="h-4 bg-gray-200 rounded w-64 mb-8"></div>

          <!-- Title skeleton -->
          <div class="h-8 bg-gray-200 rounded mb-4"></div>
          <div class="h-8 bg-gray-200 rounded w-3/4 mb-6"></div>

          <!-- Meta skeleton -->
          <div class="flex space-x-4 mb-8">
            <div class="h-4 bg-gray-200 rounded w-24"></div>
            <div class="h-4 bg-gray-200 rounded w-32"></div>
          </div>

          <!-- Image skeleton -->
          <div class="h-64 bg-gray-200 rounded-2xl mb-8"></div>

          <!-- Content skeleton -->
          <div class="space-y-4">
            <div class="h-4 bg-gray-200 rounded"></div>
            <div class="h-4 bg-gray-200 rounded w-5/6"></div>
            <div class="h-4 bg-gray-200 rounded w-4/5"></div>
          </div>
        </div>
      </div>
    </div>

    <!-- Error State -->
    <BlogErrorBoundary
      v-else-if="!post"
      error-type="404"
      :suggested-posts="suggestedPosts"
    />

    <!-- Blog Post Content -->
    <article v-else class="py-8">
      <div class="max-w-4xl mx-auto px-4">
        <!-- Breadcrumb Navigation -->
        <nav class="mb-8">
          <ol class="flex items-center space-x-2 text-sm text-gray-600">
            <li>
              <NuxtLink to="/" class="hover:text-orange-500 transition-colors">
                Domov
              </NuxtLink>
            </li>
            <li class="flex items-center">
              <svg
                class="w-4 h-4 mx-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 5l7 7-7 7"
                />
              </svg>
              <NuxtLink
                to="/blog"
                class="hover:text-orange-500 transition-colors"
              >
                Blog
              </NuxtLink>
            </li>
            <li class="flex items-center">
              <svg
                class="w-4 h-4 mx-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 5l7 7-7 7"
                />
              </svg>
              <span class="text-gray-900 font-medium">{{ post.title }}</span>
            </li>
          </ol>
        </nav>

        <!-- Article Header -->
        <header class="mb-8">
          <!-- Tags -->
          <div class="flex flex-wrap gap-2 mb-4">
            <NuxtLink
              v-for="tag in post.tags"
              :key="tag"
              :to="`/blog?tag=${tag}`"
              class="px-3 py-1 bg-orange-100 text-orange-700 text-sm rounded-full capitalize hover:bg-orange-200 transition-colors"
            >
              {{ tag }}
            </NuxtLink>
          </div>

          <!-- Title -->
          <h1
            class="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight"
          >
            {{ post.title }}
          </h1>

          <!-- Excerpt -->
          <p class="text-xl text-gray-600 mb-6 leading-relaxed">
            {{ post.excerpt }}
          </p>

          <!-- Author and Meta Information -->
          <div
            class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 py-6 border-t border-b border-gray-200"
          >
            <div class="flex items-center space-x-4">
              <!-- Author Avatar -->
              <div
                class="w-12 h-12 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center"
              >
                <svg
                  class="w-6 h-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
              </div>

              <!-- Author Info -->
              <div>
                <div class="font-semibold text-gray-900">{{ post.author }}</div>
                <div class="text-sm text-gray-600">Autor článku</div>
              </div>
            </div>

            <!-- Publication Date and Reading Time -->
            <div class="flex items-center space-x-6 text-sm text-gray-600">
              <div class="flex items-center space-x-2">
                <svg
                  class="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
                <span>{{ formatDate(post.publishedAt) }}</span>
              </div>
              <div
                v-if="post.updatedAt && post.updatedAt !== post.publishedAt"
                class="flex items-center space-x-2"
              >
                <svg
                  class="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                  />
                </svg>
                <span>Aktualizované {{ formatDate(post.updatedAt) }}</span>
              </div>
              <div class="flex items-center space-x-2">
                <svg
                  class="w-4 h-4"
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
                <span>{{ readingTime }} min čítania</span>
              </div>
            </div>
          </div>
        </header>

        <!-- Featured Image with Enhanced Error Handling -->
        <div class="mb-8">
          <div
            class="relative h-64 sm:h-80 lg:h-96 rounded-2xl overflow-hidden"
          >
            <!-- Main Image -->
            <img
              v-if="post.featuredImage"
              :src="post.featuredImage"
              :alt="post.title"
              class="w-full h-full object-cover transition-opacity duration-300"
              loading="eager"
              
            />

            <!-- Fallback when no featured image or image error -->
            <div
              v-if="!post.featuredImage"
              class="w-full h-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center"
            >
              <div class="text-center text-white">
                <svg
                  class="w-16 h-16 mx-auto mb-4 opacity-75"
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
                <p class="text-lg font-medium opacity-90">{{ post.title }}</p>
                <p v-if="imageError" class="text-sm opacity-75 mt-2">
                  Obrázok sa nepodarilo načítať
                </p>
              </div>
            </div>

            <!-- Image loading placeholder -->
            <div
              v-if="!post.featuredImage"
              class="absolute inset-0 bg-gray-200 animate-pulse flex items-center justify-center"
            >
              <svg
                class="w-16 h-16 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </div>
          </div>
        </div>

        <!-- Article Content -->
        <div class="prose prose-lg prose-gray max-w-none mb-12">
          <div :lang="post.lang || 'sk'" v-html="renderedContent"></div>
        </div>

        <!-- Social Sharing -->
        <div class="border-t border-b border-gray-200 py-6 mb-8">
          <div class="flex items-center justify-between">
            <h3 class="text-lg font-semibold text-gray-900">Zdieľať článok</h3>
            <div class="flex items-center space-x-4">
              <!-- Facebook Share -->
              <button
                @click="shareOnFacebook"
                class="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path
                    d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"
                  />
                </svg>
                <span class="hidden sm:inline">Facebook</span>
              </button>

              <!-- Twitter Share -->
              <button
                @click="shareOnTwitter"
                class="flex items-center space-x-2 px-4 py-2 bg-sky-500 text-white rounded-lg hover:bg-sky-600 transition-colors"
              >
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path
                    d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"
                  />
                </svg>
                <span class="hidden sm:inline">Twitter</span>
              </button>

              <!-- LinkedIn Share -->
              <button
                @click="shareOnLinkedIn"
                class="flex items-center space-x-2 px-4 py-2 bg-blue-700 text-white rounded-lg hover:bg-blue-800 transition-colors"
              >
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path
                    d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
                  />
                </svg>
                <span class="hidden sm:inline">LinkedIn</span>
              </button>

              <!-- Copy Link -->
              <button
                @click="copyLink"
                class="flex items-center space-x-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
              >
                <svg
                  class="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                  />
                </svg>
                <span class="hidden sm:inline">{{
                  linkCopied ? "Skopírované!" : "Kopírovať"
                }}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>

    <!-- Related Posts Section -->
    <section v-if="relatedPosts.length > 0" class="py-16 bg-white">
      <div class="max-w-7xl mx-auto px-4">
        <div class="text-center mb-12">
          <h2 class="text-3xl font-bold text-gray-900 mb-4">
            Súvisiace články
          </h2>
          <p class="text-gray-600 max-w-2xl mx-auto">
            Prečítajte si ďalšie zaujímavé články na podobné témy
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <article
            v-for="relatedPost in relatedPosts"
            :key="relatedPost.id"
            class="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden group border border-gray-100"
          >
            <!-- Featured Image -->
            <div class="relative h-48 overflow-hidden">
              <img
                v-if="relatedPost.featuredImage"
                :src="relatedPost.featuredImage"
                :alt="relatedPost.title"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                loading="lazy"
              />
              <div
                v-else
                class="w-full h-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center"
              >
                <svg
                  class="w-16 h-16 text-white opacity-50"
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

            <!-- Content -->
            <div class="p-6">
              <!-- Tags -->
              <div class="flex flex-wrap gap-2 mb-3">
                <span
                  v-for="tag in relatedPost.tags.slice(0, 2)"
                  :key="tag"
                  class="px-2 py-1 bg-orange-100 text-orange-700 text-xs rounded-full capitalize"
                >
                  {{ tag }}
                </span>
              </div>

              <!-- Title -->
              <h3
                class="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-orange-600 transition-colors"
              >
                <NuxtLink :to="`/blog/${relatedPost.slug}`">
                  {{ relatedPost.title }}
                </NuxtLink>
              </h3>

              <!-- Excerpt -->
              <p class="text-gray-600 mb-4 line-clamp-3">
                {{ relatedPost.excerpt }}
              </p>

              <!-- Meta -->
              <div
                class="flex items-center justify-between text-sm text-gray-500 mb-4"
              >
                <div class="flex items-center space-x-2">
                  <svg
                    class="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                    />
                  </svg>
                  <span>{{ relatedPost.author }}</span>
                </div>
                <div class="flex items-center space-x-2">
                  <svg
                    class="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  <span>{{ formatDate(relatedPost.publishedAt) }}</span>
                </div>
              </div>

              <!-- Read More Link -->
              <NuxtLink
                :to="`/blog/${relatedPost.slug}`"
                class="inline-flex items-center text-orange-500 hover:text-orange-600 font-medium transition-colors"
              >
                Čítať viac
                <svg
                  class="w-4 h-4 ml-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </NuxtLink>
            </div>
          </article>
        </div>

        <!-- View All Posts Link -->
        <div class="text-center mt-12">
          <NuxtLink
            to="/blog"
            class="inline-flex items-center px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
          >
            Zobraziť všetky články
            <svg
              class="w-5 h-5 ml-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Navigation to Previous/Next Posts -->
    <section
      v-if="navigationPosts.prev || navigationPosts.next"
      class="py-8 bg-gray-50 border-t border-gray-200"
    >
      <div class="max-w-4xl mx-auto px-4">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <!-- Previous Post -->
          <div v-if="navigationPosts.prev" class="group">
            <NuxtLink
              :to="`/blog/${navigationPosts.prev.slug}`"
              class="flex items-center p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 h-full"
            >
              <div class="flex-shrink-0 mr-4">
                <svg
                  class="w-8 h-8 text-orange-500 group-hover:text-orange-600 transition-colors"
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
              </div>
              <div class="flex-1 min-w-0">
                <div class="text-sm text-gray-500 mb-1">
                  Predchádzajúci článok
                </div>
                <div
                  class="font-semibold text-gray-900 group-hover:text-orange-600 transition-colors line-clamp-2"
                >
                  {{ navigationPosts.prev.title }}
                </div>
              </div>
            </NuxtLink>
          </div>

          <!-- Next Post -->
          <div
            v-if="navigationPosts.next"
            class="group"
            :class="{ 'md:col-start-2': !navigationPosts.prev }"
          >
            <NuxtLink
              :to="`/blog/${navigationPosts.next.slug}`"
              class="flex items-center p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 h-full"
            >
              <div class="flex-1 min-w-0 text-right">
                <div class="text-sm text-gray-500 mb-1">Nasledujúci článok</div>
                <div
                  class="font-semibold text-gray-900 group-hover:text-orange-600 transition-colors line-clamp-2"
                >
                  {{ navigationPosts.next.title }}
                </div>
              </div>
              <div class="flex-shrink-0 ml-4">
                <svg
                  class="w-8 h-8 text-orange-500 group-hover:text-orange-600 transition-colors"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <AppFooter />
  </div>
</template>

<script setup lang="ts">
import type { BlogPost } from "~/types/blog";

// Page metadata
definePageMeta({
  layout: false,
  ssr: true,
});

// Composables
const {
  getPostBySlug,
  getRelatedPosts,
  getPublishedPosts,
  validatePost,
  getPostFallbacks,
} = useBlog();
const {
  validateBlogPostData,
  getBlogPostFallbacks,
  handleCorruptedPost,
  safeFormatDate,
  safeGetReadingTime,
  withErrorBoundary,
  logBlogError,
  createSafeImageProps,
} = useBlogErrorHandling();
const { setBlogPostSEO } = useBlogSEO();
const { setBreadcrumbSchema } = useStructuredData();
const route = useRoute();
const router = useRouter();

// Reactive state
const isLoading = ref(true);
const post = ref<BlogPost | null>(null);
const relatedPosts = ref<BlogPost[]>([]);
const navigationPosts = ref<{ prev: BlogPost | null; next: BlogPost | null }>({
  prev: null,
  next: null,
});
const linkCopied = ref(false);
const imageLoading = ref(true);
const imageError = ref(false);
const suggestedPosts = ref<BlogPost[]>([]);
const renderedContent = ref<string>("");

// Helper function to load suggested posts for 404 page
const loadSuggestedPosts = async () => {
  await withErrorBoundary(
    async () => {
      const recentPosts = getPublishedPosts()
        .sort((a, b) => {
          const dateA = new Date(a.publishedAt).getTime();
          const dateB = new Date(b.publishedAt).getTime();
          return isNaN(dateA) || isNaN(dateB) ? 0 : dateB - dateA;
        })
        .slice(0, 3);
      suggestedPosts.value = recentPosts;
      return recentPosts;
    },
    [],
    "loadSuggestedPosts"
  );
};

// Computed properties
const readingTime = computed(() => {
  if (!post.value) return 0;
  return safeGetReadingTime(post.value.content);
});

// Function to render content
const renderContent = async () => {
  if (!post.value) {
    renderedContent.value = "";
    return;
  }

  renderedContent.value = await withErrorBoundary(
    () => {
      let content = post.value!.content || "";

      // Enhanced content validation
      if (
        !content ||
        typeof content !== "string" ||
        content.trim().length === 0
      ) {
        logBlogError(new Error("Empty or invalid content"), "renderedContent", {
          postId: post.value!.id,
        });
        return '<div class="bg-yellow-50 border border-yellow-200 rounded-lg p-6 text-center"><p class="text-yellow-800">Obsah tohto článku nie je k dispozícii.</p><p class="text-yellow-600 text-sm mt-2">Skúste obnoviť stránku alebo sa vráťte neskôr.</p></div>';
      }

      // The page header already renders the title as <h1>; drop the duplicate in the body
      content = content.replace(/^\s*#\s+.*\n+/, "");

      // Enhanced XSS protection
      content = content
        .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
        .replace(/<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi, "")
        .replace(/<object\b[^<]*(?:(?!<\/object>)<[^<]*)*<\/object>/gi, "")
        .replace(/<embed\b[^<]*(?:(?!<\/embed>)<[^<]*)*<\/embed>/gi, "")
        .replace(/javascript:/gi, "")
        .replace(/vbscript:/gi, "")
        .replace(/data:text\/html/gi, "")
        .replace(/on\w+\s*=/gi, ""); // Remove event handlers

      try {
        // Enhanced markdown-like rendering
        // Convert headers with better error handling
        content = content.replace(/^### (.*$)/gim, (match, title) => {
          const safeTitle = title?.trim() || "Nadpis";
          return `<h3 class="text-xl font-bold text-gray-900 mt-8 mb-4">${safeTitle}</h3>`;
        });
        content = content.replace(/^## (.*$)/gim, (match, title) => {
          const safeTitle = title?.trim() || "Nadpis";
          return `<h2 class="text-2xl font-bold text-gray-900 mt-10 mb-6">${safeTitle}</h2>`;
        });
        content = content.replace(/^# (.*$)/gim, (match, title) => {
          const safeTitle = title?.trim() || "Nadpis";
          return `<h1 class="text-3xl font-bold text-gray-900 mt-12 mb-8">${safeTitle}</h1>`;
        });

        // Convert text formatting with validation
        content = content.replace(/\*\*(.*?)\*\*/g, (match, text) => {
          const safeText = text?.trim() || "";
          return safeText
            ? `<strong class="font-semibold text-gray-900">${safeText}</strong>`
            : "";
        });

        content = content.replace(/\*(.*?)\*/g, (match, text) => {
          const safeText = text?.trim() || "";
          return safeText ? `<em class="italic">${safeText}</em>` : "";
        });

        // Links: [text](/path) or [text](https://...)
        content = content.replace(
          /\[([^\]]+)\]\(((?:\/|https:\/\/)[^)\s"<>]+)\)/g,
          (match, text, url) => {
            const external = url.startsWith("https://");
            return `<a href="${url}" class="text-orange-600 underline hover:text-orange-700"${
              external ? ' target="_blank" rel="noopener noreferrer"' : ""
            }>${text}</a>`;
          }
        );

        // Enhanced paragraph processing
        const paragraphs = content.split("\n\n").filter((p) => p && p.trim());

        if (paragraphs.length === 0) {
          return '<div class="bg-gray-50 border border-gray-200 rounded-lg p-6 text-center"><p class="text-gray-600">Obsah článku nie je k dispozícii.</p></div>';
        }

        content = paragraphs
          .map((p) => {
            const trimmed = p.trim();

            if (!trimmed) return "";

            // Skip if it's already a header or HTML element
            if (
              trimmed.startsWith("<h") ||
              trimmed.startsWith("<div") ||
              trimmed.startsWith("<ul")
            ) {
              return trimmed;
            }

            // Enhanced list handling
            if (trimmed.includes("\n- ")) {
              try {
                const listItems = trimmed
                  .split("\n- ")
                  .filter((item) => item && item.trim());
                const firstItem = listItems[0];
                const otherItems = listItems.slice(1);

                let listHtml = "";

                // Handle text before list
                if (firstItem && !firstItem.startsWith("- ")) {
                  listHtml += `<p class="text-gray-700 leading-relaxed mb-4">${firstItem}</p>`;
                }

                // Create list
                if (otherItems.length > 0) {
                  listHtml +=
                    '<ul class="list-disc list-inside space-y-2 mb-6 ml-4">';

                  // Add first item if it's a list item
                  if (firstItem && firstItem.startsWith("- ")) {
                    const itemText = firstItem.substring(2).trim();
                    if (itemText) {
                      listHtml += `<li class="text-gray-700">${itemText}</li>`;
                    }
                  }

                  // Add other items
                  otherItems.forEach((item) => {
                    const itemText = item.trim();
                    if (itemText) {
                      listHtml += `<li class="text-gray-700">${itemText}</li>`;
                    }
                  });
                  listHtml += "</ul>";
                }

                return listHtml;
              } catch (listError) {
                logBlogError(listError as Error, "listProcessing", {
                  postId: post.value!.id,
                });
                return `<p class="text-gray-700 leading-relaxed mb-6">${trimmed}</p>`;
              }
            }

            // Regular paragraph with length validation
            if (trimmed.length > 10000) {
              logBlogError(
                new Error("Paragraph too long"),
                "paragraphProcessing",
                { postId: post.value!.id, length: trimmed.length }
              );
              return `<p class="text-gray-700 leading-relaxed mb-6">${trimmed.substring(
                0,
                10000
              )}...</p>`;
            }

            return `<p class="text-gray-700 leading-relaxed mb-6">${trimmed}</p>`;
          })
          .filter(Boolean)
          .join("");

        // Final validation
        if (!content || content.trim().length === 0) {
          return '<div class="bg-gray-50 border border-gray-200 rounded-lg p-6 text-center"><p class="text-gray-600">Obsah článku sa nepodarilo spracovať.</p></div>';
        }

        return content;
      } catch (processingError) {
        logBlogError(processingError as Error, "contentProcessing", {
          postId: post.value!.id,
        });
        return '<div class="bg-red-50 border border-red-200 rounded-lg p-6 text-center"><p class="text-red-800">Chyba pri spracovaní obsahu článku.</p><p class="text-red-600 text-sm mt-2">Skúste obnoviť stránku.</p></div>';
      }
    },
    '<div class="bg-red-50 border border-red-200 rounded-lg p-6 text-center"><p class="text-red-800">Chyba pri načítaní obsahu článku.</p><p class="text-red-600 text-sm mt-2">Skúste obnoviť stránku alebo sa vráťte neskôr.</p></div>',
    "renderedContent"
  );
};

// Methods
const loadPost = async () => {
  await withErrorBoundary(
    async () => {
      isLoading.value = true;
      const slug = route.params.slug as string;

      // Enhanced slug validation
      if (!slug || typeof slug !== "string" || slug.trim().length === 0) {
        logBlogError(new Error("Invalid slug provided"), "loadPost", { slug });
        post.value = null;
        await loadSuggestedPosts();
        return;
      }

      const cleanSlug = slug.trim().toLowerCase();

      // Validate slug format
      if (!/^[a-z0-9-]+$/.test(cleanSlug)) {
        logBlogError(new Error("Invalid slug format"), "loadPost", {
          slug: cleanSlug,
        });
        post.value = null;
        await loadSuggestedPosts();
        return;
      }

      // Get the blog post with error handling
      const foundPost = await withErrorBoundary(
        () => getPostBySlug(cleanSlug),
        null,
        "getPostBySlug"
      );

      if (!foundPost) {
        // Post not found, show 404 with suggested posts
        logBlogError(new Error(`Blog post not found`), "loadPost", {
          slug: cleanSlug,
        });
        post.value = null;
        await loadSuggestedPosts();
        return;
      }

      // Enhanced post data validation
      const validation = validateBlogPostData(foundPost);
      if (!validation.isValid) {
        logBlogError(new Error("Blog post validation failed"), "loadPost", {
          slug: cleanSlug,
          errors: validation.errors,
        });

        // Try to recover with fallback data
        if (validation.sanitized) {
          post.value = getBlogPostFallbacks(validation.sanitized);
        } else {
          post.value = handleCorruptedPost(
            foundPost.id || cleanSlug,
            new Error("Post data corrupted")
          );
        }

        // Render content after post recovery
        await renderContent();
      } else {
        // Check if post is published
        if (foundPost.status !== "published") {
          // Draft post, show 404 to non-admin users
          logBlogError(new Error(`Unpublished post accessed`), "loadPost", {
            slug: cleanSlug,
            status: foundPost.status,
          });
          post.value = null;
          await loadSuggestedPosts();
          return;
        }

        // Apply comprehensive fallbacks for missing data
        post.value = getBlogPostFallbacks(foundPost);
      }

      // Render content after post is loaded
      await renderContent();

      // Get related posts with enhanced error handling
      relatedPosts.value = await withErrorBoundary(
        () => getRelatedPosts(post.value!, 6),
        [],
        "getRelatedPosts"
      );

      // Get navigation posts (previous/next) with enhanced error handling
      navigationPosts.value = await withErrorBoundary(
        async () => {
          const allPublishedPosts = getPublishedPosts().sort((a, b) => {
            const dateA = new Date(a.publishedAt).getTime();
            const dateB = new Date(b.publishedAt).getTime();

            if (isNaN(dateA) || isNaN(dateB)) {
              logBlogError(
                new Error("Invalid date found in posts for sorting"),
                "navigationPosts",
                { postA: a.id, postB: b.id }
              );
              return 0;
            }

            return dateB - dateA;
          });

          const currentIndex = allPublishedPosts.findIndex(
            (p) => p.id === post.value?.id
          );

          if (currentIndex !== -1) {
            return {
              prev:
                currentIndex < allPublishedPosts.length - 1
                  ? allPublishedPosts[currentIndex + 1] || null
                  : null,
              next:
                currentIndex > 0
                  ? allPublishedPosts[currentIndex - 1] || null
                  : null,
            };
          } else {
            return { prev: null, next: null };
          }
        },
        { prev: null, next: null },
        "loadNavigationPosts"
      );

      // Set SEO and structured data will be handled in watch
      // This avoids SSR issues with async context
    },
    null,
    "loadPost"
  );

  isLoading.value = false;
};

const formatDate = (dateString: string) => {
  return safeFormatDate(dateString);
};

const handleImageError = (event: Event) => {
  console.warn(
    "Failed to load featured image:",
    (event.target as HTMLImageElement)?.src
  );
  imageError.value = true;
  imageLoading.value = false;
};

const handleImageLoad = () => {
  imageLoading.value = false;
  imageError.value = false;
};

// Social sharing methods
const shareOnFacebook = () => {
  if (!post.value) return;
  const url = encodeURIComponent(window.location.href);
  window.open(
    `https://www.facebook.com/sharer/sharer.php?u=${url}`,
    "_blank",
    "width=600,height=400"
  );
};

const shareOnTwitter = () => {
  if (!post.value) return;
  const url = encodeURIComponent(window.location.href);
  const text = encodeURIComponent(
    `${post.value.title} - ${post.value.excerpt}`
  );
  window.open(
    `https://twitter.com/intent/tweet?url=${url}&text=${text}`,
    "_blank",
    "width=600,height=400"
  );
};

const shareOnLinkedIn = () => {
  if (!post.value) return;
  const url = encodeURIComponent(window.location.href);
  window.open(
    `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
    "_blank",
    "width=600,height=400"
  );
};

const copyLink = async () => {
  try {
    await navigator.clipboard.writeText(window.location.href);
    linkCopied.value = true;
    setTimeout(() => {
      linkCopied.value = false;
    }, 2000);
  } catch (error) {
    console.error("Failed to copy link:", error);
    // Fallback for older browsers
    const textArea = document.createElement("textarea");
    textArea.value = window.location.href;
    document.body.appendChild(textArea);
    textArea.select();
    document.execCommand("copy");
    document.body.removeChild(textArea);
    linkCopied.value = true;
    setTimeout(() => {
      linkCopied.value = false;
    }, 2000);
  }
};

// Watch for route changes
watch(
  () => route.params.slug,
  () => {
    loadPost();
  }
);

// Watch for post changes to re-render content
watch(
  () => post.value,
  () => {
    if (post.value) {
      renderContent();
    }
  }
);

// Re-apply SEO when navigating between posts on the client
watch(
  () => post.value,
  (newPost, oldPost) => {
    if (newPost && oldPost && import.meta.client) {
      try {
        const breadcrumbs = [
          { name: "Domov", url: "/" },
          { name: "Blog", url: "/blog" },
          { name: newPost.title, url: `/blog/${newPost.slug}` },
        ];

        setBlogPostSEO(newPost, breadcrumbs);
        setBreadcrumbSchema(breadcrumbs);
      } catch (seoError) {
        logBlogError(seoError as Error, "setSEOData", {
          postId: newPost.id,
        });
      }
    }
  }
);

// Load post on mount
await loadPost();

// Handle 404 case
if (!post.value && !isLoading.value) {
  throw createError({
    statusCode: 404,
    statusMessage: "Blog post not found",
  });
}

// Set SEO + structured data during setup so it is part of the server-rendered HTML
if (post.value) {
  try {
    const breadcrumbs = [
      { name: "Domov", url: "/" },
      { name: "Blog", url: "/blog" },
      { name: post.value.title, url: `/blog/${post.value.slug}` },
    ];

    setBlogPostSEO(post.value, breadcrumbs);
    setBreadcrumbSchema(breadcrumbs);
  } catch (seoError) {
    logBlogError(seoError as Error, "setSEOData", {
      postId: post.value.id,
    });
  }
}
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* Custom prose styles for better typography */
.prose {
  color: #374151;
  line-height: 1.75;
}

.prose h1,
.prose h2,
.prose h3 {
  color: #111827;
  font-weight: 700;
}

.prose h1 {
  font-size: 1.875rem;
  line-height: 2.25rem;
  margin-top: 3rem;
  margin-bottom: 2rem;
}

.prose h2 {
  font-size: 1.5rem;
  line-height: 2rem;
  margin-top: 2.5rem;
  margin-bottom: 1.5rem;
}

.prose h3 {
  font-size: 1.25rem;
  line-height: 1.75rem;
  margin-top: 2rem;
  margin-bottom: 1rem;
}

.prose p {
  margin-bottom: 1.5rem;
}

.prose ul {
  margin-bottom: 1.5rem;
  padding-left: 1rem;
}

.prose li {
  margin-bottom: 0.5rem;
}

.prose strong {
  font-weight: 600;
  color: #111827;
}

.prose em {
  font-style: italic;
}

/* Responsive adjustments */
@media (max-width: 640px) {
  .prose h1 {
    font-size: 1.5rem;
    line-height: 2rem;
  }

  .prose h2 {
    font-size: 1.25rem;
    line-height: 1.75rem;
  }

  .prose h3 {
    font-size: 1.125rem;
    line-height: 1.5rem;
  }
}
</style>
