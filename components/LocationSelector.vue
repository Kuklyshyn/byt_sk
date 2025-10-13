<template>
  <div class="space-y-4">
    <!-- Region Selection -->
    <div>
      <label class="block text-sm font-medium text-gray-700 mb-2">
        Kraj *
      </label>
      <select
        v-model="selectedRegionId"
        @change="onRegionChange"
        class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
        :class="{ 'border-red-500': error }"
      >
        <option value="">Vyberte kraj</option>
        <option v-for="region in regions" :key="region.id" :value="region.id">
          {{ region.name }}
        </option>
      </select>
    </div>

    <!-- City Selection (for selected region) -->
    <div v-if="selectedRegionId">
      <label class="block text-sm font-medium text-gray-700 mb-2">
        Mesto
      </label>
      <select
        v-model="selectedCityId"
        @change="onCityChange"
        class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
      >
        <option value="">Vyberte mesto (voliteľné)</option>
        <option v-for="city in combinedCities" :key="city.id" :value="city.id">
          {{ city.name }}
        </option>
      </select>

      <!-- Help text -->
      <p class="mt-1 text-xs text-gray-500">
        Ak vaše mesto nie je v zozname, môžete ho zadať manuálne nižšie
      </p>
    </div>

    <!-- Custom Location Input (only if region is selected) -->
    <div v-if="selectedRegionId">
      <label class="block text-sm font-medium text-gray-700 mb-2">
        Vlastná lokalita
      </label>
      <input
        v-model="customLocation"
        @input="onCustomLocationChange"
        type="text"
        class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
        placeholder="Zadajte presné miesto, napr. Bratislava - Staré Mesto"
      />
      <p class="mt-1 text-xs text-gray-500">
        Použite toto pole, ak vaše mesto nie je v zozname vyššie
      </p>
    </div>

    <!-- Selected location display -->
    <div
      v-if="finalLocation"
      class="p-4 bg-green-50 border border-green-200 rounded-lg"
    >
      <div class="flex items-center">
        <svg
          class="h-5 w-5 text-green-400 mr-2"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M5 13l4 4L19 7"
          />
        </svg>
        <div class="text-sm text-green-800">
          <span class="font-medium">Vybraná lokalita:</span>
          <span class="ml-1 font-semibold">{{ finalLocation }}</span>
        </div>
      </div>
    </div>

    <!-- Error message -->
    <p v-if="error" class="text-sm text-red-600">{{ error }}</p>
  </div>
</template>

<script setup lang="ts">
import type { Region } from "~/composables/useCategories";

interface Props {
  modelValue?: string;
  required?: boolean;
}

interface Emits {
  (e: "update:modelValue", value: string): void;
}

const props = withDefaults(defineProps<Props>(), {
  required: false,
});

const emit = defineEmits<Emits>();

// Composables
const { getMainSlovakRegions, getCitiesForRegion } = usePropertyCategories();

