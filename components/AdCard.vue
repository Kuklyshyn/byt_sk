<template>
  <NuxtLink
    :to="`/properties/${property.id}`"
    class="group bg-white rounded-2xl shadow-sm hover:shadow-lg active:shadow-md transition-all duration-300 overflow-hidden border border-gray-100 hover:border-orange-200 active:scale-[0.98] touch-manipulation block w-full max-w-full"
  >
    <!-- Image -->
    <div class="relative aspect-video bg-gray-100 overflow-hidden">
      <img
        v-if="property.images && property.images.length > 0"
        :src="property.images[0]"
        :alt="property.title"
        class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        loading="lazy"
      />
      <div
        v-else
        class="w-full h-full flex items-center justify-center bg-gray-100"
      >
        <svg
          class="w-12 h-12 text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z"
          />
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M8 5a2 2 0 012-2h4a2 2 0 012 2v2H8V5z"
          />
        </svg>
      </div>

      <!-- Property Type Badge -->
      <div
        class="absolute top-3 left-3 bg-blue-500 text-white text-xs font-semibold px-2 py-1 rounded-full"
      >
        {{ getPropertyTypeIcon(property.property_type) }}
        {{ formatPropertyTypeName(property.property_type) }}
      </div>

      <!-- Transaction Type Badge -->
      <div
        class="absolute top-3 right-3 text-xs font-semibold px-2 py-1 rounded-full"
        :class="getTransactionTypeClass(property.transaction_type)"
      >
        {{ formatTransactionTypeName(property.transaction_type) }}
      </div>

      <!-- Featured Badge -->
      <div
        v-if="featured"
        class="absolute top-12 left-3 bg-orange-500 text-white text-xs font-semibold px-2 py-1 rounded-full"
      >
        Odporúčané
      </div>

      <!-- Status Badge -->
      <div
        v-if="property.status !== 'active'"
        class="absolute bottom-3 left-3 text-xs font-semibold px-2 py-1 rounded-full"
        :class="getStatusClass(property.status)"
      >
        {{ getStatusText(property.status) }}
      </div>

      <!-- Image Count -->
      <div
        v-if="property.images && property.images.length > 1"
        class="absolute bottom-3 right-3 bg-black bg-opacity-60 text-white text-xs px-2 py-1 rounded-full flex items-center"
      >
        <svg
          class="w-3 h-3 mr-1"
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
        {{ property.images.length }}
      </div>
    </div>

    <!-- Content -->
    <div class="p-3 sm:p-4">
      <!-- Title -->
      <h3
        class="font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-orange-500 transition-colors text-sm sm:text-base"
      >
        {{ property.title }}
      </h3>

      <!-- Price and Price per sqm -->
      <div class="mb-2 sm:mb-3">
        <div class="text-xl sm:text-2xl font-bold text-orange-600">
          {{ formatPrice(property.price) }}
        </div>
        <div v-if="pricePerSqm" class="text-xs sm:text-sm text-gray-500">
          {{ formatPrice(pricePerSqm) }}/m²
        </div>
      </div>

      <!-- Property Details -->
      <div
        class="flex items-center gap-3 mb-2 text-xs sm:text-sm text-gray-600"
      >
        <!-- Area -->
        <div class="flex items-center">
          <svg
            class="w-3 h-3 sm:w-4 sm:h-4 mr-1"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"
            />
          </svg>
          <span>{{ formatArea(property.area_total) }}</span>
        </div>

        <!-- Rooms -->
        <div v-if="property.rooms" class="flex items-center">
          <svg
            class="w-3 h-3 sm:w-4 sm:h-4 mr-1"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z"
            />
          </svg>
          <span
            >{{ property.rooms }}
            {{ property.rooms === 1 ? "izba" : "izby" }}</span
          >
        </div>

        <!-- Floor -->
        <div v-if="property.floor" class="flex items-center">
          <svg
            class="w-3 h-3 sm:w-4 sm:h-4 mr-1"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
            />
          </svg>
          <span
            >{{ property.floor
            }}{{ property.total_floors ? `/${property.total_floors}` : "" }}.
            p.</span
          >
        </div>
      </div>

      <!-- Features (max 3) -->
      <div
        v-if="property.features && property.features.length > 0"
        class="flex flex-wrap gap-1 mb-2"
      >
        <span
          v-for="feature in property.features.slice(0, 3)"
          :key="feature"
          class="inline-block bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded"
        >
          {{ formatFeatureName(feature) }}
        </span>
        <span
          v-if="property.features.length > 3"
          class="inline-block bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded"
        >
          +{{ property.features.length - 3 }}
        </span>
      </div>

      <!-- Location and Date -->
      <div
        class="flex items-center justify-between text-xs sm:text-sm text-gray-500"
      >
        <div class="flex items-center min-w-0 flex-1 mr-2">
          <svg
            class="w-3 h-3 sm:w-4 sm:h-4 mr-1 flex-shrink-0"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
            />
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
          <span class="truncate">{{ getLocationDisplay(property) }}</span>
        </div>
        <span class="flex-shrink-0">{{ formatDate(property.created_at) }}</span>
      </div>

      <!-- Seller Info (if available) -->
      <div
        v-if="property.user_profile"
        class="flex items-center mt-2 sm:mt-3 pt-2 sm:pt-3 border-t border-gray-100"
      >
        <div
          class="w-5 h-5 sm:w-6 sm:h-6 bg-orange-500 rounded-full flex items-center justify-center mr-2"
        >
          <span class="text-white text-xs font-medium">
            {{ (property.user_profile.name || "U").charAt(0).toUpperCase() }}
          </span>
        </div>
        <span class="text-xs sm:text-sm text-gray-600 truncate">{{
          property.user_profile.name || "Používateľ"
        }}</span>
      </div>
    </div>
  </NuxtLink>
