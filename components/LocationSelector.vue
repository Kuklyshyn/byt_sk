<template>
  <div class="relative">
    <!-- Search Input -->
    <div class="relative">
      <input
        ref="searchInput"
        v-model="searchQuery"
        type="text"
        :placeholder="displayValue || placeholder"
        class="w-full px-3 py-3 sm:px-4 sm:py-4 text-gray-900 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-base bg-white pr-10"
        @input="handleSearch"
        @focus="handleFocus"
        @blur="handleBlur"
        @keydown.down.prevent="navigateDown"
        @keydown.up.prevent="navigateUp"
        @keydown.enter.prevent="selectHighlighted"
        @keydown.escape="closeDropdown"
      />

      <!-- Clear button and Dropdown Arrow -->
      <div class="absolute inset-y-0 right-0 flex items-center">
        <!-- Clear button (show only when there's a value) -->
        <button
          v-if="props.modelValue"
          @click="clearSelection"
          @mousedown.prevent
          class="p-1 mr-1 text-gray-400 hover:text-gray-600 transition-colors rounded"
          type="button"
        >
          <svg
            class="w-4 h-4"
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

        <!-- Dropdown Arrow -->
        <div class="pr-3 pointer-events-none">
          <svg
            class="w-5 h-5 text-gray-400 transition-transform duration-200"
            :class="{ 'rotate-180': isOpen }"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>
      </div>
    </div>

    <!-- Dropdown Menu -->
    <div
      v-if="isOpen"
      class="absolute z-50 w-full mt-1 bg-white border border-gray-300 rounded-xl shadow-lg max-h-60 overflow-y-auto"
    >
      <!-- Region cities view -->
      <div v-if="selectedRegion">
        <!-- Back button -->
        <div class="px-4 py-2 border-b border-gray-200">
          <button
            @click="goBackToRegions"
            @mousedown.prevent
            class="flex items-center text-sm text-gray-600 hover:text-gray-800 transition-colors"
          >
            <svg
              class="w-4 h-4 mr-2"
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
            Späť na regióny
          </button>
        </div>

        <!-- Selected region header -->
        <div
          class="px-4 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wide bg-gray-50"
        >
          {{ selectedRegion }} - mestá
        </div>

        <!-- Loading cities -->
        <div v-if="isLoadingCities" class="px-4 py-3">
          <div class="flex items-center text-sm text-gray-500">
            <svg
              class="animate-spin -ml-1 mr-2 h-4 w-4"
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
            Načítavam mestá...
          </div>
        </div>

        <!-- Region cities -->
        <div v-else-if="filteredRegionCities.length > 0">
          <button
            v-for="city in filteredRegionCities"
            :key="`region-city-${city.id}`"
            :class="[
              'w-full text-left px-4 py-3 text-sm hover:bg-gray-50 transition-colors',
              highlightedIndex === getLocationIndex(city)
                ? 'bg-orange-50 text-orange-600'
                : 'text-gray-900',
            ]"
            @click="selectLocation(city.name)"
            @mousedown.prevent
          >
            {{ city.name }}
          </button>
        </div>

        <!-- No cities found -->
        <div v-else class="px-4 py-3">
          <div class="text-sm text-gray-500">
            Žiadne mestá nenájdené pre {{ selectedRegion }}
          </div>
        </div>

        <!-- Custom location option for cities -->
        <div
          v-if="searchQuery.trim() && !isExactMatchInCities"
          class="border-t border-gray-200"
        >
          <button
            @click="selectCustomLocation"
            @mousedown.prevent
            class="w-full text-left px-4 py-3 text-sm text-orange-600 hover:bg-orange-50 transition-colors"
          >
            + Použiť "{{ searchQuery }}" ako vlastnú lokalitu
          </button>
        </div>
      </div>

      <!-- Regions view (default) -->
      <div v-else>
        <!-- Show cities from all regions if search query matches cities -->
        <div
          v-if="searchQuery.trim() && filteredCitiesFromAllRegions.length > 0"
        >
          <!-- Header for cities -->
          <div
            class="px-4 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wide bg-gray-50"
          >
            Nájdené mestá
          </div>

          <!-- Cities from all regions -->
          <button
            v-for="city in filteredCitiesFromAllRegions"
            :key="`all-cities-${city.id}`"
            :class="[
              'w-full text-left px-4 py-3 text-sm hover:bg-gray-50 transition-colors',
              highlightedIndex === getLocationIndex(city)
                ? 'bg-orange-50 text-orange-600'
                : 'text-gray-900',
            ]"
            @click="selectLocation(city.name)"
            @mousedown.prevent
          >
            {{ city.name }}
          </button>

          <!-- Separator if there are also matching regions -->
          <div
            v-if="filteredRegions.length > 0"
            class="border-t border-gray-200"
          ></div>
        </div>

        <!-- Show regions -->
        <div v-if="!searchQuery.trim() || filteredRegions.length > 0">
          <!-- Header -->
          <div
            class="px-4 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wide bg-gray-50"
          >
            <span
              v-if="
                searchQuery.trim() && filteredCitiesFromAllRegions.length > 0
              "
            >
              Alebo vyberte kraj
            </span>
            <span v-else> Vyberte kraj </span>
          </div>

          <!-- Regions -->
          <button
            v-for="region in filteredRegions"
            :key="`region-${region.id}`"
            :class="[
              'w-full text-left px-4 py-3 text-sm hover:bg-gray-50 transition-colors flex items-center justify-between',
              highlightedIndex === getLocationIndex(region)
                ? 'bg-orange-50 text-orange-600'
                : 'text-gray-900',
            ]"
            @click="selectRegion(region)"
            @mousedown.prevent
          >
            <span>{{ region.name }}</span>
            <svg
              class="w-4 h-4 text-gray-400"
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
        </div>

        <!-- No results -->
        <div
          v-if="
            searchQuery.trim() &&
            filteredRegions.length === 0 &&
            filteredCitiesFromAllRegions.length === 0
          "
          class="px-4 py-3"
        >
          <div class="text-sm text-gray-500 mb-2">
            Žiadne výsledky pre "{{ searchQuery }}"
          </div>
          <button
            @click="selectCustomLocation"
            @mousedown.prevent
            class="w-full text-left px-3 py-2 text-sm text-orange-600 hover:bg-orange-50 rounded-lg transition-colors"
          >
            + Použiť "{{ searchQuery }}" ako vlastnú lokalitu
          </button>
        </div>

        <!-- Custom location option when there are results but user might want custom -->
        <div
          v-if="
            searchQuery.trim() &&
            (filteredRegions.length > 0 ||
              filteredCitiesFromAllRegions.length > 0) &&
            !isExactMatch
          "
          class="border-t border-gray-200"
        >
          <button
            @click="selectCustomLocation"
            @mousedown.prevent
            class="w-full text-left px-4 py-3 text-sm text-orange-600 hover:bg-orange-50 transition-colors"
          >
            + Použiť "{{ searchQuery }}" ako vlastnú lokalitu
          </button>
        </div>
      </div>
    </div>

    <!-- Backdrop to close dropdown -->
    <div v-if="isOpen" class="fixed inset-0 z-40" @click="closeDropdown"></div>
  </div>
