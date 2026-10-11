<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <AppHeader />

    <!-- Hero Section -->
    <section class="bg-gradient-to-br from-orange-500 to-orange-600 text-white">
      <div class="max-w-7xl mx-auto px-4 py-16">
        <div class="text-center">
          <h1
            class="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 leading-tight"
          >
            Blog o nehnuteľnostiach
          </h1>
          <p class="text-lg sm:text-xl text-orange-100 mb-8 max-w-3xl mx-auto">
            Praktické rady, trendy a odborné články o nehnuteľnostiach na
            Slovensku
          </p>

          <!-- Search Bar -->
          <div class="max-w-2xl mx-auto">
            <div class="bg-white rounded-2xl shadow-2xl p-2">
              <div class="flex flex-col sm:flex-row gap-2">
                <div class="flex-1">
                  <input
                    v-model="searchQuery"
                    type="text"
                    placeholder="Hľadať v článkoch..."
                    class="w-full px-6 py-4 text-lg rounded-xl border-0 focus:outline-none focus:ring-0 text-gray-900"
                    @keyup.enter="handleSearch"
                  />
                </div>
                <button
                  @click="handleSearch"
                  class="px-6 py-4 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl transition-colors flex items-center justify-center"
                >
                  <svg
                    class="w-5 h-5 sm:mr-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                  <span class="hidden sm:inline">Hľadať</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Breadcrumb Navigation -->
    <section class="bg-white border-b border-gray-100">
      <div class="max-w-7xl mx-auto px-4 py-4">
        <nav>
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
              <span class="text-gray-900 font-medium">Blog</span>
            </li>
            <li v-if="selectedTag" class="flex items-center">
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
              <span class="text-gray-900 font-medium capitalize">{{
                selectedTag
              }}</span>
            </li>
          </ol>
        </nav>
      </div>
    </section>

    <!-- Filters and Tags -->
    <section class="bg-white border-b border-gray-200">
      <div class="max-w-7xl mx-auto px-4 py-6">
        <div
          class="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between"
        >
          <!-- Tags Filter -->
          <div class="flex flex-wrap gap-2">
            <button
              @click="selectedTag = ''"
              :class="[
                'px-4 py-2 rounded-full text-sm font-medium transition-colors',
                selectedTag === ''
                  ? 'bg-orange-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200',
              ]"
            >
              Všetky články
            </button>
            <button
              v-for="tag in availableTags"
              :key="tag"
              @click="selectedTag = tag"
              :class="[
                'px-4 py-2 rounded-full text-sm font-medium transition-colors capitalize',
                selectedTag === tag
                  ? 'bg-orange-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200',
              ]"
            >
              {{ tag }}
            </button>
          </div>

          <!-- Results Count -->
          <div class="text-sm text-gray-600">
            {{ filteredPosts.length }}
            {{ filteredPosts.length === 1 ? "článok" : "článkov" }}
          </div>
        </div>
      </div>
    </section>

    <!-- Blog Posts Grid -->
    <section class="py-16">
      <div class="max-w-7xl mx-auto px-4">
        <!-- Loading State -->
        <div
          v-if="isLoading"
          class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <div
            v-for="i in 6"
            :key="i"
            class="bg-white rounded-2xl shadow-sm animate-pulse"
          >
            <div class="h-48 bg-gray-200 rounded-t-2xl"></div>
            <div class="p-6">
              <div class="h-4 bg-gray-200 rounded mb-2"></div>
              <div class="h-4 bg-gray-200 rounded mb-4 w-3/4"></div>
              <div class="h-3 bg-gray-200 rounded mb-2"></div>
              <div class="h-3 bg-gray-200 rounded mb-2 w-5/6"></div>
              <div class="h-3 bg-gray-200 rounded w-2/3"></div>
            </div>
          </div>
        </div>

        <!-- Blog Posts -->
        <div
          v-else-if="paginatedPosts.length > 0"
          class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <article
            v-for="post in paginatedPosts"
            :key="post.id"
            class="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden group"
          >
            <!-- Featured Image -->
            <div class="relative h-48 overflow-hidden">
              <img
                v-if="post.featuredImage"
                :src="post.featuredImage"
                :alt="post.title"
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
                  v-for="tag in post.tags.slice(0, 2)"
                  :key="tag"
                  class="px-2 py-1 bg-orange-100 text-orange-700 text-xs rounded-full capitalize"
                >
                  {{ tag }}
                </span>
              </div>

              <!-- Title -->
              <h2
                class="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-orange-600 transition-colors"
              >
                <NuxtLink :to="`/blog/${post.slug}`">
                  {{ post.title }}
                </NuxtLink>
              </h2>

              <!-- Excerpt -->
              <p class="text-gray-600 mb-4 line-clamp-3">
                {{ post.excerpt }}
              </p>

              <!-- Meta -->
              <div
                class="flex items-center justify-between text-sm text-gray-500"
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
                  <span>{{ post.author }}</span>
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
                  <span>{{ formatDate(post.publishedAt) }}</span>
                </div>
              </div>

              <!-- Read More Link -->
              <div class="mt-4">
                <NuxtLink
                  :to="`/blog/${post.slug}`"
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
            </div>
          </article>
        </div>

        <!-- Empty State -->
        <div v-else class="text-center py-16">
          <div class="text-gray-400 mb-4">
            <svg
              class="w-16 h-16 mx-auto"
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
          <h3 class="text-lg font-semibold text-gray-900 mb-2">
            Žiadne články nenájdené
          </h3>
          <p class="text-gray-600 mb-4">
            {{
              searchQuery || selectedTag
                ? "Skúste zmeniť vyhľadávacie kritériá"
                : "Zatiaľ nie sú k dispozícii žiadne články"
            }}
          </p>
          <button
            v-if="searchQuery || selectedTag"
            @click="clearFilters"
            class="inline-flex items-center px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
          >
            Vymazať filtre
          </button>
        </div>

        <!-- Pagination -->
        <div v-if="totalPages > 1" class="flex justify-center mt-12">
          <nav class="flex items-center space-x-2">
            <!-- Previous Button -->
            <button
              @click="goToPage(currentPage - 1)"
              :disabled="currentPage === 1"
              :class="[
                'px-3 py-2 rounded-lg font-medium transition-colors',
                currentPage === 1
                  ? 'text-gray-400 cursor-not-allowed'
                  : 'text-gray-700 hover:bg-gray-100',
              ]"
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
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>

            <!-- Page Numbers -->
            <button
              v-for="page in visiblePages"
              :key="page"
              @click="goToPage(page)"
              :class="[
                'px-4 py-2 rounded-lg font-medium transition-colors',
                page === currentPage
                  ? 'bg-orange-500 text-white'
                  : 'text-gray-700 hover:bg-gray-100',
              ]"
            >
              {{ page }}
            </button>

            <!-- Next Button -->
            <button
              @click="goToPage(currentPage + 1)"
              :disabled="currentPage === totalPages"
              :class="[
                'px-3 py-2 rounded-lg font-medium transition-colors',
                currentPage === totalPages
                  ? 'text-gray-400 cursor-not-allowed'
                  : 'text-gray-700 hover:bg-gray-100',
              ]"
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
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </nav>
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
  getPublishedPosts,
  searchPosts,
  getPostsByTag,
  getAllTags,
  validatePost,
} = useBlog();
const {
  validateBlogPostData,
  withErrorBoundary,
  logBlogError,
  safeFormatDate,
} = useBlogErrorHandling();
const route = useRoute();
const router = useRouter();

