<template>
  <select
    v-model="selectedLocation"
    class="px-3 py-3 sm:px-4 sm:py-4 text-gray-900 border-0 rounded-xl focus:outline-none focus:ring-0 bg-gray-50 text-base"
    @change="handleLocationChange"
  >
    <option value="">{{ placeholder }}</option>

    <!-- Major Cities -->
    <optgroup label="Hlavné mestá">
      <option v-for="city in majorCities" :key="city.id" :value="city.name">
        {{ city.name }}
      </option>
    </optgroup>

    <!-- Bratislava Districts -->
    <optgroup label="Bratislava - okresy">
      <option
        v-for="district in bratislavaDistricts"
        :key="district.id"
        :value="district.name"
      >
        {{ district.name }}
      </option>
    </optgroup>

    <!-- Other Cities -->
    <optgroup label="Ostatné mestá">
      <option v-for="city in otherCities" :key="city.id" :value="city.name">
        {{ city.name }}
      </option>
    </optgroup>

    <!-- Regions -->
    <optgroup label="Kraje">
      <option v-for="region in regions" :key="region.id" :value="region.name">
        {{ region.name }}
      </option>
    </optgroup>
  </select>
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

// Component state - use computed to always sync with props
const selectedLocation = computed({
  get: () => {
    console.log(
      "🏙️ LocationSelector computed get - props.modelValue:",
      props.modelValue
    );
    return props.modelValue || "";
  },
  set: (value) => {
    console.log("🏙️ LocationSelector computed set - value:", value);
    emit("update:modelValue", value);
    emit("location-selected", value);
  },
});

// Major cities
const majorCities: LocationOption[] = [
  { id: "bratislava", name: "Bratislava", type: "city" },
  { id: "kosice", name: "Košice", type: "city" },
  { id: "presov", name: "Prešov", type: "city" },
  { id: "zilina", name: "Žilina", type: "city" },
  { id: "banska-bystrica", name: "Banská Bystrica", type: "city" },
  { id: "nitra", name: "Nitra", type: "city" },
  { id: "trnava", name: "Trnava", type: "city" },
  { id: "trencin", name: "Trenčín", type: "city" },
];

// Bratislava districts
const bratislavaDistricts: LocationOption[] = [
  { id: "bratislava-1", name: "Bratislava I - Staré Mesto", type: "district" },
  { id: "bratislava-2", name: "Bratislava II - Ružinov", type: "district" },
  { id: "bratislava-3", name: "Bratislava III - Nové Mesto", type: "district" },
  { id: "bratislava-4", name: "Bratislava IV - Karlova Ves", type: "district" },
  { id: "bratislava-5", name: "Bratislava V - Petržalka", type: "district" },
];

// Other popular cities
const otherCities: LocationOption[] = [
  { id: "poprad", name: "Poprad", type: "city" },
  { id: "martin", name: "Martin", type: "city" },
  { id: "piestany", name: "Piešťany", type: "city" },
  { id: "zvolen", name: "Zvolen", type: "city" },
  { id: "nove-zamky", name: "Nové Zámky", type: "city" },
  { id: "michalovce", name: "Michalovce", type: "city" },
  { id: "spisska-nova-ves", name: "Spišská Nová Ves", type: "city" },
  { id: "humenne", name: "Humenné", type: "city" },
  { id: "bardejov", name: "Bardejov", type: "city" },
  { id: "povazska-bystrica", name: "Považská Bystrica", type: "city" },
  { id: "liptovsky-mikulas", name: "Liptovský Mikuláš", type: "city" },
  { id: "ruzomberok", name: "Ružomberok", type: "city" },
  { id: "dolny-kubin", name: "Dolný Kubín", type: "city" },
  { id: "cadca", name: "Čadca", type: "city" },
  { id: "kysucke-nove-mesto", name: "Kysucké Nové Mesto", type: "city" },
];

// Regions
const regions: LocationOption[] = [
  { id: "bratislavsky-kraj", name: "Bratislavský kraj", type: "region" },
  { id: "trnavsky-kraj", name: "Trnavský kraj", type: "region" },
  { id: "trenciansky-kraj", name: "Trenčiansky kraj", type: "region" },
  { id: "nitriansky-kraj", name: "Nitriansky kraj", type: "region" },
  { id: "zilinský-kraj", name: "Žilinský kraj", type: "region" },
  { id: "banskobystricky-kraj", name: "Banskobystrický kraj", type: "region" },
  { id: "presovsky-kraj", name: "Prešovský kraj", type: "region" },
  { id: "kosicky-kraj", name: "Košický kraj", type: "region" },
];

// Handle location change
const handleLocationChange = () => {
  // selectedLocation is now computed, so the setter will handle emissions
  // No need to manually emit here as the computed setter does it
};

// Debug current state
onMounted(() => {
  console.log("🏙️ LocationSelector mounted with modelValue:", props.modelValue);
  console.log("🏙️ LocationSelector selectedLocation:", selectedLocation.value);
});

// Watch for prop changes for debugging
watch(
  () => props.modelValue,
  (newValue) => {
    console.log("🏙️ LocationSelector modelValue changed:", newValue);
  }
);
</script>
