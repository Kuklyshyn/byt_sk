<template>
  <div class="bg-white rounded-lg shadow-sm">
    <form @submit.prevent="handleSubmit" class="space-y-6 px-8 py-6">
      <!-- Form Header -->
      <div class="border-b border-gray-200 pb-6">
        <h2 class="text-2xl font-bold text-gray-900">
          {{ isEditing ? "Upraviť nehnuteľnosť" : "Pridať novú nehnuteľnosť" }}
        </h2>
        <p class="mt-2 text-sm text-gray-600">
          Vyplňte všetky povinné polia označené hviezdičkou (*)
        </p>
      </div>

      <!-- Property Type and Transaction Type -->
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
        <!-- Property Type -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">
            Typ nehnuteľnosti *
          </label>
          <select
            v-model="form.property_type"
            required
            @change="onPropertyTypeChange"
            class="w-full px-3 py-2 sm:px-4 sm:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-base"
            :class="{ 'border-red-500': errors.property_type }"
          >
            <option value="">Vyberte typ nehnuteľnosti</option>
            <option
              v-for="type in propertyTypes"
              :key="type.id"
              :value="type.id"
            >
              {{ type.icon }} {{ type.name }}
            </option>
          </select>
          <p v-if="errors.property_type" class="mt-1 text-sm text-red-600">
            {{ errors.property_type }}
          </p>
        </div>

        <!-- Transaction Type -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">
            Typ transakcie *
          </label>
          <select
            v-model="form.transaction_type"
            required
            class="w-full px-3 py-2 sm:px-4 sm:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-base"
            :class="{ 'border-red-500': errors.transaction_type }"
          >
            <option value="">Vyberte typ transakcie</option>
            <option
              v-for="type in transactionTypes"
              :key="type.id"
              :value="type.id"
            >
              {{ type.name }}
            </option>
          </select>
          <p v-if="errors.transaction_type" class="mt-1 text-sm text-red-600">
            {{ errors.transaction_type }}
          </p>
        </div>
      </div>

      <!-- Property Subtype (conditional) -->
      <div v-if="availableSubtypes.length > 0">
        <label class="block text-sm font-medium text-gray-700 mb-2">
          {{ getSubtypeLabel() }}
        </label>
        <select
          v-model="form.property_subtype"
          class="w-full px-3 py-2 sm:px-4 sm:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-base"
          :class="{ 'border-red-500': errors.property_subtype }"
        >
          <option value="">{{ getSubtypePlaceholder() }}</option>
          <option
            v-for="subtype in availableSubtypes"
            :key="subtype.id"
            :value="subtype.id"
          >
            {{ subtype.name }}
          </option>
        </select>
        <p v-if="errors.property_subtype" class="mt-1 text-sm text-red-600">
          {{ errors.property_subtype }}
        </p>
      </div>

      <!-- Title -->
      <div>
        <label for="title" class="block text-sm font-medium text-gray-700 mb-2">
          Názov inzerátu *
        </label>
        <input
          id="title"
          v-model="form.title"
          type="text"
          required
          maxlength="100"
          class="w-full px-3 py-2 sm:px-4 sm:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-base"
          :class="{ 'border-red-500': errors.title }"
          placeholder="Napr. 3-izbový byt v centre Bratislavy"
        />
        <div class="flex justify-between mt-1">
          <p v-if="errors.title" class="text-sm text-red-600">
            {{ errors.title }}
          </p>
          <p class="text-sm text-gray-500 ml-auto">
            {{ form.title.length }}/100
          </p>
        </div>
      </div>

      <!-- Location Section -->
      <div class="space-y-4">
        <h3 class="text-lg font-medium text-gray-900">Lokalita</h3>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <!-- Region -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Kraj *
            </label>
            <select
              v-model="form.region"
              required
              @change="onRegionChange"
              class="w-full px-3 py-2 sm:px-4 sm:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-base"
              :class="{ 'border-red-500': errors.region }"
            >
              <option value="">Vyberte kraj</option>
              <option
                v-for="region in regions"
                :key="region.id"
                :value="region.id"
              >
                {{ region.name }}
              </option>
            </select>
            <p v-if="errors.region" class="mt-1 text-sm text-red-600">
              {{ errors.region }}
            </p>
          </div>

          <!-- City -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Mesto *
            </label>
            <select
              v-model="form.city"
              required
              @change="onCityChange"
              :disabled="!form.region"
              class="w-full px-3 py-2 sm:px-4 sm:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-base disabled:bg-gray-100"
              :class="{ 'border-red-500': errors.city }"
            >
              <option value="">Vyberte mesto</option>
              <option v-for="city in cities" :key="city.id" :value="city.id">
                {{ city.name }}
              </option>
            </select>
            <p v-if="errors.city" class="mt-1 text-sm text-red-600">
              {{ errors.city }}
            </p>
          </div>

          <!-- District -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Okres/Časť
            </label>
            <select
              v-model="form.district"
              :disabled="!form.city"
              class="w-full px-3 py-2 sm:px-4 sm:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-base disabled:bg-gray-100"
            >
              <option value="">Vyberte okres/časť</option>
              <option
                v-for="district in districts"
                :key="district.id"
                :value="district.id"
              >
                {{ district.name }}
              </option>
            </select>
          </div>
        </div>

        <!-- Address -->
        <div>
          <label
            for="address"
            class="block text-sm font-medium text-gray-700 mb-2"
          >
            Adresa (nepovinné)
          </label>
          <input
            id="address"
            v-model="form.address"
            type="text"
            maxlength="200"
            class="w-full px-3 py-2 sm:px-4 sm:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-base"
            placeholder="Napr. Hlavná ulica 123"
          />
        </div>
      </div>

      <!-- Price -->
      <div>
        <label for="price" class="block text-sm font-medium text-gray-700 mb-2">
          Cena (€) *
        </label>
        <div class="relative">
          <input
            id="price"
            v-model.number="form.price"
            type="number"
            min="0"
            step="1"
            required
            class="w-full px-3 py-2 sm:px-4 sm:py-3 pr-8 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-base"
            :class="{ 'border-red-500': errors.price }"
            placeholder="0"
          />
          <span class="absolute right-3 top-3 text-gray-500">€</span>
        </div>
        <p v-if="errors.price" class="mt-1 text-sm text-red-600">
          {{ errors.price }}
        </p>
      </div>

      <!-- Property Details -->
      <div class="space-y-4">
        <h3 class="text-lg font-medium text-gray-900">Detaily nehnuteľnosti</h3>

        <!-- New Building vs Secondary Housing -->
        <div
          v-if="
            form.property_type === 'apartment' || form.property_type === 'house'
          "
        >
          <label class="block text-sm font-medium text-gray-700 mb-3">
            Typ nehnuteľnosti
          </label>
          <div class="flex space-x-4">
            <label class="flex items-center">
              <input
                v-model="form.is_new_building"
                type="radio"
                :value="true"
                class="text-orange-500 focus:ring-orange-500"
              />
              <span class="ml-2 text-sm text-gray-700">Novostavba</span>
            </label>
            <label class="flex items-center">
              <input
                v-model="form.is_new_building"
                type="radio"
                :value="false"
                class="text-orange-500 focus:ring-orange-500"
              />
              <span class="ml-2 text-sm text-gray-700">Sekundárne bývanie</span>
            </label>
          </div>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <!-- Total Area -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Celková plocha (m²) *
            </label>
            <input
              v-model.number="form.area_total"
              type="number"
              min="1"
              step="0.1"
              required
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-base"
              :class="{ 'border-red-500': errors.area_total }"
              placeholder="0"
            />
            <p v-if="errors.area_total" class="mt-1 text-sm text-red-600">
              {{ errors.area_total }}
            </p>
          </div>

          <!-- Living Area -->
          <div v-if="form.property_type !== 'land'">
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Obytná plocha (m²)
            </label>
            <input
              v-model.number="form.area_living"
              type="number"
              min="1"
              step="0.1"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-base"
              placeholder="0"
            />
          </div>

          <!-- Rooms -->
          <div v-if="form.property_type !== 'land'">
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Počet izieb
            </label>
            <select
              v-model.number="form.rooms"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-base"
            >
              <option :value="null">Nevyplnené</option>
              <option v-for="i in 10" :key="i" :value="i">{{ i }}</option>
            </select>
          </div>

          <!-- Bedrooms -->
          <div v-if="form.property_type !== 'land'">
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Spálne
            </label>
            <select
              v-model.number="form.bedrooms"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-base"
            >
              <option :value="null">Nevyplnené</option>
              <option v-for="i in 8" :key="i" :value="i">{{ i }}</option>
            </select>
          </div>
        </div>

        <!-- Floor and Building Info -->
        <div
          v-if="
            form.property_type === 'apartment' ||
            form.property_type === 'commercial'
          "
          class="grid grid-cols-2 sm:grid-cols-4 gap-4"
        >
          <!-- Floor -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Poschodie
            </label>
            <input
              v-model.number="form.floor"
              type="number"
              min="0"
              max="100"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-base"
              placeholder="0"
            />
          </div>

          <!-- Total Floors -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Celkom poschodí
            </label>
            <input
              v-model.number="form.total_floors"
              type="number"
              min="1"
              max="100"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-base"
              placeholder="1"
            />
          </div>

          <!-- Construction Year -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              {{ form.is_new_building ? "Rok odovzdania" : "Rok výstavby" }}
            </label>
            <input
              v-model.number="form.construction_year"
              type="number"
              :min="1800"
              :max="new Date().getFullYear() + 10"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-base"
              :placeholder="new Date().getFullYear().toString()"
            />
          </div>

          <!-- Building Type -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Typ stavby
            </label>
            <select
              v-model="form.building_type"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-base"
            >
              <option value="">Nevyplnené</option>
              <option
                v-for="type in buildingTypes"
                :key="type.id"
                :value="type.id"
              >
                {{ type.name }}
              </option>
            </select>
          </div>
        </div>

        <!-- Enhanced Property Condition -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">
            Stav nehnuteľnosti
          </label>
          <select
            v-model="form.property_condition"
            class="w-full px-3 py-2 sm:px-4 sm:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-base"
          >
            <option value="">Nevyplnené</option>
            <option
              v-for="condition in enhancedConditionTypes"
              :key="condition.id"
              :value="condition.id"
            >
              {{ condition.name }}
            </option>
          </select>
        </div>

        <!-- Energy Efficiency -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">
            Energetická efektívnosť
          </label>
          <select
            v-model="form.energy_efficiency"
            class="w-full px-3 py-2 sm:px-4 sm:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-base"
          >
            <option value="">Nevyplnené</option>
            <option
              v-for="efficiency in energyEfficiencyTypes"
              :key="efficiency.id"
              :value="efficiency.id"
            >
              {{ efficiency.name }}
            </option>
          </select>
        </div>

        <!-- Balcony/Loggia -->
        <div
          v-if="
            form.property_type === 'apartment' || form.property_type === 'house'
          "
        >
          <div class="flex items-center space-x-3 mb-3">
            <input
              v-model="form.has_balcony"
              type="checkbox"
              id="has_balcony"
              class="rounded border-gray-300 text-orange-500 focus:ring-orange-500"
            />
            <label for="has_balcony" class="text-sm font-medium text-gray-700">
              Balkón/Lodžia
            </label>
          </div>

          <div v-if="form.has_balcony" class="ml-6">
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Typ balkónu
            </label>
            <select
              v-model="form.balcony_type"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-base"
            >
              <option value="">Vyberte typ</option>
              <option
                v-for="type in balconyTypes"
                :key="type.id"
                :value="type.id"
              >
                {{ type.name }}
              </option>
            </select>
          </div>
        </div>

        <!-- Parking -->
        <div>
          <div class="flex items-center space-x-3 mb-3">
            <input
              v-model="form.has_parking"
              type="checkbox"
              id="has_parking"
              class="rounded border-gray-300 text-orange-500 focus:ring-orange-500"
            />
            <label for="has_parking" class="text-sm font-medium text-gray-700">
              Parkovanie
            </label>
          </div>

          <div v-if="form.has_parking" class="ml-6">
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Typ parkovania
            </label>
            <select
              v-model="form.parking_type"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-base"
            >
              <option value="">Vyberte typ</option>
              <option
                v-for="type in parkingTypes"
                :key="type.id"
                :value="type.id"
              >
                {{ type.name }}
              </option>
            </select>
          </div>
        </div>
      </div>

      <!-- Features -->
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-3">
          Vybavenie a vlastnosti
        </label>
        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          <label
            v-for="feature in features"
            :key="feature.id"
            class="flex items-center space-x-2 cursor-pointer"
          >
            <input
              v-model="form.features"
              type="checkbox"
              :value="feature.id"
              class="rounded border-gray-300 text-orange-500 focus:ring-orange-500"
            />
            <span class="text-sm text-gray-700">{{ feature.name }}</span>
          </label>
        </div>
      </div>

      <!-- Description -->
      <div>
        <label
          for="description"
          class="block text-sm font-medium text-gray-700 mb-2"
        >
          Popis *
        </label>
        <textarea
          id="description"
          v-model="form.description"
          :rows="isMobile ? 4 : 6"
          required
          maxlength="5000"
          class="w-full px-3 py-2 sm:px-4 sm:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none text-base"
          :class="{ 'border-red-500': errors.description }"
          placeholder="Opíšte vašu nehnuteľnosť podrobne. Uveďte stav, vybavenie, výhody lokality a ďalšie dôležité informácie..."
        ></textarea>
        <div class="flex justify-between mt-1">
          <p v-if="errors.description" class="text-sm text-red-600">
            {{ errors.description }}
          </p>
          <p class="text-sm text-gray-500 ml-auto">
            {{ form.description.length }}/5000
          </p>
        </div>
      </div>

      <!-- Contact Phone -->
      <div>
        <label
          for="contact_phone"
          class="block text-sm font-medium text-gray-700 mb-2"
        >
          Kontaktné telefónne číslo
        </label>
        <input
          id="contact_phone"
          v-model="form.contact_phone"
          type="tel"
          class="w-full px-3 py-2 sm:px-4 sm:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-base"
          placeholder="+421 xxx xxx xxx"
        />
        <p class="mt-1 text-xs text-gray-500">
          Ak nevyplníte, použije sa telefón z vašeho profilu
        </p>
      </div>

      <!-- Image Upload Section -->
      <div>
        <ImageUpload
          v-model="form.images"
          :max-images="20"
          :max-size-m-b="10"
        />
      </div>

      <!-- Error Message -->
      <div
        v-if="submitError"
        class="p-4 bg-red-50 border border-red-200 rounded-lg"
      >
        <div class="flex">
          <svg
            class="h-5 w-5 text-red-400 mr-2"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fill-rule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
              clip-rule="evenodd"
            />
          </svg>
          <p class="text-sm text-red-600">{{ submitError }}</p>
        </div>
      </div>

      <!-- Success Message -->
      <div
        v-if="submitSuccess"
        class="p-4 bg-green-50 border border-green-200 rounded-lg"
      >
        <div class="flex">
          <svg
            class="h-5 w-5 text-green-400 mr-2"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fill-rule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
              clip-rule="evenodd"
            />
          </svg>
          <p class="text-sm text-green-600">{{ submitSuccess }}</p>
        </div>
      </div>

      <!-- Form Actions -->
      <div
        class="flex flex-col sm:flex-row sm:justify-between gap-4 pt-6 border-t border-gray-200"
      >
        <button
          type="button"
          @click="$emit('cancel')"
          class="order-2 sm:order-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium transition-colors"
        >
          Zrušiť
        </button>

        <button
          type="submit"
          :disabled="isSubmitting"
          class="order-1 sm:order-2 px-8 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span v-if="isSubmitting" class="flex items-center justify-center">
            <svg
              class="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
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
            {{ isEditing ? "Ukladám..." : "Pridávam..." }}
          </span>
          <span v-else>
            {{ isEditing ? "Uložiť zmeny" : "Pridať nehnuteľnosť" }}
          </span>
        </button>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import type {
  CreatePropertyData,
  UpdatePropertyData,
  SlovakRegion,
} from "~/types";