// Reactive state
const isLoading = ref(true);
const searchQuery = ref((route.query.q as string) || "");
const selectedTag = ref((route.query.tag as string) || "");
const currentPage = ref(parseInt((route.query.page as string) || "1"));

// Constants
const POSTS_PER_PAGE = 9;

// Data
const allPosts = ref<BlogPost[]>([]);
const availableTags = ref<string[]>([]);

// Computed properties
const filteredPosts = computed(() => {
  try {
    // Ensure allPosts.value is always an array
    if (!Array.isArray(allPosts.value)) {
      logBlogError(new Error("allPosts is not an array"), "filteredPosts", {
        allPostsType: typeof allPosts.value,
      });
      return [];
    }

    let posts = [...allPosts.value]; // Create a copy to avoid mutations

    // Enhanced search filter with validation
    if (searchQuery.value && searchQuery.value.trim()) {
      const query = searchQuery.value.trim();

      // Validate search query
      if (query.length > 100) {
        logBlogError(new Error("Search query too long"), "filteredPosts", {
          queryLength: query.length,
        });
        return [];
      }

      try {
        const searchResults = searchPosts(query);
        posts = Array.isArray(searchResults) ? searchResults : [];
      } catch (error) {
        logBlogError(error as Error, "searchPosts", { query });
        return [];
      }
    }

    // Enhanced tag filter with validation
    if (selectedTag.value && selectedTag.value.trim()) {
      const tag = selectedTag.value.trim();

      posts = posts.filter((post) => {
        try {
          if (!post || typeof post !== "object") {
            logBlogError(new Error("Invalid post object"), "tagFilter", {
              post,
            });
            return false;
          }

          if (!post.tags || !Array.isArray(post.tags)) {
            logBlogError(new Error("Post has invalid tags"), "tagFilter", {
              postId: post.id,
              tags: post.tags,
            });
            return false;
          }

          return post.tags.some((postTag) => {
            if (typeof postTag !== "string") {
              logBlogError(new Error("Invalid tag type"), "tagFilter", {
                postId: post.id,
                tagType: typeof postTag,
              });
              return false;
            }
            return postTag.toLowerCase().includes(tag.toLowerCase());
          });
        } catch (error) {
          logBlogError(error as Error, "tagFilterPost", {
            postId: post?.id || "unknown",
          });
          return false;
        }
      });
    }

    // Enhanced sorting with comprehensive error handling
    try {
      return posts.sort((a, b) => {
        try {
          // Validate post objects
          if (!a || !b || typeof a !== "object" || typeof b !== "object") {
            logBlogError(
              new Error("Invalid post objects in sorting"),
              "postSorting",
              { postA: a?.id || "invalid", postB: b?.id || "invalid" }
            );
            return 0;
          }

          // Validate and parse dates
          const dateA = new Date(a.publishedAt);
          const dateB = new Date(b.publishedAt);

          if (isNaN(dateA.getTime())) {
            logBlogError(new Error("Invalid publishedAt date"), "postSorting", {
              postId: a.id,
              date: a.publishedAt,
            });
            return 1; // Put invalid dates at the end
          }

          if (isNaN(dateB.getTime())) {
            logBlogError(new Error("Invalid publishedAt date"), "postSorting", {
              postId: b.id,
              date: b.publishedAt,
            });
            return -1; // Put invalid dates at the end
          }

          return dateB.getTime() - dateA.getTime();
        } catch (error) {
          logBlogError(error as Error, "postSorting", {
            postA: a?.id || "unknown",
            postB: b?.id || "unknown",
          });
          return 0;
        }
      });
    } catch (error) {
      logBlogError(error as Error, "postSortingMain", {
        postsLength: posts.length,
      });
      return posts; // Return unsorted posts if sorting fails
    }
  } catch (error) {
    logBlogError(error as Error, "filteredPostsMain");
    return [];
  }
});