</template>

<script setup lang="ts">
import type { RealEstateProperty } from "~/types";

interface Props {
  property: RealEstateProperty;
  featured?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  featured: false,
});

// Composables
const { formatPrice, formatDate, formatArea, calculatePricePerSqm } =
  useRealEstate();
const { formatPropertyTypeName, formatTransactionTypeName, formatFeatureName } =
  usePropertyCategories();

// Computed properties
const pricePerSqm = computed(() => {
  return calculatePricePerSqm(props.property);
});

// Get property type icon
const getPropertyTypeIcon = (propertyType: string) => {
  const icons: Record<string, string> = {
    apartment: "🏠",
    house: "🏡",
    land: "🌾",
    commercial: "🏢",
    garage: "🚗",
  };
  return icons[propertyType] || "🏠";
};

// Get transaction type styling
const getTransactionTypeClass = (transactionType: string) => {
  switch (transactionType) {
    case "sale":
      return "bg-green-100 text-green-800";
    case "rent":
      return "bg-blue-100 text-blue-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

// Get status styling
const getStatusClass = (status: string) => {
  switch (status) {
    case "active":
      return "bg-green-100 text-green-800";
    case "sold":
      return "bg-blue-100 text-blue-800";
    case "rented":
      return "bg-purple-100 text-purple-800";
    case "expired":
      return "bg-yellow-100 text-yellow-800";
    case "deleted":
      return "bg-red-100 text-red-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

// Get status text
const getStatusText = (status: string) => {
  switch (status) {
    case "active":
      return "Aktívny";
    case "sold":
      return "Predaný";
    case "rented":
      return "Prenajatý";
    case "expired":
      return "Vypršal";
    case "deleted":
      return "Odstránený";
    default:
      return status;
  }
};

// Get location display
const getLocationDisplay = (property: RealEstateProperty) => {
  const parts = [];
  if (property.district) parts.push(property.district);
  if (property.city) parts.push(property.city);
  if (property.region && !property.city) parts.push(property.region);

  return parts.length > 0
    ? parts.join(", ")
    : property.city || property.region || "Neznáme";
};

// Legacy support - create ad object for backward compatibility
const ad = computed(() => ({
  ...props.property,
  category: props.property.property_type,
  location: getLocationDisplay(props.property),
  profiles: props.property.user_profile,
}));
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