</template>

<script setup lang="ts">
interface LocationOption {
  id: string;
  name: string;
  type: "city" | "district" | "region";
}

interface Props {
  modelValue?: string;
  placeholder?: string;
}

interface Emits {
  (e: "update:modelValue", value: string): void;
  (e: "location-selected", location: string): void;
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: "",
  placeholder: "Všetky lokality",
});

const emit = defineEmits<Emits>();

// Note: Using static data instead of API calls for better reliability

// Component state
const searchInput = ref<HTMLInputElement>();
const searchQuery = ref("");
const isOpen = ref(false);
const highlightedIndex = ref(-1);
const selectedRegion = ref<string>("");
const regionCities = ref<LocationOption[]>([]);
const isLoadingCities = ref(false);
const isSelectingRegion = ref(false);

// Display value (what shows in the input when not focused)
const displayValue = computed(() => {
  return props.modelValue || "";
});

// Complete list of Slovak regions and their cities
const slovakRegionsWithCities = {
  "bratislavsky-kraj": {
    name: "Bratislavský kraj",
    cities: [
      "Bratislava",
      "Malacky",
      "Pezinok",
      "Senec",
      "Stupava",
      "Svätý Jur",
      "Modra",
      "Bernolákovo",
      "Chorvátsky Grob",
      "Ivanka pri Dunaji",
      "Záhorská Bystrica",
      "Devín",
      "Devínska Nová Ves",
      "Dúbravka",
      "Karlova Ves",
      "Lamač",
      "Nové Mesto",
      "Petržalka",
      "Podunajské Biskupice",
      "Ružinov",
      "Staré Mesto",
      "Vajnory",
      "Vrakuňa",
    ],
  },
  "trnavsky-kraj": {
    name: "Trnavský kraj",
    cities: [
      "Trnava",
      "Dunajská Streda",
      "Galanta",
      "Hlohovec",
      "Piešťany",
      "Senica",
      "Skalica",
      "Šaľa",
      "Gbely",
      "Holíč",
      "Leopoldov",
      "Smolenice",
      "Vrbové",
      "Boleráz",
      "Dolný Štál",
      "Horné Orešany",
      "Jaslovské Bohunice",
      "Kúty",
      "Moravský Svätý Ján",
      "Šamorín",
      "Veľký Meder",
    ],
  },
  "trenciansky-kraj": {
    name: "Trenčiansky kraj",
    cities: [
      "Trenčín",
      "Bánovce nad Bebravou",
      "Bojnice",
      "Dubnica nad Váhom",
      "Handlová",
      "Ilava",
      "Myjava",
      "Nemšová",
      "Nové Mesto nad Váhom",
      "Partizánske",
      "Považská Bystrica",
      "Prievidza",
      "Púchov",
      "Stará Turá",
      "Beckov",
      "Brezová pod Bradlom",
      "Čachtice",
      "Horná Streda",
      "Kostolná-Záriečie",
      "Lazy pod Makytou",
      "Nováky",
      "Omšenie",
      "Sobrance",
      "Trenčianske Teplice",
      "Uhrovec",
    ],
  },
  "nitriansky-kraj": {
    name: "Nitriansky kraj",
    cities: [
      "Nitra",
      "Komárno",
      "Levice",
      "Nové Zámky",
      "Šahy",
      "Štúrovo",
      "Topoľčany",
      "Zlaté Moravce",
      "Želiezovce",
      "Hurbanovo",
      "Kolárovo",
      "Šurany",
      "Vráble",
      "Bánovce nad Bebravou",
      "Bojná",
      "Branč",
      "Čab",
      "Dvory nad Žitavou",
      "Horná Kráľová",
      "Ivanka pri Nitre",
      "Jelšovce",
      "Kamenica nad Hronom",
      "Klasov",
      "Lužianky",
      "Mojmírovce",
      "Palárikovo",
      "Radošina",
      "Šaľa",
      "Tekovské Lužany",
      "Tlmače",
      "Veľké Ripňany",
      "Zbehy",
    ],
  },
  "zilinský-kraj": {
    name: "Žilinský kraj",
    cities: [
      "Žilina",
      "Bytča",
      "Čadca",
      "Dolný Kubín",
      "Kysucké Nové Mesto",
      "Liptovský Mikuláš",
      "Martin",
      "Námestovo",
      "Ružomberok",
      "Turčianske Teplice",
      "Tvrdošín",
      "Vysoké Tatry",
      "Krásno nad Kysucou",
      "Rajec",
      "Turzovka",
      "Vrútky",
      "Liptovský Hrádok",
      "Poprad",
      "Kežmarok",
      "Spišská Belá",
      "Štrbské Pleso",
      "Tatranská Lomnica",
      "Važec",
      "Liptovské Sliače",
      "Bešeňová",
      "Demänovská Dolina",
    ],
  },
  "banskobystricky-kraj": {
    name: "Banskobystrický kraj",
    cities: [
      "Banská Bystrica",
      "Banská Štiavnica",
      "Brezno",
      "Detva",
      "Fiľakovo",
      "Hriňová",
      "Krupina",
      "Lučenec",
      "Poltár",
      "Revúca",
      "Rimavská Sobota",
      "Senica",
      "Tornaľa",
      "Veľký Krtíš",
      "Zvolen",
      "Žarnovica",
      "Žiar nad Hronom",
      "Kremnica",
      "Nová Baňa",
      "Pukanec",
      "Šahy",
      "Hontianske Nemce",
      "Modrý Kameň",
      "Sliač",
      "Donovaly",
      "Heľpa",
      "Horná Lehota",
      "Čierny Balog",
    ],
  },
  "presovsky-kraj": {
    name: "Prešovský kraj",
    cities: [
      "Prešov",
      "Bardejov",
      "Humenné",
      "Kežmarok",
      "Levoča",
      "Medzilaborce",
      "Poprad",
      "Sabinov",
      "Snina",
      "Stará Ľubovňa",
      "Stropkov",
      "Svidník",
      "Vranov nad Topľou",
      "Vysoké Tatry",
      "Giraltovce",
      "Hanušovce nad Topľou",
      "Lipany",
      "Raslavice",
      "Spišská Belá",
      "Spišská Stará Ves",
      "Spišské Podhradie",
      "Veľký Šariš",
      "Vyšné Ružbachy",
      "Ždiar",
    ],
  },
  "kosicky-kraj": {
    name: "Košický kraj",
    cities: [
      "Košice",
      "Michalovce",
      "Rožňava",
      "Spišská Nová Ves",
      "Trebišov",
      "Gelnica",
      "Moldava nad Bodvou",
      "Sobrance",
      "Strážske",
      "Veľké Kapušany",
      "Krompachy",
      "Smolník",
      "Spišské Vlachy",
      "Margecany",
      "Dobšiná",
      "Revúca",
      "Tornaľa",
      "Čierna nad Tisou",
      "Kráľovský Chlmec",
      "Sečovce",
      "Haniska",
      "Bidovce",
      "Buzica",
      "Ďurďoš",
    ],
  },
};

