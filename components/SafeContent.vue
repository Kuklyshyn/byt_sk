<template>
  <div>
    <!-- Content Slot -->
    <slot v-if="!hasError" />

    <!-- Error Fallback -->
    <div v-else class="error-boundary">
      <div
        :class="[
          'rounded-lg p-6 text-center',
          errorType === 'critical'
            ? 'bg-red-50 border border-red-200'
            : 'bg-yellow-50 border border-yellow-200',
        ]"
      >
        <!-- Error Icon -->
        <div class="mb-4">
          <svg
            :class="[
              'w-12 h-12 mx-auto',
              errorType === 'critical' ? 'text-red-400' : 'text-yellow-400',
            ]"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              v-if="errorType === 'critical'"
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
            />
            <path
              v-else
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>

        <!-- Error Message -->
        <h3
          :class="[
            'text-lg font-semibold mb-2',
            errorType === 'critical' ? 'text-red-800' : 'text-yellow-800',
          ]"
        >
          {{ errorTitle }}
        </h3>

        <p
          :class="[
            'mb-4',
            errorType === 'critical' ? 'text-red-600' : 'text-yellow-600',
          ]"
        >
          {{ errorMessage }}
        </p>

        <!-- Action Buttons -->
        <div class="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            v-if="showRetry"
            @click="retry"
            :class="[
              'px-4 py-2 rounded-lg font-medium transition-colors',
              errorType === 'critical'
                ? 'bg-red-600 text-white hover:bg-red-700'
                : 'bg-yellow-600 text-white hover:bg-yellow-700',
            ]"
          >
            Skúsiť znovu
          </button>

          <button
            v-if="showFallback"
            @click="showFallbackContent"
            class="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
          >
            Zobraziť náhradný obsah
          </button>

          <NuxtLink
            v-if="showGoBack"
            :to="fallbackRoute"
            class="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
          >
            {{ fallbackRouteText }}
          </NuxtLink>
        </div>

        <!-- Error Details (Development Only) -->
        <details
          v-if="showErrorDetails && isDevelopment"
          class="mt-6 text-left"
        >
          <summary
            class="cursor-pointer text-sm font-medium text-gray-600 hover:text-gray-800"
          >
            Technické detaily (iba pre vývojárov)
          </summary>
          <div
            class="mt-2 p-3 bg-gray-100 rounded text-xs font-mono text-gray-700 overflow-auto max-h-40"
          >
            <div><strong>Chyba:</strong> {{ errorDetails.message }}</div>
            <div v-if="errorDetails.stack">
              <strong>Stack:</strong> {{ errorDetails.stack }}
            </div>
            <div v-if="errorDetails.context">
              <strong>Kontext:</strong>
              {{ JSON.stringify(errorDetails.context, null, 2) }}
            </div>
            <div><strong>Čas:</strong> {{ errorDetails.timestamp }}</div>
          </div>
        </details>
      </div>
    </div>

    <!-- Fallback Content Slot -->
    <div v-if="showingFallback">
      <slot name="fallback">
        <div
          class="bg-gray-50 border border-gray-200 rounded-lg p-6 text-center"
        >
          <p class="text-gray-600">Náhradný obsah nie je k dispozícii.</p>
        </div>
      </slot>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  errorType?: "warning" | "critical";
  errorTitle?: string;
  errorMessage?: string;
  showRetry?: boolean;
  showFallback?: boolean;
  showGoBack?: boolean;
  showErrorDetails?: boolean;
  fallbackRoute?: string;
  fallbackRouteText?: string;
  retryFunction?: () => void | Promise<void>;
}

const props = withDefaults(defineProps<Props>(), {
  errorType: "warning",
  errorTitle: "Vyskytla sa chyba",
  errorMessage: "Obsah sa nepodarilo načítať. Skúste to znovu.",
  showRetry: true,
  showFallback: false,
  showGoBack: true,
  showErrorDetails: false,
  fallbackRoute: "/blog",
  fallbackRouteText: "Späť na blog",
  retryFunction: undefined,
});

// State
const hasError = ref(false);
const showingFallback = ref(false);
const errorDetails = ref<{
  message: string;
  stack?: string;
  context?: any;
  timestamp: string;
}>({
  message: "",
  timestamp: new Date().toISOString(),
});

// Environment check
const isDevelopment = process.dev;

// Error handling
const handleError = (error: Error, context?: any) => {
  hasError.value = true;
  errorDetails.value = {
    message: error.message || "Unknown error",
    stack: error.stack,
    context,
    timestamp: new Date().toISOString(),
  };

  // Log error for debugging
  console.error("SafeContent Error:", error, context);
};

// Actions
const retry = async () => {
  try {
    hasError.value = false;
    showingFallback.value = false;

    if (props.retryFunction) {
      await props.retryFunction();
    } else {
      // Default retry: reload the page
      window.location.reload();
    }
  } catch (error) {
    handleError(error as Error, "retry");
  }
};

const showFallbackContent = () => {
  showingFallback.value = true;
  hasError.value = false;
};

// Expose error handler for parent components
const triggerError = (error: Error, context?: any) => {
  handleError(error, context);
};

// Global error handler
onErrorCaptured((error, instance, info) => {
  handleError(error, { instance, info });
  return false; // Prevent error from propagating
});

// Expose methods to parent
defineExpose({
  triggerError,
  retry,
  showFallbackContent,
  hasError: readonly(hasError),
});
</script>

<style scoped>
.error-boundary {
  /* Ensure error boundary doesn't break layout */
  min-height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Smooth transitions */
.error-boundary > div {
  animation: fadeIn 0.3s ease-in-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
