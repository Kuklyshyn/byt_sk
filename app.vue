<template>
  <div>
    <NuxtPage />
  </div>
</template>

<script setup lang="ts">
// NOTE: this file must live in the project root (srcDir is "./"); the old app/app.vue was ignored by Nuxt.
// Server-rendered canonical + og:url for every page (query string dropped).
// Pages that need something more specific override it with their own useHead.
const route = useRoute();
const config = useRuntimeConfig();

const canonicalUrl = computed(() => {
  const path = route.path.replace(/\/+$/, "") || "";
  return `${config.public.siteUrl}${path}`;
});

// Private / account pages must stay out of the index
const NOINDEX_PREFIXES = [
  "/auth",
  "/admin",
  "/my-ads",
  "/messages",
  "/profile",
  "/create-property",
  "/create-ad",
  "/properties/edit",
];
const isPrivate = computed(() =>
  NOINDEX_PREFIXES.some(
    (prefix) => route.path === prefix || route.path.startsWith(`${prefix}/`)
  )
);

useHead(() => ({
  // Pages that only declare definePageMeta({ title, description }) get real tags too
  title: (route.meta.title as string | undefined) || undefined,
  link: [{ key: "canonical", rel: "canonical", href: canonicalUrl.value }],
  meta: [
    { key: "og:url", property: "og:url", content: canonicalUrl.value },
    ...(route.meta.description
      ? [{ key: "description", name: "description", content: route.meta.description as string }]
      : []),
    ...(isPrivate.value
      ? [{ key: "robots", name: "robots", content: "noindex, nofollow" }]
      : []),
  ],
}));
</script>