// Convert to regions array
const regions: LocationOption[] = Object.entries(slovakRegionsWithCities).map(
  ([id, data]) => ({
    id,
    name: data.name,
    type: "region" as const,
  })
);

// All cities from all regions for search
const allCities = computed(() => {
  const cities: LocationOption[] = [];
  Object.entries(slovakRegionsWithCities).forEach(([regionId, regionData]) => {
    regionData.cities.forEach((cityName, index) => {
      cities.push({
        id: `${regionId}-city-${index}`,
        name: cityName,
        type: "city" as const,
      });
    });
  });
  return cities;
});

// All locations combined for filtering
const allLocations = computed(() => {
  if (selectedRegion.value) {
    return regionCities.value;
  }
  return regions;
});

// Filter locations based on search query
const filteredLocations = computed(() => {
  // If we're showing region cities, return those
  if (selectedRegion.value) {
    return filteredRegionCities.value;
  }

  // Combine cities from all regions and regions for navigation
  const locations = [
    ...filteredCitiesFromAllRegions.value,
    ...filteredRegions.value,
  ];
  return locations;
});

// Filtered cities from all regions based on search
const filteredCitiesFromAllRegions = computed(() => {
  if (!searchQuery.value.trim() || selectedRegion.value) return [];

  return allCities.value.filter((city) =>
    city.name.toLowerCase().includes(searchQuery.value.toLowerCase())
  );
});

