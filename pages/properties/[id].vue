<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <AppHeader />

    <!-- Enhanced Loading State -->
    <div v-if="isLoading" class="max-w-7xl mx-auto px-4 py-8">
      <div class="animate-pulse">
        <!-- Breadcrumb Skeleton -->
        <div class="flex items-center space-x-2 mb-6">
          <div class="h-4 bg-gray-200 rounded w-12"></div>
          <div class="h-4 bg-gray-200 rounded w-1"></div>
          <div class="h-4 bg-gray-200 rounded w-20"></div>
          <div class="h-4 bg-gray-200 rounded w-1"></div>
          <div class="h-4 bg-gray-200 rounded w-32"></div>
        </div>

        <!-- Property Header Skeleton -->
        <div class="mb-8">
          <div class="flex items-start justify-between mb-4">
            <div class="flex-1">
              <div class="h-8 bg-gray-200 rounded w-2/3 mb-2"></div>
              <div class="flex items-center mb-2">
                <div class="w-5 h-5 bg-gray-200 rounded mr-2"></div>
                <div class="h-4 bg-gray-200 rounded w-40"></div>
              </div>
              <div class="flex items-center space-x-4">
                <div class="h-4 bg-gray-200 rounded w-24"></div>
                <div class="h-4 bg-gray-200 rounded w-1"></div>
                <div class="h-4 bg-gray-200 rounded w-20"></div>
              </div>
            </div>
            <div class="text-right">
              <div class="h-8 bg-gray-200 rounded w-32 mb-2"></div>
              <div class="h-4 bg-gray-200 rounded w-20"></div>
            </div>
          </div>

          <!-- Badges Skeleton -->
          <div class="flex items-center space-x-3">
            <div class="h-8 bg-gray-200 rounded-full w-24"></div>
            <div class="h-8 bg-gray-200 rounded-full w-20"></div>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <!-- Main Content Skeleton -->
          <div class="lg:col-span-2">
            <!-- Image Gallery Skeleton -->
            <div class="h-96 bg-gray-200 rounded-lg mb-8"></div>

            <!-- Property Details Skeleton -->
            <div class="bg-white rounded-lg shadow-sm p-6 mb-8">
              <div class="h-6 bg-gray-200 rounded w-48 mb-4"></div>
              <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div class="text-center p-4 bg-gray-50 rounded-lg">
                  <div class="h-8 bg-gray-200 rounded w-16 mx-auto mb-2"></div>
                  <div class="h-4 bg-gray-200 rounded w-20 mx-auto"></div>
                </div>
                <div class="text-center p-4 bg-gray-50 rounded-lg">
                  <div class="h-8 bg-gray-200 rounded w-16 mx-auto mb-2"></div>
                  <div class="h-4 bg-gray-200 rounded w-20 mx-auto"></div>
                </div>
                <div class="text-center p-4 bg-gray-50 rounded-lg">
                  <div class="h-8 bg-gray-200 rounded w-16 mx-auto mb-2"></div>
                  <div class="h-4 bg-gray-200 rounded w-20 mx-auto"></div>
                </div>
                <div class="text-center p-4 bg-gray-50 rounded-lg">
                  <div class="h-8 bg-gray-200 rounded w-16 mx-auto mb-2"></div>
                  <div class="h-4 bg-gray-200 rounded w-20 mx-auto"></div>
                </div>
              </div>

              <!-- Additional Details Skeleton -->
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div class="flex justify-between py-2 border-b border-gray-100">
                  <div class="h-4 bg-gray-200 rounded w-24"></div>
                  <div class="h-4 bg-gray-200 rounded w-16"></div>
                </div>
                <div class="flex justify-between py-2 border-b border-gray-100">
                  <div class="h-4 bg-gray-200 rounded w-20"></div>
                  <div class="h-4 bg-gray-200 rounded w-24"></div>
                </div>
                <div class="flex justify-between py-2 border-b border-gray-100">
                  <div class="h-4 bg-gray-200 rounded w-16"></div>
                  <div class="h-4 bg-gray-200 rounded w-20"></div>
                </div>
                <div class="flex justify-between py-2 border-b border-gray-100">
                  <div class="h-4 bg-gray-200 rounded w-18"></div>
                  <div class="h-4 bg-gray-200 rounded w-28"></div>
                </div>
              </div>
            </div>

            <!-- Features Skeleton -->
            <div class="bg-white rounded-lg shadow-sm p-6 mb-8">
              <div class="h-6 bg-gray-200 rounded w-40 mb-4"></div>
              <div class="flex flex-wrap gap-2">
                <div class="h-8 bg-gray-200 rounded-full w-20"></div>
                <div class="h-8 bg-gray-200 rounded-full w-24"></div>
                <div class="h-8 bg-gray-200 rounded-full w-16"></div>
                <div class="h-8 bg-gray-200 rounded-full w-28"></div>
                <div class="h-8 bg-gray-200 rounded-full w-18"></div>
              </div>
            </div>

            <!-- Description Skeleton -->
            <div class="bg-white rounded-lg shadow-sm p-6 mb-8">
              <div class="h-6 bg-gray-200 rounded w-20 mb-4"></div>
              <div class="space-y-2">
                <div class="h-4 bg-gray-200 rounded w-full"></div>
                <div class="h-4 bg-gray-200 rounded w-5/6"></div>
                <div class="h-4 bg-gray-200 rounded w-4/5"></div>
                <div class="h-4 bg-gray-200 rounded w-3/4"></div>
              </div>
            </div>

            <!-- Similar Properties Skeleton -->
            <div class="bg-white rounded-lg shadow-sm p-6">
              <div class="h-6 bg-gray-200 rounded w-48 mb-4"></div>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div class="border rounded-lg p-4">
                  <div class="h-32 bg-gray-200 rounded mb-3"></div>
                  <div class="h-5 bg-gray-200 rounded w-3/4 mb-2"></div>
                  <div class="h-4 bg-gray-200 rounded w-1/2 mb-2"></div>
                  <div class="h-6 bg-gray-200 rounded w-20"></div>
                </div>
                <div class="border rounded-lg p-4">
                  <div class="h-32 bg-gray-200 rounded mb-3"></div>
                  <div class="h-5 bg-gray-200 rounded w-3/4 mb-2"></div>
                  <div class="h-4 bg-gray-200 rounded w-1/2 mb-2"></div>
                  <div class="h-6 bg-gray-200 rounded w-20"></div>
                </div>
              </div>
            </div>
          </div>

          <!-- Sidebar Skeleton -->
          <div class="lg:col-span-1">
            <!-- Contact Card Skeleton -->
            <div class="bg-white rounded-lg shadow-sm p-6 mb-6">
              <div class="h-6 bg-gray-200 rounded w-20 mb-4"></div>

              <!-- Seller Info Skeleton -->
              <div class="flex items-center mb-4">
                <div class="w-12 h-12 bg-gray-200 rounded-full mr-3"></div>
                <div>
                  <div class="h-4 bg-gray-200 rounded w-24 mb-1"></div>
                  <div class="h-3 bg-gray-200 rounded w-16"></div>
                </div>
              </div>

              <!-- Buttons Skeleton -->
              <div class="space-y-4">
                <div class="h-12 bg-gray-200 rounded-lg"></div>
                <div class="h-12 bg-gray-200 rounded-lg"></div>
                <div class="h-12 bg-gray-200 rounded-lg"></div>
              </div>
            </div>

            <!-- Stats Skeleton -->
            <div class="bg-white rounded-lg shadow-sm p-6">
              <div class="h-6 bg-gray-200 rounded w-20 mb-4"></div>
              <div class="space-y-3">
                <div class="flex justify-between">
                  <div class="h-4 bg-gray-200 rounded w-16"></div>
                  <div class="h-4 bg-gray-200 rounded w-20"></div>
                </div>
                <div class="flex justify-between">
                  <div class="h-4 bg-gray-200 rounded w-24"></div>
                  <div class="h-4 bg-gray-200 rounded w-20"></div>
                </div>
                <div class="flex justify-between">
                  <div class="h-4 bg-gray-200 rounded w-20"></div>
                  <div class="h-4 bg-gray-200 rounded w-16"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Error States -->
    <div v-else-if="propertyError" class="max-w-7xl mx-auto px-4 py-16">
      <div class="text-center">
        <!-- Error Icon -->
        <div class="text-gray-400 mb-6">
          <svg
            v-if="propertyError.type === 'not_found'"
            class="w-20 h-20 mx-auto"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
          <svg
            v-else-if="propertyError.type === 'network_error'"
            class="w-20 h-20 mx-auto"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <svg
            v-else-if="propertyError.type === 'permission_error'"
            class="w-20 h-20 mx-auto"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
            />
          </svg>
          <svg
            v-else
            class="w-20 h-20 mx-auto"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
        </div>

        <!-- Error Title -->
        <h1 class="text-3xl font-bold text-gray-900 mb-4">
          {{ getErrorTitle(propertyError.type) }}
        </h1>

        <!-- Error Message -->
        <p class="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
          {{ propertyError.message }}
        </p>

        <!-- Error Actions -->
        <div
          class="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <!-- Retry Button (for retryable errors) -->
          <button
            v-if="canRetry"
            @click="retryLoadProperty"
            :disabled="isRetrying"
            class="inline-flex items-center px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <svg
              v-if="isRetrying"
              class="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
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
            {{ isRetrying ? "Opakujem..." : "Skúsiť znova" }}
          </button>

          <!-- Primary Navigation -->
          <NuxtLink
            to="/properties"
            class="inline-flex items-center px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <svg
              class="w-5 h-5 mr-2"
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
            Všetky nehnuteľnosti
          </NuxtLink>

          <!-- Home Link -->
          <NuxtLink
            to="/"
            class="inline-flex items-center px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <svg
              class="w-5 h-5 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
              />
            </svg>
            Domov
          </NuxtLink>
        </div>

        <!-- Additional Help for Specific Errors -->
        <div v-if="propertyError.type === 'not_found'" class="mt-12">
          <h3 class="text-lg font-semibold text-gray-900 mb-4">
            Možno vás zaujímajú tieto nehnuteľnosti:
          </h3>
          <div
            v-if="suggestedProperties.length > 0"
            class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto"
          >
            <AdCard
              v-for="suggestedProperty in suggestedProperties"
              :key="suggestedProperty.id"
              :property="suggestedProperty"
              :compact="true"
            />
          </div>
          <div v-else class="text-gray-500">
            <p>Načítavam odporúčané nehnuteľnosti...</p>
          </div>
        </div>

        <!-- Contact Support -->
        <div
          v-if="
            propertyError.type === 'unknown_error' ||
            propertyError.type === 'database_error'
          "
          class="mt-12 p-6 bg-gray-100 rounded-lg max-w-2xl mx-auto"
        >
          <h3 class="text-lg font-semibold text-gray-900 mb-2">
            Potrebujete pomoc?
          </h3>
          <p class="text-gray-600 mb-4">
            Ak sa problém opakuje, kontaktujte našu podporu.
          </p>
          <NuxtLink
            to="/legal/kontakt"
            class="inline-flex items-center text-orange-600 hover:text-orange-700 font-medium"
          >
            Kontaktovať podporu
            <svg
              class="w-4 h-4 ml-1"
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
          </NuxtLink>
        </div>
      </div>
    </div>

    <!-- Property Details -->
    <div v-else-if="property" class="max-w-7xl mx-auto px-4 py-8">
      <!-- Breadcrumb -->
      <nav class="mb-6">
        <ol class="flex items-center space-x-2 text-sm text-gray-500">
          <li>
            <NuxtLink to="/" class="hover:text-orange-500">Domov</NuxtLink>
          </li>
          <li>/</li>
          <li>
            <NuxtLink to="/properties" class="hover:text-orange-500"
              >Nehnuteľnosti</NuxtLink
            >
          </li>
          <li>/</li>
          <li class="text-gray-900">{{ property?.title || "Načítavam..." }}</li>
        </ol>
      </nav>

      <!-- Property Header -->
      <div class="mb-8">
        <div class="flex items-start justify-between mb-4">
          <div>
            <h1 class="text-3xl font-bold text-gray-900 mb-2">
              {{ property?.title || "Načítavam..." }}
            </h1>
            <div class="flex items-center text-gray-600 mb-2">
              <svg
                class="w-5 h-5 mr-2"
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
              {{ getLocationDisplay(property) }}
            </div>
            <div class="flex items-center space-x-4 text-sm text-gray-500">
              <span>{{
                property?.created_at ? formatDate(property.created_at) : "N/A"
              }}</span>
              <span>•</span>
              <span>ID: {{ property?.id?.slice(-8) || "N/A" }}</span>
            </div>
          </div>
          <div class="text-right">
            <div class="text-3xl font-bold text-orange-600 mb-2">
              {{ property?.price ? formatPrice(property.price) : "N/A" }}
            </div>
            <div v-if="pricePerSqm" class="text-sm text-gray-500">
              {{ formatPrice(pricePerSqm) }}/m²
            </div>
          </div>
        </div>

        <!-- Property Type and Transaction Type Badges -->
        <div class="flex items-center space-x-3">
          <span
            class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800"
          >
            {{ getPropertyTypeIcon(property.property_type) }}
            {{ formatPropertyTypeName(property.property_type) }}
          </span>
          <span
            class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium"
            :class="getTransactionTypeClass(property.transaction_type)"
          >
            {{ formatTransactionTypeName(property.transaction_type) }}
          </span>
          <span
            v-if="property.status !== 'active'"
            class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium"
            :class="getStatusClass(property.status)"
          >
            {{ getStatusText(property.status) }}
          </span>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Main Content -->
        <div class="lg:col-span-2">
          <!-- Images Gallery -->
          <div class="mb-8">
            <div v-if="isLoadingImages" class="animate-pulse">
              <div class="h-96 bg-gray-200 rounded-lg mb-4"></div>
              <div class="grid grid-cols-4 gap-2">
                <div
                  v-for="i in 4"
                  :key="i"
                  class="h-20 bg-gray-200 rounded"
                ></div>
              </div>
            </div>
            <PropertyImageGallery
              v-else
              :images="property.images"
              :title="property.title"
              @loading="isLoadingImages = $event"
            />
          </div>

          <!-- Property Details -->
          <div class="bg-white rounded-lg shadow-sm p-6 mb-8">
            <h2 class="text-xl font-bold text-gray-900 mb-4">
              Detaily nehnuteľnosti
            </h2>
            <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div class="text-center p-4 bg-gray-50 rounded-lg">
                <div class="text-2xl font-bold text-orange-600">
                  {{ formatArea(property.area_total) }}
                </div>
                <div class="text-sm text-gray-600">Celková plocha</div>
              </div>
              <div
                v-if="property.area_living"
                class="text-center p-4 bg-gray-50 rounded-lg"
              >
                <div class="text-2xl font-bold text-orange-600">
                  {{ formatArea(property.area_living) }}
                </div>
                <div class="text-sm text-gray-600">Obytná plocha</div>
              </div>
              <div
                v-if="property.rooms"
                class="text-center p-4 bg-gray-50 rounded-lg"
              >
                <div class="text-2xl font-bold text-orange-600">
                  {{ property.rooms }}
                </div>
                <div class="text-sm text-gray-600">
                  {{ property.rooms === 1 ? "Izba" : "Izby" }}
                </div>
              </div>
              <div
                v-if="property.floor"
                class="text-center p-4 bg-gray-50 rounded-lg"
              >
                <div class="text-2xl font-bold text-orange-600">
                  {{ property.floor
                  }}{{
                    property.total_floors ? `/${property.total_floors}` : ""
                  }}
                </div>
                <div class="text-sm text-gray-600">Poschodie</div>
              </div>
            </div>

            <!-- Additional Details -->
            <div
              v-if="hasAdditionalDetails"
              class="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              <div
                v-if="property.building_year"
                class="flex justify-between py-2 border-b border-gray-100"
              >
                <span class="text-gray-600">Rok výstavby:</span>
                <span class="font-medium">{{ property.building_year }}</span>
              </div>
              <div
                v-if="property.building_type"
                class="flex justify-between py-2 border-b border-gray-100"
              >
                <span class="text-gray-600">Typ stavby:</span>
                <span class="font-medium">{{
                  formatBuildingTypeName(property.building_type)
                }}</span>
              </div>
              <div
                v-if="property.condition"
                class="flex justify-between py-2 border-b border-gray-100"
              >
                <span class="text-gray-600">Stav:</span>
                <span class="font-medium">{{
                  formatConditionName(property.condition)
                }}</span>
              </div>
              <div
                v-if="property.heating_type"
                class="flex justify-between py-2 border-b border-gray-100"
              >
                <span class="text-gray-600">Kúrenie:</span>
                <span class="font-medium">{{ property.heating_type }}</span>
              </div>
            </div>
          </div>

          <!-- Features -->
          <div
            v-if="property.features && property.features.length > 0"
            class="bg-white rounded-lg shadow-sm p-6 mb-8"
          >
            <h2 class="text-xl font-bold text-gray-900 mb-4">
              Vybavenie a vlastnosti
            </h2>
            <div class="flex flex-wrap gap-2">
              <span
                v-for="feature in property.features"
                :key="feature"
                class="inline-block bg-orange-100 text-orange-800 text-sm px-3 py-1 rounded-full"
              >
                {{ formatFeatureName(feature) }}
              </span>
            </div>
          </div>

          <!-- Description -->
          <div class="bg-white rounded-lg shadow-sm p-6 mb-8">
            <h2 class="text-xl font-bold text-gray-900 mb-4">Popis</h2>
            <div class="prose max-w-none text-gray-700 whitespace-pre-line">
              {{ property.description }}
            </div>
          </div>

          <!-- Similar Properties -->
          <div class="bg-white rounded-lg shadow-sm p-6">
            <h2 class="text-xl font-bold text-gray-900 mb-4">
              Podobné nehnuteľnosti
            </h2>

            <!-- Loading Similar Properties -->
            <div
              v-if="isLoadingSimilar"
              class="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              <div v-for="i in 4" :key="i" class="animate-pulse">
                <div class="border rounded-lg p-4">
                  <div class="h-32 bg-gray-200 rounded mb-3"></div>
                  <div class="h-5 bg-gray-200 rounded w-3/4 mb-2"></div>
                  <div class="h-4 bg-gray-200 rounded w-1/2 mb-2"></div>
                  <div class="h-6 bg-gray-200 rounded w-20"></div>
                </div>
              </div>
            </div>

            <!-- Similar Properties Content -->
            <div
              v-else-if="similarProperties.length > 0"
              class="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              <AdCard
                v-for="similarProperty in similarProperties"
                :key="similarProperty.id"
                :property="similarProperty"
                :compact="true"
              />
            </div>

            <!-- No Similar Properties -->
            <div v-else class="text-center py-8 text-gray-500">
              <svg
                class="w-12 h-12 mx-auto mb-4 text-gray-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                ></path>
              </svg>
              <p>Žiadne podobné nehnuteľnosti neboli nájdené.</p>
            </div>
          </div>
        </div>

        <!-- Sidebar -->
        <div class="lg:col-span-1">
          <!-- Contact Card -->
          <div class="bg-white rounded-lg shadow-sm p-6 mb-6 sticky top-8">
            <h3 class="text-lg font-bold text-gray-900 mb-4">Kontakt</h3>

            <!-- Seller Info -->
            <div v-if="property.user_profile" class="flex items-center mb-4">
              <div
                class="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center mr-3"
              >
                <span class="text-white font-medium text-lg">
                  {{
                    (property.user_profile.name || "U").charAt(0).toUpperCase()
                  }}
                </span>
              </div>
              <div>
                <div class="font-medium text-gray-900">
                  {{ property.user_profile.name || "Používateľ" }}
                </div>
                <div class="text-sm text-gray-500">Predajca</div>
              </div>
            </div>

            <!-- Contact Phone -->
            <div v-if="property.contact_phone" class="mb-4">
              <a
                :href="`tel:${property.contact_phone}`"
                class="flex items-center justify-center w-full px-4 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
              >
                <svg
                  class="w-5 h-5 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                {{ property.contact_phone }}
              </a>
            </div>

            <!-- Edit Button (only for property owner) -->
            <NuxtLink
              v-if="isOwner"
              :to="`/properties/edit/${property.id}`"
              class="flex items-center justify-center w-full px-4 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors mb-4"
            >
              <svg
                class="w-5 h-5 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                />
              </svg>
              Upraviť inzerát
            </NuxtLink>

            <!-- Message Button (only for non-owners) -->
            <button
              v-if="!isOwner"
              @click="openMessageModal"
              class="flex items-center justify-center w-full px-4 py-3 border border-orange-500 text-orange-500 rounded-lg hover:bg-orange-50 transition-colors mb-4"
            >
              <svg
                class="w-5 h-5 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-3.582 8-8 8a8.959 8.959 0 01-4.906-1.471L3 21l2.471-5.094A8.959 8.959 0 013 12c0-4.418 3.582-8 8-8s8 3.582 8 8z"
                />
              </svg>
              Poslať správu
            </button>

            <!-- Share Button -->
            <button
              @click="shareProperty"
              class="flex items-center justify-center w-full px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <svg
                class="w-5 h-5 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z"
                />
              </svg>
              Zdieľať
            </button>
          </div>

          <!-- Property Stats -->
          <div class="bg-white rounded-lg shadow-sm p-6">
            <h3 class="text-lg font-bold text-gray-900 mb-4">Štatistiky</h3>
            <div class="space-y-3">
              <div class="flex justify-between">
                <span class="text-gray-600">Pridané:</span>
                <span class="font-medium">{{
                  formatDate(property.created_at)
                }}</span>
              </div>
              <div class="flex justify-between">
                <span class="text-gray-600">Aktualizované:</span>
                <span class="font-medium">{{
                  formatDate(property.updated_at)
                }}</span>
              </div>
              <div v-if="daysUntilExpiry > 0" class="flex justify-between">
                <span class="text-gray-600">Platné ešte:</span>
                <span class="font-medium">{{ daysUntilExpiry }} dní</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Fallback for unexpected state -->
    <div v-else class="max-w-7xl mx-auto px-4 py-16 text-center">
      <div class="text-gray-500">
        <svg
          class="w-12 h-12 mx-auto mb-4 text-gray-300"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        <p class="text-lg">Niečo sa pokazilo pri načítavaní nehnuteľnosti.</p>
        <button
          @click="loadProperty"
          class="mt-4 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600"
        >
          Skúsiť znova
        </button>
      </div>
    </div>

    <!-- Message Modal -->
    <div
      v-if="showMessageModal"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      @click.self="closeMessageModal"
    >
      <div class="bg-white rounded-lg max-w-md w-full p-6">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-lg font-semibold text-gray-900">
            Poslať správu predajcovi
          </h3>
          <button
            @click="closeMessageModal"
            class="text-gray-400 hover:text-gray-600"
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

        <div class="mb-4">
          <label
            for="message"
            class="block text-sm font-medium text-gray-700 mb-2"
          >
            Vaša správa *
          </label>
          <textarea
            id="message"
            v-model="messageContent"
            rows="4"
            class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-orange-500 focus:border-orange-500"
            placeholder="Napíšte správu predajcovi..."
            :disabled="isSendingMessage"
          ></textarea>
        </div>

        <div
          v-if="messageError"
          class="mb-4 p-3 bg-red-50 border border-red-200 rounded-md"
        >
          <p class="text-sm text-red-600">{{ messageError }}</p>
        </div>

        <div class="flex justify-end space-x-3">
          <button
            @click="closeMessageModal"
            class="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50"
            :disabled="isSendingMessage"
          >
            Zrušiť
          </button>
          <button
            @click="sendMessage"
            class="px-4 py-2 bg-orange-500 text-white rounded-md hover:bg-orange-600 disabled:opacity-50"
            :disabled="isSendingMessage || !messageContent.trim()"
          >
            {{ isSendingMessage ? "Odosielam..." : "Odoslať správu" }}
          </button>
        </div>
      </div>
    </div>

    <!-- Footer -->
    <AppFooter />
  </div>
