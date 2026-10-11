<template>
  <div>
    <NuxtPage />
  </div>
</template>

<script setup lang="ts">
// Server-rendered canonical + og:url for every page (query string dropped).
// Pages that need something more specific override it with their own useHead.
const route = useRoute();
const config = useRuntimeConfig();

const canonicalUrl = computed(() => {
  const path = route.path.replace(/\/+$/, "") || "";
  return `${config.public.siteUrl}${path}`;
});

useHead({
  link: [{ key: "canonical", rel: "canonical", href: canonicalUrl }],
  meta: [{ key: "og:url", property: "og:url", content: canonicalUrl }],
});
</script>

<style>
@import "./assets/css/main.css";
</style>