// Filtered regions (only show when no region is selected)
const filteredRegions = computed(() => {
  if (selectedRegion.value) return [];
  return regions.filter(
    (region) =>
      !searchQuery.value.trim() ||
      region.name.toLowerCase().includes(searchQuery.value.toLowerCase())
  );
});

// Filtered cities for selected region
const filteredRegionCities = computed(() =>
  regionCities.value.filter(
    (city) =>
      !searchQuery.value.trim() ||
      city.name.toLowerCase().includes(searchQuery.value.toLowerCase())
  )
);

// Check if search query exactly matches any location
const isExactMatch = computed(() => {
  if (!searchQuery.value.trim()) return false;

  // Check in current context locations
  const contextMatch = allLocations.value.some(
    (location) =>
      location.name.toLowerCase() === searchQuery.value.toLowerCase()
  );

  // Also check in all cities if not in region view
  const cityMatch =
    !selectedRegion.value &&
    allCities.value.some(
      (city) => city.name.toLowerCase() === searchQuery.value.toLowerCase()
    );

  return contextMatch || cityMatch;
});

// Check if search query exactly matches any city in current region
const isExactMatchInCities = computed(() => {
  if (!searchQuery.value.trim()) return false;
  return regionCities.value.some(
    (city) => city.name.toLowerCase() === searchQuery.value.toLowerCase()
  );
});

// Get location index for keyboard navigation
const getLocationIndex = (location: LocationOption): number => {
  return filteredLocations.value.findIndex((l) => l.id === location.id);
};

// Handle search input
const handleSearch = () => {
  if (!isOpen.value) {
    isOpen.value = true;
  }
  highlightedIndex.value = -1;
};

// Handle input focus
const handleFocus = () => {
  isOpen.value = true;
  // Clear search query to show all options
  if (!searchQuery.value) {
    searchQuery.value = "";
  }
};