</template>

<script setup lang="ts">
import type { RealEstateProperty, PropertyError } from "~/types";

// Page meta
definePageMeta({
  layout: false,
  // Remove auth middleware - properties should be accessible to everyone
});

// Composables
const route = useRoute();
const {
  getProperty,
  getSimilarProperties,
  formatPrice,
  formatArea,
  formatDate,
  calculatePricePerSqm,
  getDaysUntilExpiry,
} = useRealEstate();
const {
  formatPropertyTypeName,
  formatTransactionTypeName,
  formatBuildingTypeName,
  formatConditionName,
  formatFeatureName,
} = usePropertyCategories();
const { handlePropertyError, shouldRetry } = usePropertyErrorHandling();
const { sendSimpleMessage } = useSimpleMessaging();

// Component state
const property = ref<RealEstateProperty | null>(null);
const similarProperties = ref<RealEstateProperty[]>([]);
const suggestedProperties = ref<RealEstateProperty[]>([]);
const isLoading = ref(true);
const isLoadingSimilar = ref(false);
const isLoadingImages = ref(false);
const propertyError = ref<PropertyError | null>(null);
const isRetrying = ref(false);
const retryCount = ref(0);
const maxRetries = 3;

// Message modal state
const showMessageModal = ref(false);
const messageContent = ref("");
const isSendingMessage = ref(false);
const messageError = ref("");

