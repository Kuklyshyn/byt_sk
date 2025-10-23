<template>
  <article class="prose prose-lg max-w-none">
    <!-- Article Header -->
    <header class="mb-8 pb-8 border-b border-gray-200">
      <h1 class="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
        {{ post.title }}
      </h1>

      <!-- Meta Information -->
      <div class="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-4">
        <!-- Author -->
        <div class="flex items-center">
          <div
            class="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center mr-3"
          >
            <span class="text-white text-sm font-medium">
              {{ post.author.charAt(0).toUpperCase() }}
            </span>
          </div>
          <span class="font-medium">{{ post.author }}</span>
        </div>

        <!-- Publication Date -->
        <div class="flex items-center">
          <svg
            class="w-4 h-4 mr-2"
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

        <!-- Reading Time -->
        <div class="flex items-center">
          <svg
            class="w-4 h-4 mr-2"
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

        <!-- Updated indicator -->
        <div
          v-if="post.updatedAt && post.updatedAt !== post.publishedAt"
          class="flex items-center text-orange-600"
        >
          <svg
            class="w-4 h-4 mr-2"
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
      </div>

      <!-- Tags -->
      <div
        v-if="post.tags && post.tags.length > 0"
        class="flex flex-wrap gap-2"
      >
        <span
          v-for="tag in post.tags"
          :key="tag"
          class="inline-block bg-orange-100 text-orange-800 text-sm px-3 py-1 rounded-full hover:bg-orange-200 transition-colors cursor-pointer"
          @click="$emit('tagClick', tag)"
        >
          #{{ tag }}
        </span>
      </div>
    </header>

    <!-- Featured Image -->
    <div
      v-if="post.featuredImage"
      class="mb-8 rounded-lg overflow-hidden shadow-lg"
    >
      <img
        :src="post.featuredImage"
        :alt="post.title"
        class="w-full h-auto object-cover"
        loading="lazy"
      />
    </div>

    <!-- Article Content -->
    <div class="blog-content">
      <SafeContent
        :content="renderedContent"
        :allowed-tags="allowedTags"
        content-class="prose prose-lg max-w-none prose-headings:text-gray-900 prose-headings:font-bold prose-p:text-gray-700 prose-p:leading-relaxed prose-a:text-orange-600 prose-a:no-underline hover:prose-a:underline prose-strong:text-gray-900 prose-ul:text-gray-700 prose-ol:text-gray-700 prose-li:text-gray-700 prose-blockquote:border-orange-500 prose-blockquote:text-gray-600 prose-code:text-orange-600 prose-code:bg-orange-50 prose-code:px-1 prose-code:py-0.5 prose-code:rounded"
      />
    </div>

    <!-- Social Sharing -->
    <div class="mt-8 pt-8 border-t border-gray-200">
      <h3 class="text-lg font-semibold text-gray-900 mb-4">Zdieľať článok</h3>
      <div class="flex flex-wrap gap-3">
        <button
          @click="shareOnFacebook"
          class="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <svg class="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
            <path
              d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"
            />
          </svg>
          Facebook
        </button>

        <button
          @click="shareOnTwitter"
          class="flex items-center px-4 py-2 bg-blue-400 text-white rounded-lg hover:bg-blue-500 transition-colors"
        >
          <svg class="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
            <path
              d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"
            />
          </svg>
          Twitter
        </button>

        <button
          @click="copyLink"
          class="flex items-center px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
        >
          <svg
            class="w-4 h-4 mr-2"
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
          Kopírovať odkaz
        </button>
      </div>
    </div>
  </article>
</template>

<script setup lang="ts">
import type { BlogPost } from "~/types/blog";

interface Props {
  post: BlogPost;
}

const props = defineProps<Props>();

// Emits
const emit = defineEmits<{
  tagClick: [tag: string];
}>();