// Handle input blur (with delay to allow clicks)
const handleBlur = () => {
  setTimeout(() => {
    // Don't close if we're selecting a region or showing cities
    if (
      isSelectingRegion.value ||
      (selectedRegion.value && regionCities.value.length > 0)
    ) {
      return;
    }

    isOpen.value = false;
    // Reset search query to display value when not focused
    if (!props.modelValue) {
      searchQuery.value = "";
    } else {
      searchQuery.value = props.modelValue;
    }
  }, 150);
};

// Navigate down in dropdown
const navigateDown = () => {
  if (!isOpen.value) {
    isOpen.value = true;
    return;
  }

  if (highlightedIndex.value < filteredLocations.value.length - 1) {
    highlightedIndex.value++;
  }
};

// Navigate up in dropdown
const navigateUp = () => {
  if (highlightedIndex.value > 0) {
    highlightedIndex.value--;
  }
};

// Select highlighted item
const selectHighlighted = () => {
  if (
    highlightedIndex.value >= 0 &&
    highlightedIndex.value < filteredLocations.value.length
  ) {
    const location = filteredLocations.value[highlightedIndex.value];
    if (location) {
      selectLocation(location.name);
    }
  } else if (searchQuery.value.trim() && !isExactMatch.value) {
    selectCustomLocation();
  }
};

// Close dropdown
const closeDropdown = () => {
  isOpen.value = false;
  highlightedIndex.value = -1;
  selectedRegion.value = "";
  regionCities.value = [];
  isSelectingRegion.value = false;
};

// Load cities for a region
const loadRegionCities = async (regionId: string) => {
  isLoadingCities.value = true;

  // Simulate loading delay for better UX
  await new Promise((resolve) => setTimeout(resolve, 300));

  try {
    const regionData =
      slovakRegionsWithCities[regionId as keyof typeof slovakRegionsWithCities];
    if (regionData) {
      regionCities.value = regionData.cities.map((cityName, index) => ({
        id: `${regionId}-city-${index}`,
        name: cityName,
        type: "city" as const,
      }));
      console.log(
        `✅ Loaded ${regionCities.value.length} cities for ${regionData.name}`
      );
    } else {
      console.warn(`⚠️ No cities found for region: ${regionId}`);
      regionCities.value = [];
    }
  } catch (error) {
    console.error("Error loading cities for region:", error);
    regionCities.value = [];
  } finally {
    isLoadingCities.value = false;
  }
};

// Select a region (first step)
const selectRegion = async (region: LocationOption) => {
  isSelectingRegion.value = true;
  selectedRegion.value = region.name;
  searchQuery.value = ""; // Clear search to show all cities
  highlightedIndex.value = -1;

  // Load cities for this region
  await loadRegionCities(region.id);

  // Keep dropdown open and reset selection flag
  isSelectingRegion.value = false;
};

// Select a city (second step)
const selectLocation = (locationName: string) => {
  // Close dropdown and emit the selected city
  isOpen.value = false;
  highlightedIndex.value = -1;
  selectedRegion.value = "";
  regionCities.value = [];
  isSelectingRegion.value = false;
  searchQuery.value = locationName;
  emit("update:modelValue", locationName);
  emit("location-selected", locationName);
};

// Go back to regions view
const goBackToRegions = () => {
  selectedRegion.value = "";
  regionCities.value = [];
  searchQuery.value = "";
  highlightedIndex.value = -1;
  isSelectingRegion.value = false;
};

// Select custom location
const selectCustomLocation = () => {
  const customValue = searchQuery.value.trim();
  if (customValue) {
    isOpen.value = false;
    highlightedIndex.value = -1;
    selectedRegion.value = "";
    regionCities.value = [];
    isSelectingRegion.value = false;
    emit("update:modelValue", customValue);
    emit("location-selected", customValue);
  }
};

// Clear selection
const clearSelection = () => {
  searchQuery.value = "";
  selectedRegion.value = "";
  regionCities.value = [];
  isSelectingRegion.value = false;
  highlightedIndex.value = -1;
  emit("update:modelValue", "");
  emit("location-selected", "");
};

// Initialize component
onMounted(() => {
  console.log("🏙️ LocationSelector mounted with modelValue:", props.modelValue);

  // Set initial search query to current value
  if (props.modelValue) {
    searchQuery.value = props.modelValue;
  }
});

// Watch for prop changes
watch(
  () => props.modelValue,
  (newValue) => {
    console.log("🏙️ LocationSelector modelValue changed:", newValue);

    // Update search query when props change (but only if not currently focused)
    if (!isOpen.value) {
      searchQuery.value = newValue || "";
    }
  }
);
</script>
