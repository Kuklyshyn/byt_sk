<template>
  <div class="space-y-4">
    <label class="block text-sm font-medium text-gray-700">
      Fotografie
      <span v-if="maxImages > 1" class="text-gray-500"
        >(max {{ maxImages }})</span
      >
    </label>

    <!-- Upload Area -->
    <div
      @click="triggerFileInput"
      @dragover.prevent="isDragging = true"
      @dragleave.prevent="isDragging = false"
      @drop.prevent="handleDrop"
      class="border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors"
      :class="{
        'border-orange-500 bg-orange-50': isDragging,
        'border-gray-300 hover:border-orange-400 hover:bg-orange-50':
          !isDragging,
      }"
    >
      <div class="space-y-2">
        <svg
          class="mx-auto h-12 w-12 text-gray-400"
          stroke="currentColor"
          fill="none"
          viewBox="0 0 48 48"
        >
          <path
            d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
        <div class="text-sm text-gray-600">
          <p class="font-medium">Kliknite pre pridanie fotografií</p>
          <p>alebo ich pretiahnite sem</p>
        </div>
        <p class="text-xs text-gray-500">PNG, JPG, GIF do {{ maxSizeMB }}MB</p>
      </div>
    </div>

    <!-- Hidden File Input -->
    <input
      ref="fileInput"
      type="file"
      multiple
      accept="image/*"
      class="hidden"
      @change="handleFileSelect"
    />

    <!-- Image Preview Grid -->
    <div v-if="images.length > 0" class="grid grid-cols-2 md:grid-cols-4 gap-4">
      <div v-for="(image, index) in images" :key="index" class="relative group">
        <img
          :src="getImageUrl(image)"
          :alt="`Obrázok ${index + 1}`"
          class="w-full h-24 object-cover rounded-lg border border-gray-200"
        />

        <!-- Remove Button -->
        <button
          type="button"
          @click="removeImage(index)"
          class="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs hover:bg-red-600 opacity-0 group-hover:opacity-100 transition-opacity"
        >
          ×
        </button>

        <!-- Main Image Indicator -->
        <div
          v-if="index === 0"
          class="absolute bottom-1 left-1 bg-orange-500 text-white text-xs px-2 py-1 rounded"
        >
          Hlavná
        </div>

        <!-- Set as Main Button -->
        <button
          v-else
          type="button"
          @click="setAsMain(index)"
          class="absolute bottom-1 left-1 bg-gray-800 bg-opacity-75 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity"
        >
          Nastaviť ako hlavnú
        </button>
      </div>
    </div>

    <!-- Upload Progress -->
    <div v-if="isUploading" class="space-y-2">
      <div class="flex items-center justify-between text-sm">
        <span class="text-gray-600">Nahrávam obrázky...</span>
        <span class="text-gray-600">{{ uploadProgress }}%</span>
      </div>
      <div class="w-full bg-gray-200 rounded-full h-2">
        <div
          class="bg-orange-500 h-2 rounded-full transition-all duration-300"
          :style="{ width: `${uploadProgress}%` }"
        ></div>
      </div>
    </div>

    <!-- Error Messages -->
    <div v-if="errors.length > 0" class="space-y-1">
      <p
        v-for="(error, index) in errors"
        :key="index"
        class="text-sm text-red-600"
      >
        {{ error }}
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  modelValue?: string[];
  maxImages?: number;
  maxSizeMB?: number;
}

interface Emits {
  (e: "update:modelValue", value: string[]): void;
}

const props = withDefaults(defineProps<Props>(), {
  maxImages: 8,
  maxSizeMB: 5,
});

const emit = defineEmits<Emits>();

// Component state
const fileInput = ref<HTMLInputElement>();
const isDragging = ref(false);
const isUploading = ref(false);
const uploadProgress = ref(0);
const errors = ref<string[]>([]);

// Images array (now only URLs)
const images = ref<string[]>(props.modelValue || []);

// Trigger file input
const triggerFileInput = () => {
  fileInput.value?.click();
};

// Handle file selection
const handleFileSelect = (event: Event) => {
  const target = event.target as HTMLInputElement;
  const files = target.files;
  if (files) {
    handleFiles(Array.from(files));
  }
};

// Handle drag and drop
const handleDrop = (event: DragEvent) => {
  isDragging.value = false;
  const files = event.dataTransfer?.files;
  if (files) {
    handleFiles(Array.from(files));
  }
};

// Handle files
const handleFiles = async (files: File[]) => {
  errors.value = [];

  // Validate files
  const validFiles: File[] = [];

  for (const file of files) {
    // Check if it's an image
    if (!file.type.startsWith("image/")) {
      errors.value.push(`${file.name} nie je obrázok`);
      continue;
    }

    // Check file size
    if (file.size > props.maxSizeMB * 1024 * 1024) {
      errors.value.push(
        `${file.name} je príliš veľký (max ${props.maxSizeMB}MB)`
      );
      continue;
    }

    // Check total images limit
    if (images.value.length + validFiles.length >= props.maxImages) {
      errors.value.push(`Môžete nahrať maximálne ${props.maxImages} obrázkov`);
      break;
    }

    validFiles.push(file);
  }

  if (validFiles.length > 0) {
    await uploadFiles(validFiles);
  }
};