// Computed properties
const pricePerSqm = computed(() => {
  return property.value ? calculatePricePerSqm(property.value) : null;
});

const hasAdditionalDetails = computed(() => {
  if (!property.value) return false;
  return !!(
    property.value.building_year ||
    property.value.building_type ||
    property.value.condition ||
    property.value.heating_type
  );
});

const daysUntilExpiry = computed(() => {
  return property.value ? getDaysUntilExpiry(property.value) : 0;
});

const canRetry = computed(() => {
  return (
    propertyError.value &&
    shouldRetry(propertyError.value) &&
    retryCount.value < maxRetries
  );
});

// Check if current user is the owner of this property
const isOwner = computed(() => {
  const user = useSupabaseUser();
  return (
    user.value && property.value && user.value.id === property.value.user_id
  );
});

// Helper functions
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

const getLocationDisplay = (property: RealEstateProperty) => {
  const parts = [];
  if (property.district) parts.push(property.district);
  if (property.city) parts.push(property.city);
  if (property.region && !property.city) parts.push(property.region);

  return parts.length > 0
    ? parts.join(", ")
    : property.city || property.region || "Neznáme";
};

// Error handling helper functions
const getErrorTitle = (errorType: string) => {
  switch (errorType) {
    case "not_found":
      return "Nehnuteľnosť nenájdená";
    case "network_error":
      return "Problém s pripojením";
    case "database_error":
      return "Dočasný problém";
    case "permission_error":
      return "Prístup zamietnutý";
    case "timeout_error":
      return "Časový limit vypršal";
    case "rate_limit_error":
      return "Príliš veľa požiadaviek";
    default:
      return "Nastala chyba";
  }
};