interface Props {
  initialData?: Partial<CreatePropertyData>;
  isEditing?: boolean;
  propertyId?: string;
}

interface Emits {
  (e: "submit", data: CreatePropertyData | UpdatePropertyData): void;
  (e: "cancel"): void;
  (e: "success", property: any): void;
}

const props = withDefaults(defineProps<Props>(), {
  isEditing: false,
});

const emit = defineEmits<Emits>();

// Composables
const { validatePropertyData } = useRealEstate();
const {
  getMainSlovakRegions,
  getCitiesForRegion,
  getDistrictsForCity,
  getPropertyTypes,
  getTransactionTypes,
  getBuildingTypes,
  getConditionTypes,
  getFeaturesList,
} = usePropertyCategories();

// Form state
const form = reactive({
  title: props.initialData?.title || "",
  property_type: props.initialData?.property_type || "",
  transaction_type: props.initialData?.transaction_type || "",
  region: props.initialData?.region || "",
  city: props.initialData?.city || "",
  district: props.initialData?.district || "",
  address: props.initialData?.address || "",
  price: props.initialData?.price || 0,
  area_total: props.initialData?.area_total || 0,
  area_living: props.initialData?.area_living || null,
  rooms: props.initialData?.rooms || null,
  bedrooms: props.initialData?.bedrooms || null,
  bathrooms: props.initialData?.bathrooms || null,
  floor: props.initialData?.floor || null,
  total_floors: props.initialData?.total_floors || null,
  building_year: props.initialData?.building_year || null,
  building_type: props.initialData?.building_type || "",
  condition: props.initialData?.condition || "",
  heating_type: props.initialData?.heating_type || "",

  // Enhanced attributes
  property_subtype: props.initialData?.property_subtype || "",
  is_new_building: props.initialData?.is_new_building ?? null,
  construction_year: props.initialData?.construction_year || null,
  energy_efficiency: props.initialData?.energy_efficiency || "",
  has_balcony: props.initialData?.has_balcony || false,
  balcony_type: props.initialData?.balcony_type || "",
  has_parking: props.initialData?.has_parking || false,
  parking_type: props.initialData?.parking_type || "",
  property_condition: props.initialData?.property_condition || "",

  features: props.initialData?.features || [],
  description: props.initialData?.description || "",
  contact_phone: props.initialData?.contact_phone || "",
  images: props.initialData?.images || [],
});