// Upload files to Supabase Storage
const uploadFiles = async (files: File[]) => {
  isUploading.value = true;
  uploadProgress.value = 0;
  errors.value = [];

  try {
    // Get current user
    const supabase = useSupabaseClient();
    const {
      data: { session },
    } = await supabase.auth.getSession();

    if (!session?.user) {
      errors.value.push("Musíte byť prihlásený pre nahrávanie obrázkov");
      return;
    }

    // Validate and upload files
    for (let i = 0; i < files.length; i++) {
      const file = files[i];

      // Enhanced file validation with security checks
      const { validateImageFile } = await import("~/utils/validation");
      const validation = validateImageFile(file);

      if (!validation.isValid) {
        errors.value.push(`${file.name}: ${validation.error}`);
        continue;
      }

      // Additional security checks
      if (file.name.length > 255) {
        errors.value.push(`${file.name}: Názov súboru je príliš dlhý`);
        continue;
      }

      // Check for suspicious file names
      if (/\.(php|js|html|exe|bat|cmd)$/i.test(file.name)) {
        errors.value.push(`${file.name}: Nepovolený typ súboru`);
        continue;
      }

      // Check file size against prop
      const maxSizeBytes = props.maxSizeMB * 1024 * 1024;
      if (file.size > maxSizeBytes) {
        errors.value.push(
          `${file.name}: Obrázok je príliš veľký (max ${props.maxSizeMB}MB)`
        );
        continue;
      }

      // Check images limit
      if (images.value.length >= props.maxImages) {
        errors.value.push(
          `Môžete nahrať maximálne ${props.maxImages} obrázkov`
        );
        break;
      }

      try {
        // Generate unique filename
        const fileExt = file.name.split(".").pop();
        const fileName = `${session.user.id}/${Date.now()}-${Math.random()
          .toString(36)
          .substring(2)}.${fileExt}`;

        // Upload to Supabase Storage
        const { data, error } = await supabase.storage
          .from("ads-images")
          .upload(fileName, file, {
            cacheControl: "3600",
            upsert: false,
          });

        if (error) {
          console.error("Upload error:", error);
          errors.value.push(`${file.name}: ${error.message}`);
          continue;
        }

        // Get public URL
        const {
          data: { publicUrl },
        } = supabase.storage.from("ads-images").getPublicUrl(fileName);

        // Add to images array
        images.value.push(publicUrl);

        // Update progress
        uploadProgress.value = ((i + 1) / files.length) * 100;
      } catch (fileError) {
        console.error(`Error uploading ${file.name}:`, fileError);
        errors.value.push(`${file.name}: Chyba pri nahrávaní`);
      }
    }

    // Update model value
    updateModelValue();
  } catch (error) {
    console.error("Error uploading files:", error);
    errors.value.push("Chyba pri nahrávaní obrázkov");
  } finally {
    isUploading.value = false;
    uploadProgress.value = 0;
  }
};

// Remove image
const removeImage = async (index: number) => {
  const imageToRemove = images.value[index];

  // If it's a Supabase Storage URL, try to delete from storage
  if (
    typeof imageToRemove === "string" &&
    imageToRemove.includes("ads-images")
  ) {
    try {
      const supabase = useSupabaseClient();

      // Extract file path from URL
      const url = new URL(imageToRemove);
      const pathParts = url.pathname.split("/");
      // URL format: /storage/v1/object/public/ads-images/user_id/filename
      const fileName = pathParts[pathParts.length - 1];
      const userId = pathParts[pathParts.length - 2];
      const filePath = `${userId}/${fileName}`;

      const { error } = await supabase.storage
        .from("ads-images")
        .remove([filePath]);

      if (error) {
        console.error("Error deleting from storage:", error);
      }
    } catch (error) {
      console.error("Error deleting image from storage:", error);
    }
  }

  images.value.splice(index, 1);
  updateModelValue();
};

// Set image as main (move to first position)
const setAsMain = (index: number) => {
  const image = images.value.splice(index, 1)[0];
  images.value.unshift(image);
  updateModelValue();
};

// Get image URL for display
const getImageUrl = (image: string): string => {
  return image;
};

// Update model value
const updateModelValue = () => {
  emit("update:modelValue", images.value);
};

// Watch for external changes
watch(
  () => props.modelValue,
  (newValue) => {
    if (newValue && newValue !== images.value) {
      images.value = [...newValue];
    }
  },
  { deep: true }
);
</script>
