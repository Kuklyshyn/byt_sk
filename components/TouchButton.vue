<template>
  <component
    :is="tag"
    :to="to"
    :href="href"
    :type="type"
    :disabled="disabled"
    class="touch-button"
    :class="[
      baseClasses,
      sizeClasses,
      variantClasses,
      {
        'opacity-50 cursor-not-allowed': disabled,
        'active:scale-95': !disabled && !noScale,
      },
    ]"
    @click="handleClick"
  >
    <!-- Loading spinner -->
    <svg
      v-if="loading"
      class="animate-spin -ml-1 mr-2 h-4 w-4"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle
        class="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        stroke-width="4"
      ></circle>
      <path
        class="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      ></path>
    </svg>

    <!-- Icon (left) -->
    <component
      v-if="iconLeft && !loading"
      :is="iconLeft"
      class="w-5 h-5 mr-2 flex-shrink-0"
    />

    <!-- Content -->
    <span class="flex-1 text-center flex items-center">
      <slot />
    </span>

    <!-- Icon (right) -->
    <component
      v-if="iconRight"
      :is="iconRight"
      class="w-5 h-5 ml-2 flex-shrink-0"
    />
  </component>
</template>

<script setup lang="ts">
interface Props {
  // Component type
  tag?: "button" | "NuxtLink" | "a";
  to?: string;
  href?: string;
  type?: "button" | "submit" | "reset";

  // Appearance
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg" | "xl";

  // State
  disabled?: boolean;
  loading?: boolean;

  // Icons
  iconLeft?: any;
  iconRight?: any;

  // Behavior
  noScale?: boolean;
}

interface Emits {
  (e: "click", event: Event): void;
}

const props = withDefaults(defineProps<Props>(), {
  tag: "button",
  type: "button",
  variant: "primary",
  size: "md",
  disabled: false,
  loading: false,
  noScale: false,
});

const emit = defineEmits<Emits>();

// Base classes for touch-friendly interaction
const baseClasses = computed(() => [
  "inline-flex items-center justify-center",
  "font-medium rounded-lg",
  "transition-all duration-200",
  "touch-manipulation",
  "focus:outline-none focus:ring-2 focus:ring-offset-2",
  "select-none",
  // Minimum touch target size (44px)
  "min-h-[44px]",
]);

// Size variants
const sizeClasses = computed(() => {
  switch (props.size) {
    case "sm":
      return "px-3 py-2 text-sm min-h-[40px]";
    case "md":
      return "px-4 py-2 text-base min-h-[44px]";
    case "lg":
      return "px-6 py-3 text-lg min-h-[48px]";
    case "xl":
      return "px-8 py-4 text-xl min-h-[52px]";
    default:
      return "px-4 py-2 text-base min-h-[44px]";
  }
});

// Color variants
const variantClasses = computed(() => {
  switch (props.variant) {
    case "primary":
      return [
        "bg-orange-500 text-white",
        "hover:bg-orange-600 active:bg-orange-700",
        "focus:ring-orange-500",
        "shadow-sm hover:shadow-md",
      ];
    case "secondary":
      return [
        "bg-gray-100 text-gray-900",
        "hover:bg-gray-200 active:bg-gray-300",
        "focus:ring-gray-500",
        "shadow-sm hover:shadow-md",
      ];
    case "outline":
      return [
        "bg-transparent text-orange-500 border-2 border-orange-500",
        "hover:bg-orange-50 active:bg-orange-100",
        "focus:ring-orange-500",
      ];
    case "ghost":
      return [
        "bg-transparent text-gray-700",
        "hover:bg-gray-100 active:bg-gray-200",
        "focus:ring-gray-500",
      ];
    case "danger":
      return [
        "bg-red-500 text-white",
        "hover:bg-red-600 active:bg-red-700",
        "focus:ring-red-500",
        "shadow-sm hover:shadow-md",
      ];
    default:
      return [
        "bg-orange-500 text-white",
        "hover:bg-orange-600 active:bg-orange-700",
        "focus:ring-orange-500",
        "shadow-sm hover:shadow-md",
      ];
  }
});

// Handle click events
const handleClick = (event: Event) => {
  if (!props.disabled && !props.loading) {
    emit("click", event);
  }
};
</script>

<style scoped>
.touch-button {
  -webkit-tap-highlight-color: transparent;
  -webkit-touch-callout: none;
  -webkit-user-select: none;
  -khtml-user-select: none;
  -moz-user-select: none;
  -ms-user-select: none;
  user-select: none;
}

/* Ensure minimum touch target size on all devices */
@media (max-width: 768px) {
  .touch-button {
    min-height: 44px;
    min-width: 44px;
  }
}
</style>
