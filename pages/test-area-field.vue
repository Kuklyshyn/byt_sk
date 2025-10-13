<template>
  <div class="container mx-auto p-4">
    <h1 class="text-2xl font-bold mb-4">Test Area Field</h1>

    <div class="max-w-md">
      <div class="mb-4">
        <label class="block text-sm font-medium text-gray-700">Category</label>
        <select
          v-model="category"
          class="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
        >
          <option value="">Select category</option>
          <option value="apartment">Apartment</option>
          <option value="apartment-2-room">Apartment 2-room</option>
          <option value="house">House</option>
          <option value="land">Land</option>
          <option value="commercial">Commercial</option>
          <option value="other">Other (non-real estate)</option>
        </select>
      </div>

      <div class="mb-4">
        <label class="block text-sm font-medium text-gray-700"
          >Area Total</label
        >
        <input
          v-model.number="area_total"
          type="number"
          min="1"
          class="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
        />
      </div>

      <button
        @click="testValidation"
        class="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Test Validation
      </button>
    </div>

    <div v-if="validationResult" class="mt-6 p-4 border rounded">
      <h3 class="font-bold mb-2">Validation Result</h3>
      <p><strong>Is Valid:</strong> {{ validationResult.isValid }}</p>
      <p><strong>Is Real Estate:</strong> {{ isRealEstate }}</p>

      <div v-if="Object.keys(validationResult.errors).length > 0" class="mt-2">
        <strong>Errors:</strong>
        <ul class="list-disc list-inside text-red-600">
          <li v-for="(error, field) in validationResult.errors" :key="field">
            {{ field }}: {{ error }}
          </li>
        </ul>
      </div>

      <div v-else class="text-green-600 mt-2">✅ No validation errors</div>
    </div>

    <div class="mt-6 p-4 bg-gray-100 rounded">
      <h3 class="font-bold mb-2">Test Data</h3>
      <pre>{{ JSON.stringify(testData, null, 2) }}</pre>
    </div>
  </div>
</template>

<script setup>
const { validateAdData } = useAds();

const category = ref("apartment-2-room");
const area_total = ref(65);
const validationResult = ref(null);

const realEstateCategories = [
  "apartment",
  "house",
  "land",
  "commercial",
  "garage",
];

const isRealEstate = computed(() => {
  return realEstateCategories.some((cat) => category.value.startsWith(cat));
});

const testData = computed(() => ({
  title: "Test Property",
  description: "This is a test property for validation testing.",
  price: 150000,
  category: category.value,
  location: "Bratislava",
  area_total: area_total.value,
}));

const testValidation = () => {
  console.log("Testing validation with:", testData.value);
  validationResult.value = validateAdData(testData.value);
  console.log("Validation result:", validationResult.value);
};

// Auto-test when data changes
watch(
  [category, area_total],
  () => {
    if (category.value) {
      testValidation();
    }
  },
  { immediate: true }
);
</script>