// Actions

const shareProperty = async () => {
  if (navigator.share && property.value) {
    try {
      await navigator.share({
        title: property.value.title,
        text: `Pozrite si túto nehnuteľnosť: ${property.value.title}`,
        url: window.location.href,
      });
    } catch (error) {
      // Fallback to clipboard
      copyToClipboard();
    }
  } else {
    copyToClipboard();
  }
};

const copyToClipboard = () => {
  navigator.clipboard.writeText(window.location.href);
  // TODO: Show toast notification
  
};

// Load property data with comprehensive error handling
const loadProperty = async () => {
  const propertyId = route.params.id as string;

  if (!propertyId) {
    propertyError.value = handlePropertyError(
      new Error("Missing property ID"),
      "",
      "property_page_load"
    );
    isLoading.value = false;
    return;
  }

  try {
    isLoading.value = true;
    propertyError.value = null;

    // Load property data
    const propertyData = await getProperty(propertyId);

    if (!propertyData) {
      // Property not found - handle gracefully
      propertyError.value = handlePropertyError(
        { code: "PGRST116", message: "Property not found" },
        propertyId,
        "property_page_load"
      );

      // Load suggested properties for not found case
      await loadSuggestedProperties();
      return;
    }

    // getProperty returns a single record (older code assumed an array)
    property.value = Array.isArray(propertyData) ? propertyData[0] : propertyData;

    // Start loading images if they exist
    if (property.value?.images && property.value.images.length > 0) {
      isLoadingImages.value = true;
      // Simulate image loading time (in real app, this would be handled by the image component)
      setTimeout(() => {
        isLoadingImages.value = false;
      }, 1000);
    }

    // Load similar properties asynchronously (progressive loading)
    await loadSimilarPropertiesAsync(propertyId);
  } catch (error) {
    console.error("Error loading property:", error);
    propertyError.value = handlePropertyError(
      error,
      propertyId,
      "property_page_load"
    );

    // If it's a not found error, load suggested properties
    if (propertyError.value.type === "not_found") {
      await loadSuggestedProperties();
    }
  } finally {
    isLoading.value = false;
  }
};