const totalPages = computed(() => {
  try {
    const posts = filteredPosts.value;

    // Ensure we have a valid array
    if (!Array.isArray(posts)) {
      logBlogError(
        new Error("filteredPosts is not an array for totalPages"),
        "totalPages",
        { postsType: typeof posts }
      );
      return 1;
    }

    const total = Math.ceil(posts.length / POSTS_PER_PAGE);
    return total > 0 ? total : 1;
  } catch (error) {
    logBlogError(error as Error, "totalPages");
    return 1;
  }
});

const paginatedPosts = computed(() => {
  try {
    const posts = filteredPosts.value;

    // Ensure we have a valid array
    if (!Array.isArray(posts)) {
      logBlogError(
        new Error("filteredPosts is not an array"),
        "paginatedPosts",
        { postsType: typeof posts, posts }
      );
      return [];
    }

    const start = (currentPage.value - 1) * POSTS_PER_PAGE;
    const end = start + POSTS_PER_PAGE;

    return posts.slice(start, end);
  } catch (error) {
    logBlogError(error as Error, "paginatedPosts");
    return [];
  }
});

const visiblePages = computed(() => {
  const pages = [];
  const total = totalPages.value;
  const current = currentPage.value;

  // Show up to 5 pages around current page
  let start = Math.max(1, current - 2);
  let end = Math.min(total, current + 2);

  // Adjust if we're near the beginning or end
  if (end - start < 4) {
    if (start === 1) {
      end = Math.min(total, start + 4);
    } else if (end === total) {
      start = Math.max(1, end - 4);
    }
  }

  for (let i = start; i <= end; i++) {
    pages.push(i);
  }

  return pages;
});

