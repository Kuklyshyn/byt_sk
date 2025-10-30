<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <AppHeader />

    <!-- Main Content -->
    <div class="max-w-4xl mx-auto px-4 py-8">
      <!-- Page Header -->
      <div class="mb-8">
        <h1 class="text-3xl font-bold text-gray-900 mb-2">
          Pridať novú nehnuteľnosť
        </h1>
        <p class="text-gray-600">
          Vyplňte formulár a pridajte svoju nehnuteľnosť na Topbyt.sk
        </p>
      </div>

      <!-- Property Form -->
      <PropertyForm
        @submit="handleSubmit"
        @cancel="handleCancel"
        @success="handleSuccess"
      />
    </div>

    <!-- Footer -->
    <AppFooter />
  </div>
</template>

<script setup lang="ts">
import type { CreatePropertyData } from "~/types";

// Page meta
definePageMeta({
  layout: false,
  middleware: "auth",
});

// Composables
const router = useRouter();
const { createProperty } = useRealEstate();

// Component state
const isSubmitting = ref(false);

// Handle form submission
const handleSubmit = async (propertyData: CreatePropertyData) => {
  if (isSubmitting.value) return;

  try {
    isSubmitting.value = true;

    const property = await createProperty(propertyData);

    // Redirect to the new property page
    await router.push(`/properties/${property.id}`);
  } catch (error: any) {
    console.error("Error creating property:", error);
    // Error handling is done in the PropertyForm component
  } finally {
    isSubmitting.value = false;
  }
};

// Handle form cancel
const handleCancel = () => {
  router.back();
};

// Handle success
const handleSuccess = (property: any) => {
  // This is called after successful creation
  console.log("Property created successfully:", property);
};

// SEO
const { setCreatePropertySEO } = useSEO();
onMounted(() => {
  setCreatePropertySEO();
});
</script>
