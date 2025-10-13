<template>
  <div v-html="sanitizedContent" :class="contentClass"></div>
</template>

<script setup lang="ts">
interface Props {
  content: string;
  allowedTags?: string[];
  contentClass?: string;
}

const props = withDefaults(defineProps<Props>(), {
  allowedTags: () => ["b", "i", "em", "strong", "p", "br", "ul", "ol", "li"],
  contentClass: "",
});

const sanitizedContent = computed(() => {
  if (!props.content) return "";

  // Import sanitization utility
  const { sanitizeHtml } = $fetch("/api/_validation-utils").catch(() => ({
    sanitizeHtml: (html: string) => html?.replace(/<[^>]*>/g, "") || "",
  }));

  // Client-side sanitization with DOMPurify if available
  if (process.client && window.DOMPurify) {
    return window.DOMPurify.sanitize(props.content, {
      ALLOWED_TAGS: props.allowedTags,
      ALLOWED_ATTR: [],
    });
  }

  // Fallback: basic sanitization
  return props.content
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
    .replace(/javascript:/gi, "")
    .replace(/on\w+\s*=/gi, "");
});
</script>

<style scoped>
/* Ensure safe content styling */
:deep(a) {
  color: #f97316;
  text-decoration: underline;
}

:deep(a:hover) {
  color: #ea580c;
}

/* Prevent CSS injection */
:deep(*) {
  max-width: 100%;
  word-wrap: break-word;
}
</style>