// Methods
const handleSearch = () => {
  currentPage.value = 1;
  updateURL();
};

const goToPage = (page: number) => {
  if (page >= 1 && page <= totalPages.value) {
    currentPage.value = page;
    updateURL();

    // Scroll to top
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
};

const clearFilters = () => {
  searchQuery.value = "";
  selectedTag.value = "";
  currentPage.value = 1;
  updateURL();
};

const updateURL = () => {
  const query: Record<string, string> = {};

  if (searchQuery.value.trim()) {
    query.q = searchQuery.value.trim();
  }

  if (selectedTag.value) {
    query.tag = selectedTag.value;
  }

  if (currentPage.value > 1) {
    query.page = currentPage.value.toString();
  }

  router.push({
    path: "/blog",
    query: Object.keys(query).length > 0 ? query : undefined,
  });
};

const formatDate = (dateString: string) => {
  return safeFormatDate(dateString);
};

const loadData = async () => {
  try {
    isLoading.value = true;

    // Load published posts with enhanced validation
    let posts = [];
    try {
      posts = getPublishedPosts();
    } catch (error) {
      logBlogError(error as Error, "getPublishedPosts");
      posts = [];
    }

    // Enhanced validation with data recovery
    allPosts.value = posts.filter((post) => {
      try {
        const validation = validateBlogPostData(post);
        if (!validation.isValid) {
          logBlogError(new Error("Invalid blog post found"), "loadData", {
            postId: post.id,
            errors: validation.errors,
          });
          return false;
        }
        return true;
      } catch (error) {
        logBlogError(error as Error, "postValidation", {
          postId: post.id || "unknown",
        });
        return false;
      }
    });

    // Load available tags with enhanced error handling
    try {
      // Only the most used tags as filter chips (the full list is far too long)
      const counts = new Map<string, number>();
      for (const post of allPosts.value) {
        for (const tag of post.tags) {
          const key = tag.trim().toLowerCase();
          if (/^\d{4}$/.test(key)) continue; // skip bare years such as "2025"
          counts.set(key, (counts.get(key) || 0) + 1);
        }
      }
      availableTags.value = [...counts.entries()]
        .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "sk"))
        .slice(0, 10)
        .map(([tag]) => tag);
    } catch (error) {
      logBlogError(error as Error, "getAllTags");
      availableTags.value = [];
    }

    // Reset to page 1 if current page is out of range
    if (currentPage.value > totalPages.value && totalPages.value > 0) {
      currentPage.value = 1;
      updateURL();
    }

    // Log successful data load
    console.info(
      `Blog data loaded: ${allPosts.value.length} posts, ${availableTags.value.length} tags`
    );
  } catch (error) {
    logBlogError(error as Error, "loadData");
    allPosts.value = [];
    availableTags.value = [];
  } finally {
    isLoading.value = false;
  }
};

// Watchers
watch([searchQuery, selectedTag], () => {
  handleSearch();
});

// SEO and Structured Data
const { setBlogListingSEO, generateBlogSearchStructuredData } = useBlogSEO();
const { setBreadcrumbSchema } = useStructuredData();

// Set SEO based on current filters
const updateSEO = () => {
  // Set blog listing SEO with tag filter
  setBlogListingSEO(selectedTag.value || undefined);

  // Set breadcrumb structured data
  const breadcrumbs = [
    { name: "Domov", url: "/" },
    { name: "Blog", url: "/blog" },
  ];

  if (selectedTag.value) {
    breadcrumbs.push({
      name: selectedTag.value,
      url: `/blog?tag=${selectedTag.value}`,
    });
  }

  setBreadcrumbSchema(breadcrumbs);

  // Add search results structured data if there's a search query or filter
  if (searchQuery.value || selectedTag.value) {
    const searchStructuredData = generateBlogSearchStructuredData(
      filteredPosts.value,
      searchQuery.value || undefined
    );

    useHead({
      script: [
        {
          type: "application/ld+json",
          innerHTML: JSON.stringify(searchStructuredData),
        },
      ],
    });
  }
};

// Watch for changes that affect SEO
watch([selectedTag, searchQuery], () => {
  updateSEO();
});

// Load data, then set SEO during setup so it is part of the server-rendered HTML
await loadData();
updateSEO();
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