// Slovak cities data organized by regions
const slovakCities = {
  "bratislava-kraj": [
    "Bratislava",
    "Bratislava - Staré Mesto",
    "Bratislava - Ružinov",
    "Bratislava - Vrakuňa",
    "Bratislava - Podunajské Biskupice",
    "Bratislava - Nové Mesto",
    "Bratislava - Rača",
    "Bratislava - Vajnory",
    "Bratislava - Karlova Ves",
    "Bratislava - Dúbravka",
    "Bratislava - Lamač",
    "Bratislava - Devín",
    "Bratislava - Devínska Nová Ves",
    "Bratislava - Záhorská Bystrica",
    "Bratislava - Petržalka",
    "Bratislava - Jarovce",
    "Bratislava - Rusovce",
    "Bratislava - Čunovo",
    "Malacky",
    "Pezinok",
    "Senec",
    "Dunajská Streda",
    "Galanta",
    "Modra",
    "Stupava",
    "Svätý Jur",
    "Bernolákovo",
    "Ivanka pri Dunaji",
    "Záhorská Bystrica",
    "Rohožník",
    "Lozorno",
    "Gajary",
    "Suchohrad",
    "Veľké Leváre",
    "Moravský Svätý Ján",
    "Devínska Nová Ves",
    "Chorvátsky Grob",
    "Most pri Bratislave",
    "Šamorín",
    "Veľký Biel",
    "Slovenský Grob",
    "Rača",
    "Vajnory",
  ],
  "trnava-kraj": [
    "Trnava",
    "Piešťany",
    "Dunajská Streda",
    "Galanta",
    "Hlohovec",
    "Senica",
    "Skalica",
    "Gbely",
    "Šaštín-Stráže",
    "Vrbové",
    "Leopoldov",
    "Smolenice",
    "Boleráz",
    "Dolné Orešany",
    "Horné Orešany",
    "Jaslovské Bohunice",
    "Kúty",
    "Holíč",
    "Sobotište",
    "Borský Mikuláš",
    "Moravský Svätý Ján",
    "Sekule",
    "Čáry",
    "Šajdíkove Humence",
    "Veľké Úľany",
    "Jelka",
    "Sereď",
    "Voderady",
    "Šelpice",
    "Bučany",
    "Červeník",
    "Dolná Krupá",
    "Horná Krupá",
    "Cífer",
    "Častá",
    "Doľany",
    "Krakovany",
    "Veľký Grob",
    "Pusté Úľany",
  ],
  "trencin-kraj": [
    "Trenčín",
    "Prievidza",
    "Púchov",
    "Považská Bystrica",
    "Bánovce nad Bebravou",
    "Partizánske",
    "Novaky",
    "Bojnice",
    "Handlová",
    "Nemšová",
    "Ilava",
    "Dubnica nad Váhom",
    "Myjava",
    "Nové Mesto nad Váhom",
    "Stará Turá",
    "Trenčianske Teplice",
    "Beckov",
    "Nováky",
    "Zlaté Moravce",
    "Topoľčany",
    "Vrbové",
    "Horná Súča",
    "Dolná Súča",
    "Trenčianske Stankovce",
    "Skalka nad Váhom",
    "Nové Mesto nad Váhom",
    "Stará Turá",
    "Senica",
    "Sobrance",
    "Skalica",
    "Gbely",
    "Holíč",
    "Kúty",
    "Moravský Svätý Ján",
    "Sekule",
    "Borský Mikuláš",
    "Čáry",
    "Šajdíkove Humence",
    "Veľké Úľany",
    "Jelka",
    "Sereď",
    "Voderady",
  ],
  "nitra-kraj": [
    "Nitra",
    "Komárno",
    "Nové Zámky",
    "Levice",
    "Šaľa",
    "Topoľčany",
    "Zlaté Moravce",
    "Hurbanovo",
    "Štúrovo",
    "Želiezovce",
    "Kolárovo",
    "Vráble",
    "Tlmače",
    "Šurany",
    "Veľký Meder",
    "Dunajská Streda",
    "Galanta",
    "Sereď",
    "Šamorín",
    "Veľký Kýr",
    "Čilistov",
    "Šahy",
    "Hontianske Nemce",
    "Santovka",
    "Palárikovo",
    "Neded",
    "Čata",
    "Veľké Kosihy",
    "Komjatice",
    "Báč",
    "Patince",
    "Štúrovo",
    "Kamenica nad Hronom",
    "Tekovské Lužany",
    "Levice",
    "Šahy",
    "Želiezovce",
    "Nové Zámky",
    "Komárno",
    "Kolárovo",
    "Hurbanovo",
    "Štúrovo",
  ],
  "zilina-kraj": [
    "Žilina",
    "Martin",
    "Liptovský Mikuláš",
    "Ružomberok",
    "Dolný Kubín",
    "Čadca",
    "Kysucké Nové Mesto",
    "Turčianske Teplice",
    "Námestovo",
    "Tvrdošín",
    "Bytča",
    "Rajec",
    "Rajecké Teplice",
    "Vrútky",
    "Turčianske Teplice",
    "Kremnica",
    "Žiar nad Hronom",
    "Banská Štiavnica",
    "Nová Baňa",
    "Pukanec",
    "Štiavnické Bane",
    "Hodruša-Hámre",
    "Banská Belá",
    "Ilija",
    "Žarnovica",
    "Nová Baňa",
    "Žiar nad Hronom",
    "Banská Štiavnica",
    "Kremnica",
    "Bojnice",
    "Prievidza",
    "Handlová",
    "Nováky",
    "Partizánske",
    "Bánovce nad Bebravou",
    "Topoľčany",
    "Zlaté Moravce",
    "Vrbové",
    "Hlohovec",
    "Piešťany",
    "Vrbové",
  ],
  "banska-bystrica-kraj": [
    "Banská Bystrica",
    "Zvolen",
    "Lučenec",
    "Rimavská Sobota",
    "Veľký Krtíš",
    "Žiar nad Hronom",
    "Kremnica",
    "Banská Štiavnica",
    "Krupina",
    "Detva",
    "Fiľakovo",
    "Tornaľa",
    "Revúca",
    "Tisovec",
    "Brezno",
    "Banská Belá",
    "Nová Baňa",
    "Pukanec",
    "Štiavnické Bane",
    "Hodruša-Hámre",
    "Ilija",
    "Žarnovica",
    "Bojnice",
    "Prievidza",
    "Handlová",
    "Nováky",
    "Partizánske",
    "Bánovce nad Bebravou",
    "Topoľčany",
    "Zlaté Moravce",
    "Vrbové",
    "Hlohovec",
    "Piešťany",
    "Sliač",
    "Hriňová",
    "Čierny Balog",
    "Heľpa",
    "Slovenská Ľupča",
    "Banská Belá",
    "Vyhne",
    "Štiavnické Bane",
    "Hodruša-Hámre",
  ],
  "presov-kraj": [
    "Prešov",
    "Poprad",
    "Bardejov",
    "Humenné",
    "Vranov nad Topľou",
    "Snina",
    "Svidník",
    "Medzilaborce",
    "Stropkov",
    "Sabinov",
    "Kežmarok",
    "Vysoké Tatry",
    "Svit",
    "Levoča",
    "Spišská Belá",
    "Spišské Podhradie",
    "Spišská Sobota",
    "Veľká Lomnica",
    "Štrbské Pleso",
    "Tatranská Lomnica",
    "Starý Smokovec",
    "Nový Smokovec",
    "Tatranská Polianka",
    "Ždiar",
    "Javorina",
    "Lysá Poľana",
    "Podolínec",
    "Stará Ľubovňa",
    "Nová Ľubovňa",
    "Červený Kláštor",
    "Spišská Stará Ves",
    "Spišské Vlachy",
    "Spišská Kapitula",
    "Žehra",
    "Spišský Hrhov",
    "Spišské Tomášovce",
    "Spišská Teplica",
    "Spišské Hanušovce",
    "Spišský Štvrtok",
    "Spišská Belá",
    "Spišské Podhradie",
  ],
  "kosice-kraj": [
    "Košice",
    "Michalovce",
    "Spišská Nová Ves",
    "Rožňava",
    "Trebišov",
    "Gelnica",
    "Sobrance",
    "Moldava nad Bodvou",
    "Kráľovský Chlmec",
    "Veľké Kapušany",
    "Košice - Staré Mesto",
    "Košice - Sever",
    "Košice - Juh",
    "Košice - Západ",
    "Košice - Východ",
    "Košice - Nad jazerom",
    "Košice - Krásna",
    "Košice - Tahanovce",
    "Košice - Lorinčík",
    "Košice - Šaca",
    "Košice - Barca",
    "Košice - Vyšné Opátske",
    "Košice - Nižné Opátske",
    "Košice - Kavečany",
    "Košice - Pereš",
    "Košice - Poľov",
    "Košice - Myslava",
    "Košice - Džungľa",
    "Košice - Furča",
    "Košice - Železníky",
    "Košice - Ťahanovce",
    "Košice - Krásna nad Hornádom",
    "Košice - Šebastovce",
    "Košice - Košická Belá",
    "Košice - Košická Polianka",
    "Košice - Košické Oľšany",
    "Košice - Košická Nová Ves",
    "Košice - Košické Hamre",
    "Košice - Košická Krásna",
    "Košice - Košické Olšany",
  ],
};

