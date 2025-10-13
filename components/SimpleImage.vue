<template>
  <div :class="containerClass" :style="{ aspectRatio: aspectRatio }">
    <!-- Main image -->
    <img
      :src="optimizedSrc"
      :alt="alt"
      :class="imageClass"
      :loading="eager ? 'eager' : 'lazy'"
      @load="onLoad"
      @error="onError"
    />

    <!-- Error state -->
    <div
      v-if="hasError"
      class="absolute inset-0 flex items-center justify-center bg-gray-100 text-gray-500"
    >
      <svg
        class="w-12 h-12"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
        />
      </svg>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  quality?: number;
  format?: "webp" | "jpeg" | "png";
  eager?: boolean;
  containerClass?: string;
  imageClass?: string;
  aspectRatio?: string;
}

const props = withDefaults(defineProps<Props>(), {
  width: 800,
  height: undefined,
  quality: 80,
  format: "webp",
  eager: false,
  containerClass: "relative overflow-hidden",
  imageClass: "w-full h-full object-cover",
  aspectRatio: undefined,
});

const hasError = ref(false);

// Simple optimized image URL
const optimizedSrc = computed(() => {
  if (!props.src) return "";

  // Check if it's a Supabase Storage URL
  if (props.src.includes("supabase.co/storage")) {
    const params = new URLSearchParams();
    if (props.width) params.append("width", props.width.toString());
    if (props.height) params.append("height", props.height.toString());
    if (props.quality) params.append("quality", props.quality.toString());
    if (props.format) params.append("format", props.format);

    const separator = props.src.includes("?") ? "&" : "?";
    return `${props.src}${separator}${params.toString()}`;
  }

  return props.src;
});

// Event handlers
const onLoad = () => {
  hasError.value = false;
};

const onError = () => {
  hasError.value = true;
  console.error("Failed to load image:", optimizedSrc.value);
};
</script>

<style scoped>
img {
  max-width: 100%;
  height: auto;
}
</style>
