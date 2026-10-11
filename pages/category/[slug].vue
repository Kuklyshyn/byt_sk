<template>
  <div />
</template>

<script setup lang="ts">
// Legacy URL: categories are now property-type filters on /properties
definePageMeta({ layout: false });
const route = useRoute();
await navigateTo(
  { path: "/properties", query: { property_type: String(route.params.slug) } },
  { redirectCode: 301 }
);
</script>