// Load suggested properties for not found cases
const loadSuggestedProperties = async () => {
  try {
    // Get recent properties as suggestions using the composable
    const { getProperties } = useRealEstate();
    const recentProperties = await getProperties({}, 6);
    suggestedProperties.value = recentProperties;
  } catch (error) {
    console.warn("Failed to load suggested properties:", error);
    suggestedProperties.value = [];
  }
};

// Load similar properties asynchronously for progressive loading
const loadSimilarPropertiesAsync = async (propertyId: string) => {
  try {
    isLoadingSimilar.value = true;
    const similarData = await getSimilarProperties(propertyId, 4);
    similarProperties.value = similarData;
  } catch (similarError) {
    console.warn("Failed to load similar properties:", similarError);
    // Don't show error for similar properties failure
    similarProperties.value = [];
  } finally {
    isLoadingSimilar.value = false;
  }
};

// Retry loading property with exponential backoff
const retryLoadProperty = async () => {
  if (!canRetry.value) return;

  isRetrying.value = true;
  retryCount.value++;

  // Exponential backoff: 1s, 2s, 4s
  const delay = Math.pow(2, retryCount.value - 1) * 1000;
  await new Promise((resolve) => setTimeout(resolve, delay));

  try {
    await loadProperty();
  } finally {
    isRetrying.value = false;
  }
};

