<template>
  <div class="property-image-gallery">
    <!-- Main Image -->
    <div
      class="relative aspect-video bg-gray-100 rounded-lg overflow-hidden mb-4"
    >
      <img
        v-if="currentImage"
        :src="currentImage"
        :alt="title"
        class="w-full h-full object-cover"
        @error="handleImageError"
      />
      <div
        v-else
        class="w-full h-full flex items-center justify-center bg-gray-100"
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
            d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
      </div>

      <!-- Navigation Arrows -->
      <button
        v-if="images.length > 1"
        @click="previousImage"
        class="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70 transition-opacity"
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

      <button
        v-if="images.length > 1"
        @click="nextImage"
        class="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70 transition-opacity"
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

      <!-- Image Counter -->
      <div
        v-if="images.length > 1"
        class="absolute bottom-4 right-4 bg-black bg-opacity-60 text-white text-sm px-3 py-1 rounded-full"
      >
        {{ currentIndex + 1 }} / {{ images.length }}
      </div>
    </div>

    <!-- Thumbnail Strip -->
    <div v-if="images.length > 1" class="flex space-x-2 overflow-x-auto pb-2">
      <button
        v-for="(image, index) in images"
        :key="index"
        @click="setCurrentImage(index)"
        :class="[
          'flex-shrink-0 w-20 h-16 rounded-lg overflow-hidden border-2 transition-colors',
          currentIndex === index
            ? 'border-orange-500'
            : 'border-gray-200 hover:border-gray-300',
        ]"
      >
        <img
          :src="image"
          :alt="`${title} - obrázok ${index + 1}`"
          class="w-full h-full object-cover"
          @error="handleThumbnailError(index)"
        />
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  images: string[];
  title: string;
}

const props = withDefaults(defineProps<Props>(), {
  images: () => [],
  title: "Nehnuteľnosť",
});

// Component state
const currentIndex = ref(0);
const validImages = ref<string[]>([]);

// Computed
const currentImage = computed(() => {
  return validImages.value[currentIndex.value] || null;
});

// Methods
const setCurrentImage = (index: number) => {
  if (index >= 0 && index < validImages.value.length) {
    currentIndex.value = index;
  }
};

const nextImage = () => {
  const nextIndex = (currentIndex.value + 1) % validImages.value.length;
  setCurrentImage(nextIndex);
};

const previousImage = () => {
  const prevIndex =
    currentIndex.value === 0
      ? validImages.value.length - 1
      : currentIndex.value - 1;
  setCurrentImage(prevIndex);
};

const handleImageError = () => {
  // Remove current image from valid images if it fails to load
  if (validImages.value.length > 1) {
    validImages.value.splice(currentIndex.value, 1);
    if (currentIndex.value >= validImages.value.length) {
      currentIndex.value = 0;
    }
  }
};

const handleThumbnailError = (index: number) => {
  // Remove thumbnail from valid images if it fails to load
  validImages.value.splice(index, 1);
  if (currentIndex.value >= validImages.value.length) {
    currentIndex.value = Math.max(0, validImages.value.length - 1);
  }
};

// Keyboard navigation
const handleKeydown = (event: KeyboardEvent) => {
  if (validImages.value.length <= 1) return;

  switch (event.key) {
    case "ArrowLeft":
      event.preventDefault();
      previousImage();
      break;
    case "ArrowRight":
      event.preventDefault();
      nextImage();
      break;
  }
};

// Initialize valid images
const initializeImages = () => {
  validImages.value = [...props.images];
  currentIndex.value = 0;
};

// Watch for prop changes
watch(() => props.images, initializeImages, { immediate: true });

// Add keyboard listeners
onMounted(() => {
  window.addEventListener("keydown", handleKeydown);
});

onUnmounted(() => {
  window.removeEventListener("keydown", handleKeydown);
});
</script>