// Component state
const regions = ref<Region[]>([]);
const cities = ref<Region[]>([]);
const selectedRegionId = ref("");
const selectedCityId = ref("");
const customLocation = ref("");
const error = ref("");

// Combined cities (from database + predefined)
const combinedCities = computed(() => {
  const dbCities = cities.value.map((city) => ({
    id: city.id,
    name: city.name,
    source: "database" as const,
  }));

  if (
    selectedRegionId.value &&
    slovakCities[selectedRegionId.value as keyof typeof slovakCities]
  ) {
    const predefinedCities = slovakCities[
      selectedRegionId.value as keyof typeof slovakCities
    ]
      .filter(
        (cityName) => !dbCities.some((dbCity) => dbCity.name === cityName)
      )
      .map((cityName) => ({
        id: `predefined_${cityName.toLowerCase().replace(/\s+/g, "_")}`,
        name: cityName,
        source: "predefined" as const,
      }));

    return [...dbCities, ...predefinedCities].sort((a, b) =>
      a.name.localeCompare(b.name, "sk")
    );
  }

  return dbCities;
});

// Computed final location
const finalLocation = computed(() => {
  if (customLocation.value.trim()) {
    return customLocation.value.trim();
  }

  if (selectedCityId.value) {
    // Check if it's from database or predefined
    const dbCity = cities.value.find((c) => c.id === selectedCityId.value);
    if (dbCity) {
      const region = regions.value.find((r) => r.id === selectedRegionId.value);
      return region ? `${dbCity.name}, ${region.name}` : dbCity.name;
    }

    // Check predefined cities
    const predefinedCity = combinedCities.value.find(
      (c) => c.id === selectedCityId.value
    );
    if (predefinedCity) {
      const region = regions.value.find((r) => r.id === selectedRegionId.value);
      return region
        ? `${predefinedCity.name}, ${region.name}`
        : predefinedCity.name;
    }
  }

  if (selectedRegionId.value) {
    const region = regions.value.find((r) => r.id === selectedRegionId.value);
    return region ? region.name : "";
  }

  return "";
});