// Component state
const isSubmitting = ref(false);
const submitError = ref("");
const submitSuccess = ref("");
const errors = ref<Record<string, string>>({});

// Data for selects
const regions = ref<SlovakRegion[]>([]);
const cities = ref<SlovakRegion[]>([]);
const districts = ref<SlovakRegion[]>([]);
const propertyTypes = ref([]);
const transactionTypes = ref([]);
const buildingTypes = ref([]);
const conditionTypes = ref([]);
const features = ref([]);

// Enhanced attributes data
const availableSubtypes = ref([]);
const enhancedConditionTypes = ref([]);
const energyEfficiencyTypes = ref([]);
const balconyTypes = ref([]);
const parkingTypes = ref([]);

// Mobile detection
const isMobile = ref(false);

// Check if device is mobile
const checkMobile = () => {
  if (process.client) {
    isMobile.value = window.innerWidth < 768;
  }
};

// Load data
const loadData = async () => {
  try {
    [
      regions.value,
      propertyTypes.value,
      transactionTypes.value,
      buildingTypes.value,
      conditionTypes.value,
      features.value,
    ] = await Promise.all([
      getMainSlovakRegions(),
      getPropertyTypes(),
      getTransactionTypes(),
      getBuildingTypes(),
      getConditionTypes(),
      getFeaturesList(),
    ]);

    // Load enhanced attributes data
    enhancedConditionTypes.value = [
      { id: "excellent", name: "Výborný" },
      { id: "very_good", name: "Veľmi dobrý" },
      { id: "good", name: "Dobrý" },
      { id: "satisfactory", name: "Uspokojivý" },
      { id: "needs_renovation", name: "Potrebuje rekonštrukciu" },
      { id: "under_construction", name: "Vo výstavbe" },
      { id: "project", name: "Projekt" },
      { id: "demolished", name: "Na demolíciu" },
    ];

    energyEfficiencyTypes.value = [
      { id: "A++", name: "A++ (Najvyššia)" },
      { id: "A+", name: "A+ (Veľmi vysoká)" },
      { id: "A", name: "A (Vysoká)" },
      { id: "B", name: "B (Dobrá)" },
      { id: "C", name: "C (Priemerná)" },
      { id: "D", name: "D (Nižšia)" },
      { id: "E", name: "E (Nízka)" },
      { id: "F", name: "F (Veľmi nízka)" },
      { id: "G", name: "G (Najnižšia)" },
    ];

    balconyTypes.value = [
      { id: "balcony", name: "Balkón" },
      { id: "loggia", name: "Lodžia" },
      { id: "terrace", name: "Terasa" },
      { id: "french_balcony", name: "Francúzsky balkón" },
      { id: "winter_garden", name: "Zimná záhrada" },
    ];

    parkingTypes.value = [
      { id: "garage", name: "Garáž" },
      { id: "underground", name: "Podzemné parkovisko" },
      { id: "surface", name: "Povrchové parkovisko" },
      { id: "street", name: "Pouličné parkovanie" },
      { id: "covered", name: "Kryté parkovisko" },
    ];

    // Load cities if region is pre-selected
    if (form.region) {
      cities.value = await getCitiesForRegion(form.region);
    }

    // Load districts if city is pre-selected
    if (form.city) {
      districts.value = await getDistrictsForCity(form.city);
    }

    // Load subtypes if property type is pre-selected
    if (form.property_type) {
      await onPropertyTypeChange();
    }
  } catch (error) {
    console.error("Error loading form data:", error);
  }
};

