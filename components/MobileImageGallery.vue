<template>
  <div class="mobile-image-gallery">
    <!-- Main Image Display -->
    <div class="relative bg-black">
      <div class="aspect-video relative overflow-hidden">
        <img
          v-if="images && images.length > 0"
          :src="images[currentIndex]"
          :alt="`Image ${currentIndex + 1}`"
          class="w-full h-full object-contain"
          @touchstart="handleTouchStart"
          @touchmove="handleTouchMove"
          @touchend="handleTouchEnd"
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
      </div>

      <!-- Navigation Arrows (hidden on mobile, shown on larger screens) -->
      <button
        v-if="images && images.length > 1"
        @click="previousImage"
        class="hidden sm:flex absolute left-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-75 transition-all"
      >
        <svg
          class="w-6 h-6"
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
        v-if="images && images.length > 1"
        @click="nextImage"
        class="hidden sm:flex absolute right-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-75 transition-all"
      >
        <svg
          class="w-6 h-6"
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
        v-if="images && images.length > 1"
        class="absolute bottom-4 right-4 bg-black bg-opacity-60 text-white text-sm px-3 py-1 rounded-full"
      >
        {{ currentIndex + 1 }} / {{ images.length }}
      </div>

      <!-- Close Button (for fullscreen mode) -->
      <button
        v-if="fullscreen"
        @click="$emit('close')"
        class="absolute top-4 right-4 bg-black bg-opacity-60 text-white p-2 rounded-full hover:bg-opacity-75 transition-all"
      >
        <svg
          class="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>
    </div>

    <!-- Thumbnail Strip (hidden on mobile if more than 4 images) -->
    <div
      v-if="images && images.length > 1 && (!isMobile || images.length <= 4)"
      class="flex gap-2 p-4 overflow-x-auto scrollbar-hide"
    >
      <button
        v-for="(image, index) in images"
        :key="index"
        @click="currentIndex = index"
        class="flex-shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded-lg overflow-hidden border-2 transition-all"
        :class="[
          currentIndex === index
            ? 'border-orange-500'
            : 'border-gray-200 hover:border-gray-300',
        ]"
      >
        <img
          :src="image"
          :alt="`Thumbnail ${index + 1}`"
          class="w-full h-full object-cover"
        />
      </button>
    </div>

    <!-- Dot Indicators (for mobile when many images) -->
    <div
      v-if="images && images.length > 1 && isMobile && images.length > 4"
      class="flex justify-center gap-2 p-4"
    >
      <button
        v-for="(_, index) in images"
        :key="index"
        @click="currentIndex = index"
        class="w-2 h-2 rounded-full transition-all"
        :class="[currentIndex === index ? 'bg-orange-500' : 'bg-gray-300']"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  images: string[];
  initialIndex?: number;
  fullscreen?: boolean;
}

interface Emits {
  (e: "close"): void;
  (e: "imageChange", index: number): void;
}

const props = withDefaults(defineProps<Props>(), {
  initialIndex: 0,
  fullscreen: false,
});

const emit = defineEmits<Emits>();

// Reactive state
const currentIndex = ref(props.initialIndex);
const isMobile = ref(false);

// Touch handling for swipe gestures
const touchStartX = ref(0);
const touchEndX = ref(0);
const minSwipeDistance = 50;

const handleTouchStart = (e: TouchEvent) => {
  touchStartX.value = e.changedTouches[0].screenX;
};

const handleTouchMove = (e: TouchEvent) => {
  // Prevent default to avoid scrolling while swiping
  e.preventDefault();
};

const handleTouchEnd = (e: TouchEvent) => {
  touchEndX.value = e.changedTouches[0].screenX;
  handleSwipe();
};

const handleSwipe = () => {
  const swipeDistance = touchStartX.value - touchEndX.value;

  if (Math.abs(swipeDistance) > minSwipeDistance) {
    if (swipeDistance > 0) {
      // Swiped left - next image
      nextImage();
    } else {
      // Swiped right - previous image
      previousImage();
    }
  }
};

// Navigation methods
const nextImage = () => {
  if (props.images && props.images.length > 1) {
    currentIndex.value = (currentIndex.value + 1) % props.images.length;
    emit("imageChange", currentIndex.value);
  }
};

const previousImage = () => {
  if (props.images && props.images.length > 1) {
    currentIndex.value =
      currentIndex.value === 0
        ? props.images.length - 1
        : currentIndex.value - 1;
    emit("imageChange", currentIndex.value);
  }
};

// Keyboard navigation
const handleKeydown = (e: KeyboardEvent) => {
  if (e.key === "ArrowLeft") {
    previousImage();
  } else if (e.key === "ArrowRight") {
    nextImage();
  } else if (e.key === "Escape" && props.fullscreen) {
    emit("close");
  }
};

// Detect mobile device
const checkMobile = () => {
  if (process.client) {
    isMobile.value = window.innerWidth < 768;
  }
};

// Watch for prop changes
watch(
  () => props.initialIndex,
  (newIndex) => {
    currentIndex.value = newIndex;
  }
);

// Lifecycle
onMounted(() => {
  checkMobile();
  window.addEventListener("resize", checkMobile);
  window.addEventListener("keydown", handleKeydown);
});

onUnmounted(() => {
  if (process.client) {
    window.removeEventListener("resize", checkMobile);
    window.removeEventListener("keydown", handleKeydown);
  }
});
</script>

<style scoped>
.scrollbar-hide {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

.scrollbar-hide::-webkit-scrollbar {
  display: none;
}

.mobile-image-gallery {
  user-select: none;
  -webkit-user-select: none;
  -moz-user-select: none;
  -ms-user-select: none;
}
</style>