// Handle region change
const onRegionChange = async () => {
  selectedCityId.value = "";
  customLocation.value = "";
  cities.value = [];
  error.value = "";

  if (selectedRegionId.value) {
    try {
      cities.value = await getCitiesForRegion(selectedRegionId.value);
    } catch (err) {
      console.error("Error loading cities:", err);
    }
  }

  updateModelValue();
};

// Handle city change
const onCityChange = () => {
  customLocation.value = "";
  error.value = "";
  updateModelValue();
};

// Handle custom location change
const onCustomLocationChange = () => {
  selectedCityId.value = "";
  error.value = "";
  updateModelValue();
};

// Update model value
const updateModelValue = () => {
  const location = finalLocation.value;

  if (props.required && !location) {
    error.value = "Lokalita je povinná";
  } else {
    error.value = "";
  }

  emit("update:modelValue", location);
};

// Load initial data
const loadRegions = async () => {
  try {
    regions.value = await getMainSlovakRegions();

    // If there's an initial value, try to parse and set it
    if (props.modelValue) {
      // For now, just set as custom location
      // TODO: Implement proper parsing of region/city from string
      customLocation.value = props.modelValue;
      updateModelValue();
    }
  } catch (error) {
    console.error("Error loading regions:", error);
  }
};

// Watch for external value changes
watch(
  () => props.modelValue,
  (newValue) => {
    if (newValue && !finalLocation.value) {
      customLocation.value = newValue;
    }
  }
);

// Watch final location changes
watch(finalLocation, () => {
  updateModelValue();
});

// Load regions on mount
onMounted(() => {
  loadRegions();
});
</script>