// Handle region change
const onRegionChange = async () => {
  form.city = "";
  form.district = "";
  cities.value = [];
  districts.value = [];

  if (form.region) {
    try {
      cities.value = await getCitiesForRegion(form.region);
    } catch (error) {
      console.error("Error loading cities:", error);
    }
  }
};

// Handle city change
const onCityChange = async () => {
  form.district = "";
  districts.value = [];

  if (form.city) {
    try {
      districts.value = await getDistrictsForCity(form.city);
    } catch (error) {
      console.error("Error loading districts:", error);
    }
  }
};

// Handle property type change
const onPropertyTypeChange = async () => {
  form.property_subtype = "";
  availableSubtypes.value = [];

  if (form.property_type) {
    try {
      const { getSubtypesByPropertyType } = await import("~/types/validation");
      const subtypes = getSubtypesByPropertyType(form.property_type);

      // Convert to format expected by select
      availableSubtypes.value = subtypes.map((subtype) => ({
        id: subtype,
        name: getSubtypeDisplayName(subtype),
      }));
    } catch (error) {
      console.error("Error loading subtypes:", error);
    }
  }
};

// Get subtype display name
const getSubtypeDisplayName = (subtype: string) => {
  const labels = {
    studio: "Štúdio",
    "1-room": "1-izbový",
    "2-room": "2-izbový",
    "3-room": "3-izbový",
    "4-room": "4-izbový",
    "5-room": "5-izbový",
    "6-room": "6+ izbový",
    penthouse: "Penthouse",
    duplex: "Duplex",
    loft: "Loft",
    family_house: "Rodinný dom",
    villa: "Vila",
    townhouse: "Radový dom",
    cottage: "Chata",
    farmhouse: "Vidiecky dom",
    office: "Kancelária",
    retail: "Obchod",
    warehouse: "Sklad",
    industrial: "Priemyselný objekt",
  };
  return labels[subtype] || subtype;
};

