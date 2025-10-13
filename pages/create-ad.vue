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
            Tralo
          </NuxtLink>
          <NuxtLink
            to="/"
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
            <span class="hidden sm:inline">Späť na hlavnú</span>
            <span class="sm:hidden">Späť</span>
          </NuxtLink>
        </div>
      </div>
    </header>

    <!-- Main content -->
    <main class="max-w-4xl mx-auto mobile-px py-4 sm:py-8">
      <AdForm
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
  ssr: false, // Disable SSR to avoid hydration issues
});

// Composables
const { createAd } = useAds();

// Handle form submission
const handleSubmit = async (formData: CreateAdData | UpdateAdData) => {
  try {
    console.log("create-ad: handleSubmit received data:", formData);

    // Check authentication status first
    const supabase = useSupabaseClient();
    const {
      data: { session },
    } = await supabase.auth.getSession();

    if (!session?.user) {
      console.log("create-ad: User not authenticated");
      throw new Error(
        "Nie ste prihlásený. Prihláste sa prosím a skúste znovu."
      );
    }

    console.log("create-ad: User authenticated, creating ad...");

    // Create the advertisement using Supabase
    const newAd = await createAd(formData as CreateAdData);

    console.log("create-ad: Ad created successfully:", newAd);

    // Redirect to the new property or properties list
    await navigateTo(`/properties/${newAd.id}`);
  } catch (error: any) {
    console.error("Error creating advertisement:", error);

    // Provide more specific error messages
    let errorMessage = "Nastala chyba pri vytváraní inzerátu";

    if (error.code === "42501") {
      errorMessage =
        "Nemáte oprávnenie vytvoriť inzerát. Skúste sa odhlásiť a prihlásiť znovu.";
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
  navigateTo("/");
};

// Handle success
const handleSuccess = (ad: any) => {
  // Advertisement created successfully
};

useHead({
  title: "Pridať inzerát zdarma - Bezplatná inzercia na Slovensku | Tralo",
  meta: [
    {
      name: "description",
      content:
        "Pridajte inzerát zdarma na Tralo.sk. Bezplatná inzercia na Slovensku. Predaj a kúpa nehnuteľností online jednoducho a rýchlo.",
    },
    {
      name: "keywords",
      content:
        "pridať inzerát zdarma, bezplatná inzercia na Slovensku, predaj a kúpa nehnuteľností online, inzeráty zdarma Tralo.sk",
    },
  ],
});
</script>
