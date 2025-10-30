<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <header class="bg-white shadow-sm border-b border-gray-200">
      <div class="max-w-7xl mx-auto mobile-px py-4">
        <div class="flex items-center justify-between">
          <NuxtLink
            to="/"
            class="text-xl sm:text-2xl font-bold text-teal-800 flex items-center space-x-2"
          >
            <div
              class="w-8 h-8 bg-primary-orange rounded-lg flex items-center justify-center"
            >
              <svg
                class="w-5 h-5 text-white"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z"
                />
              </svg>
            </div>
            Topbyt
          </NuxtLink>
          <NuxtLink
            to="/my-ads"
            class="text-gray-600 hover:text-gray-800 flex items-center"
          >
            <svg
              class="w-4 h-4 mr-1"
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
            <span class="hidden sm:inline">Späť na moje inzeráty</span>
            <span class="sm:hidden">Späť</span>
          </NuxtLink>
        </div>
      </div>
    </header>

    <!-- Main content -->
    <main class="max-w-4xl mx-auto mobile-px py-4 sm:py-8">
      <!-- Loading State -->
      <div
        v-if="isLoading"
        class="bg-white rounded-lg shadow-sm p-8 text-center"
      >
        <div
          class="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500 mx-auto mb-4"
        ></div>
        <p class="text-gray-600">Načítavam inzerát...</p>
      </div>

      <!-- Error State -->
      <div
        v-else-if="error"
        class="bg-red-50 border border-red-200 rounded-lg p-6 text-center"
      >
        <div class="text-red-500 mb-4">
          <svg
            class="w-12 h-12 mx-auto"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
            />
          </svg>
        </div>
        <h2 class="text-xl font-semibold text-gray-900 mb-2">
          Chyba pri načítavaní
        </h2>
        <p class="text-gray-600 mb-4">{{ error }}</p>
        <button
          @click="loadAd"
          class="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
        >
          Skúsiť znovu
        </button>
      </div>

      <!-- AdForm Component -->
      <AdForm
        v-if="initialData"
        :key="`edit-${adId}-${Date.now()}`"
        :initial-data="initialData"
        :is-editing="true"
        :ad-id="adId"
        @submit="handleSubmit"
        @cancel="handleCancel"
        @success="handleSuccess"
      />
    </main>
  </div>
</template>

<script setup lang="ts">
import type { CreateAdData, UpdateAdData } from "~/composables/useAds";

definePageMeta({
  layout: false,
  middleware: "auth",
  ssr: false,
});

const route = useRoute();
const router = useRouter();
const { updateAd } = useAds();

// Component state
const isLoading = ref(true);
const error = ref("");
const initialData = ref<Partial<CreateAdData> | null>(null);
const adId = route.params.id as string;