// Get subtype label based on property type
const getSubtypeLabel = () => {
  switch (form.property_type) {
    case "apartment":
      return "Typ bytu";
    case "house":
      return "Typ domu";
    case "commercial":
      return "Typ komerčnej nehnuteľnosti";
    default:
      return "Podtyp nehnuteľnosti";
  }
};

// Get subtype placeholder
const getSubtypePlaceholder = () => {
  switch (form.property_type) {
    case "apartment":
      return "Vyberte typ bytu";
    case "house":
      return "Vyberte typ domu";
    case "commercial":
      return "Vyberte typ komerčnej nehnuteľnosti";
    default:
      return "Vyberte podtyp";
  }
};

// Validate form
const validateForm = () => {
  const validation = validatePropertyData(form);
  errors.value = {};

  if (!validation.isValid) {
    validation.errors.forEach((error) => {
      errors.value[error.field] = error.message;
    });
  }

  return validation.isValid;
};

// Handle form submission
const handleSubmit = async () => {
  try {
    isSubmitting.value = true;
    submitError.value = "";
    submitSuccess.value = "";

    // Check authentication first
    const supabase = useSupabaseClient();
    const {
      data: { session },
    } = await supabase.auth.getSession();

    if (!session?.user) {
      submitError.value =
        "Nie ste prihlásený. Prihláste sa prosím a skúste znovu.";
      return;
    }

    // Validate form
    if (!validateForm()) {
      return;
    }

    // Clean form data - remove null values and empty strings
    const cleanedForm = Object.fromEntries(
      Object.entries(form).filter(([key, value]) => {
        if (value === null || value === "") return false;
        if (Array.isArray(value) && value.length === 0) return false;
        return true;
      })
    );

    // Emit submit event
    emit("submit", cleanedForm);

    submitSuccess.value = props.isEditing
      ? "Nehnuteľnosť bola úspešne aktualizovaná!"
      : "Nehnuteľnosť bola úspešne pridaná!";
  } catch (error: any) {
    submitError.value =
      error.message || "Nastala chyba pri spracovaní formulára";
  } finally {
    isSubmitting.value = false;
  }
};

// Watch form changes for validation
watch(
  form,
  () => {
    if (Object.keys(errors.value).length > 0) {
      validateForm();
    }
  },
  { deep: true }
);

// Watch balcony checkbox to clear type when unchecked
watch(
  () => form.has_balcony,
  (newValue) => {
    if (!newValue) {
      form.balcony_type = "";
    }
  }
);

// Watch parking checkbox to clear type when unchecked
watch(
  () => form.has_parking,
  (newValue) => {
    if (!newValue) {
      form.parking_type = "";
    }
  }
);

// Initialize
onMounted(async () => {
  checkMobile();
  window.addEventListener("resize", checkMobile);
  await loadData();
});

onUnmounted(() => {
  if (process.client) {
    window.removeEventListener("resize", checkMobile);
  }
});
</script>