// Message functions
const openMessageModal = () => {
  const user = useSupabaseUser();
  if (!user.value) {
    // Redirect to login if not authenticated
    navigateTo(`/auth/login?redirect=${encodeURIComponent(route.fullPath)}`);
    return;
  }
  showMessageModal.value = true;
  messageContent.value = "";
  messageError.value = "";
};

const closeMessageModal = () => {
  showMessageModal.value = false;
  messageContent.value = "";
  messageError.value = "";
};

const sendMessage = async () => {
  if (!messageContent.value.trim()) {
    messageError.value = "Prosím napíšte správu";
    return;
  }

  if (!property.value) {
    messageError.value = "Chyba: nehnuteľnosť nenájdená";
    return;
  }

  try {
    isSendingMessage.value = true;
    messageError.value = "";

    // Send simple message
    await sendSimpleMessage({
      recipient_id: property.value.user_id,
      property_id: property.value.id,
      content: messageContent.value.trim(),
    });

    // Close modal and redirect to messages
    closeMessageModal();

    // Redirect to messages page
    // await navigateTo("/messages");
  } catch (error: any) {
    console.error("Error sending message:", error);
    messageError.value = error.message || "Nastala chyba pri odosielaní správy";
  } finally {
    isSendingMessage.value = false;
  }
};

// Load the listing on the server so crawlers (and users) get the full page in the first response.
// The payload is reused on the client, so the handler does not run twice.
const propertyKey = `property-${route.params.id}`;
const { data: initialData } = await useAsyncData(propertyKey, async () => {
  await loadProperty();
  return {
    property: property.value,
    error: propertyError.value,
    suggested: suggestedProperties.value,
    similar: similarProperties.value,
  };
});

property.value = initialData.value?.property ?? null;
propertyError.value = initialData.value?.error ?? null;
suggestedProperties.value = initialData.value?.suggested ?? [];
similarProperties.value = initialData.value?.similar ?? [];
isLoading.value = false;

if (property.value) {
  useSEO().setPropertyDetailSEO(property.value);
} else {
  // Missing listing: real 404 status for crawlers, the friendly "not found" UI is still shown
  if (import.meta.server) {
    setResponseStatus(useRequestEvent()!, 404);
  }
  useHead({
    title: "Nehnuteľnosť sa nenašla | Topbyt",
    meta: [{ name: "robots", content: "noindex" }],
  });
}
</script>