// Load ad data
const loadAd = async () => {
  try {
    isLoading.value = true;
    error.value = "";

    if (!adId) {
      error.value = "Neplatné ID inzerátu";
      return;
    }

    // Get current session first
    const supabase = useSupabaseClient();
    const {
      data: { session },
    } = await supabase.auth.getSession();

    if (!session?.user) {
      error.value = "Nie ste prihlásený. Prihláste sa prosím.";
      await navigateTo(
        "/auth/login?redirect=" + encodeURIComponent(route.fullPath)
      );
      return;
    }

    // Load the ad data directly from properties table
    const { data: rawData, error: fetchError } = await supabase
      .from("properties")
      .select("*")
      .eq("id", adId)
      .eq("user_id", session.user.id) // Only get if user owns it
      .single();

    if (fetchError) {
      console.error("Database error:", fetchError);
      if (fetchError.code === "PGRST116") {
        error.value =
          "Inzerát sa nenašiel alebo nemáte oprávnenie na jeho úpravu";
      } else {
        error.value = "Chyba pri načítavaní inzerátu: " + fetchError.message;
      }
      return;
    }

    // Handle case where data might be an array or null
    let propertyData = rawData;
    if (Array.isArray(rawData)) {
      propertyData = rawData[0];
    }

    if (!propertyData) {
      error.value =
        "Inzerát sa nenašiel alebo nemáte oprávnenie na jeho úpravu";
      return;
    }

    // Convert property data to CreateAdData format for AdForm
    const features = propertyData.features || [];

    const mappedData = {
      title: propertyData.title || "",
      description: propertyData.description || "",
      price: propertyData.price || 0,
      category: propertyData.property_type || "",
      transaction_type: propertyData.transaction_type || "sale",
      location: propertyData.city || "",

      // Location fields
      region: propertyData.region || "",
      city: propertyData.city || "",
      district: propertyData.district || "",
      address: propertyData.address || "",

      // Real estate fields
      area_total: propertyData.area_total || null,
      area_living: propertyData.area_living || null,
      rooms: propertyData.rooms || null,
      bedrooms: propertyData.bedrooms || null,
      floor: propertyData.floor || null,
      total_floors: propertyData.total_floors || null,
      construction_year: propertyData.building_year || null,
      building_type: propertyData.building_type || null, // Allow null instead of empty string

      // Features
      has_balcony: features.includes("balcony"),
      has_parking: features.includes("parking"),

      // Contact
      contact_phone: propertyData.contact_phone || "",

      // Images
      images: propertyData.images || [],
    };

    // Use nextTick to ensure proper reactivity
    await nextTick();
    initialData.value = mappedData;
  } catch (err: any) {
    console.error("Error loading ad:", err);
    error.value = err.message || "Nastala chyba pri načítavaní inzerátu";
  } finally {
    isLoading.value = false;
  }
};

// Handle form submission
const handleSubmit = async (formData: CreateAdData | UpdateAdData) => {
  try {
    // Check authentication status first
    const supabase = useSupabaseClient();
    const {
      data: { session },
    } = await supabase.auth.getSession();

    if (!session?.user) {
      throw new Error(
        "Nie ste prihlásený. Prihláste sa prosím a skúste znovu."
      );
    }

    // Validate and clean building_type
    const cleanedData = { ...formData };

    // Ensure building_type is valid or null
    const validBuildingTypes = [
      "panel",
      "brick",
      "monolith",
      "wood",
      "block",
      "other",
    ];
    if (
      cleanedData.building_type &&
      !validBuildingTypes.includes(cleanedData.building_type)
    ) {
      console.warn(
        "Invalid building_type:",
        cleanedData.building_type,
        "setting to null"
      );
      cleanedData.building_type = null;
    }

    // Remove empty string values that should be null
    if (cleanedData.building_type === "") {
      cleanedData.building_type = null;
    }

    console.log("Cleaned data for update:", cleanedData);

    // Update the advertisement
    await updateAd(adId, cleanedData as UpdateAdData);

    console.log("edit-ad: Ad updated successfully");

    // Redirect to my ads page
    await navigateTo("/my-ads");
  } catch (error: any) {
    console.error("Error updating advertisement:", error);

    // Provide more specific error messages
    let errorMessage = "Nastala chyba pri aktualizácii inzerátu";

    if (error.code === "23514") {
      errorMessage =
        "Neplatná hodnota pre typ budovy. Skúste vybrať inú možnosť.";
    } else if (error.code === "42501") {
      errorMessage = "Nemáte oprávnenie upraviť tento inzerát.";
    } else if (error.message?.includes("row-level security")) {
      errorMessage =
        "Problém s oprávneniami. Skúste sa odhlásiť a prihlásiť znovu.";
    } else if (error.message?.includes("authentication")) {
      errorMessage = "Nie ste prihlásený. Prihláste sa prosím.";
    } else if (error.message) {
      errorMessage = error.message;
    }

    throw new Error(errorMessage);
  }
};

// Handle cancel
const handleCancel = () => {
  navigateTo("/my-ads");
};

// Handle success
const handleSuccess = () => {
  // Advertisement updated successfully - redirect handled in handleSubmit
};

// Load ad on mount
onMounted(() => {
  loadAd();
});

useHead({
  title: "Upraviť inzerát - Topbyt",
});
</script>