// Allowed HTML tags for content rendering
const allowedTags = [
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "p",
  "br",
  "strong",
  "b",
  "em",
  "i",
  "ul",
  "ol",
  "li",
  "blockquote",
  "code",
  "pre",
  "a",
  "img",
  "table",
  "thead",
  "tbody",
  "tr",
  "th",
  "td",
];

// Calculate reading time
const readingTime = computed(() => {
  const wordsPerMinute = 200;
  const wordCount = props.post.content.split(/\s+/).length;
  return Math.max(1, Math.ceil(wordCount / wordsPerMinute));
});

// Render markdown-like content to HTML
const renderedContent = computed(() => {
  let content = props.post.content;

  // Convert markdown-style headers
  content = content.replace(/^### (.*$)/gim, "<h3>$1</h3>");
  content = content.replace(/^## (.*$)/gim, "<h2>$1</h2>");
  content = content.replace(/^# (.*$)/gim, "<h1>$1</h1>");

  // Convert bold and italic
  content = content.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
  content = content.replace(/\*(.*?)\*/g, "<em>$1</em>");

  // Convert line breaks to paragraphs
  content = content.replace(/\n\n/g, "</p><p>");
  content = content.replace(/\n/g, "<br>");

  // Wrap in paragraph tags if not already wrapped
  if (!content.startsWith("<")) {
    content = "<p>" + content + "</p>";
  }

  return content;
});

// Format date helper
const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleDateString("sk-SK", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

// Social sharing functions
const shareOnFacebook = () => {
  const url = encodeURIComponent(window.location.href);
  const title = encodeURIComponent(props.post.title);
  window.open(
    `https://www.facebook.com/sharer/sharer.php?u=${url}&quote=${title}`,
    "_blank",
    "width=600,height=400"
  );
};

const shareOnTwitter = () => {
  const url = encodeURIComponent(window.location.href);
  const title = encodeURIComponent(props.post.title);
  window.open(
    `https://twitter.com/intent/tweet?url=${url}&text=${title}`,
    "_blank",
    "width=600,height=400"
  );
};

const copyLink = async () => {
  try {
    await navigator.clipboard.writeText(window.location.href);
    // You could add a toast notification here
    alert("Odkaz bol skopírovaný do schránky!");
  } catch (err) {
    console.error("Failed to copy link:", err);
  }
};
</script>

<style scoped>
.blog-content :deep(h1),
.blog-content :deep(h2),
.blog-content :deep(h3),
.blog-content :deep(h4),
.blog-content :deep(h5),
.blog-content :deep(h6) {
  margin-top: 2rem;
  margin-bottom: 1rem;
  font-weight: 700;
  line-height: 1.25;
}

.blog-content :deep(h1) {
  font-size: 2.25rem;
}

.blog-content :deep(h2) {
  font-size: 1.875rem;
}

.blog-content :deep(h3) {
  font-size: 1.5rem;
}

.blog-content :deep(p) {
  margin-bottom: 1rem;
  line-height: 1.75;
}

.blog-content :deep(ul),
.blog-content :deep(ol) {
  margin-bottom: 1rem;
  padding-left: 1.5rem;
}

.blog-content :deep(li) {
  margin-bottom: 0.5rem;
}

.blog-content :deep(blockquote) {
  border-left: 4px solid #f97316;
  padding-left: 1rem;
  margin: 1.5rem 0;
  font-style: italic;
  color: #6b7280;
}

.blog-content :deep(code) {
  background-color: #fef3c7;
  color: #f97316;
  padding: 0.125rem 0.25rem;
  border-radius: 0.25rem;
  font-size: 0.875rem;
}

.blog-content :deep(pre) {
  background-color: #f3f4f6;
  padding: 1rem;
  border-radius: 0.5rem;
  overflow-x: auto;
  margin: 1rem 0;
}

.blog-content :deep(a) {
  color: #f97316;
  text-decoration: none;
}

.blog-content :deep(a:hover) {
  text-decoration: underline;
}
</style>
