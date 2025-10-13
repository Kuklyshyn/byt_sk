<template>
  <div :class="containerClass" :style="{ aspectRatio: aspectRatio }">
    <!-- Blur placeholder -->
    <img
      v-if="!isLoaded"
      :src="blurPlaceholder"
      :alt="alt"
      :class="[
        imageClass,
        'absolute inset-0 w-full h-full object-cover filter blur-sm',
      ]"
      aria-hidden="true"
    />

    <!-- Main image -->
    <img
      ref="imageRef"
      :src="isInView ? optimizedSrc : undefined"
      :srcset="isInView ? responsiveSrcSet : undefined"
      :sizes="imageSizes"
      :alt="alt"
      :class="[
        imageClass,
        'transition-opacity duration-300',
        isLoaded ? 'opacity-100' : 'opacity-0',
      ]"
      :loading="eager ? 'eager' : 'lazy'"
      :decoding="async ? 'async' : 'sync'"
      @load="onLoad"
      @error="onError"
    />

    <!-- Loading indicator -->
    <div
      v-if="!isLoaded && isInView"
      class="absolute inset-0 flex items-center justify-center bg-gray-100"
    >
      <div
        class="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500"
      ></div>
    </div>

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
  resize?: "cover" | "contain" | "fill";
  eager?: boolean;
  async?: boolean;
  containerClass?: string;
  imageClass?: string;
  aspectRatio?: string;
  sizes?: { [key: string]: string };
}

const props = withDefaults(defineProps<Props>(), {
  width: 800,
  height: undefined,
  quality: 80,
  format: "webp",
  resize: "cover",
  eager: false,
  async: true,
  containerClass: "relative overflow-hidden",
  imageClass: "w-full h-full object-cover",
  aspectRatio: undefined,
  sizes: () => ({}),
});

const {
  getOptimizedImageUrl,
  getResponsiveSrcSet,
  getImageSizes,
  generateBlurPlaceholder,
  useLazyImage,
  measureImagePerformance,
} = useImageOptimization();

// Lazy loading setup
const { imageRef, isLoaded, isInView, onLoad: onImageLoad } = useLazyImage();
const hasError = ref(false);

// Optimized image URLs
const optimizedSrc = computed(() =>
  getOptimizedImageUrl(props.src, {
    width: props.width,
    height: props.height,
    quality: props.quality,
    format: props.format,
    resize: props.resize,
  })
);

const responsiveSrcSet = computed(() =>
  getResponsiveSrcSet(props.src, props.format)
);

const imageSizes = computed(() => getImageSizes(props.sizes));

const blurPlaceholder = computed(() =>
  generateBlurPlaceholder(props.width, props.height)
);

// Event handlers
const onLoad = () => {
  onImageLoad();
  measureImagePerformance(optimizedSrc.value);
};

const onError = () => {
  hasError.value = true;
  console.error("Failed to load optimized image:", optimizedSrc.value);
};

// Preload critical images
if (props.eager) {
  onMounted(() => {
    const { preloadImage } = useImageOptimization();
    preloadImage(optimizedSrc.value);
  });
}
</script>

<style scoped>
/* Ensure proper aspect ratio handling */
img {
  max-width: 100%;
  height: auto;
}

/* Smooth loading animation */
.transition-opacity {
  transition-property: opacity;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
}
</style>
