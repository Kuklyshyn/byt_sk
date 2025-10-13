// Image upload composable for Supabase Storage
// Handles image uploads, compression, and URL generation

export interface UploadProgress {
  fileName: string;
  progress: number;
  status: "uploading" | "completed" | "error";
  error?: string;
}

export const useImageUpload = () => {
  const supabase = useSupabaseClient();

  // Upload single image to Supabase Storage
  const uploadImage = async (
    file: File,
    userId: string,
    onProgress?: (progress: number) => void
  ): Promise<string> => {
    try {
      // Generate unique filename
      const fileExt = file.name.split(".").pop();
      const fileName = `${userId}/${Date.now()}-${Math.random()
        .toString(36)
        .substring(2)}.${fileExt}`;

      // Compress image if needed (optional)
      const processedFile = await compressImage(file);

      // Upload to Supabase Storage
      const { data, error } = await supabase.storage
        .from("ads-images")
        .upload(fileName, processedFile, {
          cacheControl: "3600",
          upsert: false,
        });

      if (error) {
        throw error;
      }

      // Get public URL
      const {
        data: { publicUrl },
      } = supabase.storage.from("ads-images").getPublicUrl(fileName);

      return publicUrl;
    } catch (error) {
      console.error("Error uploading image:", error);
      throw error;
    }
  };

  // Upload multiple images
  const uploadImages = async (
    files: File[],
    userId: string,
    onProgress?: (fileName: string, progress: number) => void
  ): Promise<string[]> => {
    const uploadPromises = files.map(async (file) => {
      try {
        const url = await uploadImage(file, userId, (progress) => {
          onProgress?.(file.name, progress);
        });
        return url;
      } catch (error) {
        console.error(`Error uploading ${file.name}:`, error);
        throw error;
      }
    });

    return Promise.all(uploadPromises);
  };

  // Delete image from storage
  const deleteImage = async (imageUrl: string): Promise<void> => {
    try {
      // Extract file path from URL
      const url = new URL(imageUrl);
      const pathParts = url.pathname.split("/");
      const fileName = pathParts[pathParts.length - 1];
      const folderName = pathParts[pathParts.length - 2];
      const filePath = `${folderName}/${fileName}`;

      const { error } = await supabase.storage
        .from("ads-images")
        .remove([filePath]);

      if (error) {
        throw error;
      }
    } catch (error) {
      console.error("Error deleting image:", error);
      throw error;
    }
  };

  // Compress image (basic compression)
  const compressImage = async (
    file: File,
    maxWidth = 1200,
    quality = 0.8
  ): Promise<File> => {
    return new Promise((resolve) => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      const img = new Image();

      img.onload = () => {
        // Calculate new dimensions
        let { width, height } = img;

        if (width > maxWidth) {
          height = (height * maxWidth) / width;
          width = maxWidth;
        }

        canvas.width = width;
        canvas.height = height;

        // Draw and compress
        ctx?.drawImage(img, 0, 0, width, height);

        canvas.toBlob(
          (blob) => {
            if (blob) {
              const compressedFile = new File([blob], file.name, {
                type: file.type,
                lastModified: Date.now(),
              });
              resolve(compressedFile);
            } else {
              resolve(file); // Fallback to original file
            }
          },
          file.type,
          quality
        );
      };

      img.onerror = () => {
        resolve(file); // Fallback to original file
      };

      img.src = URL.createObjectURL(file);
    });
  };

  // Validate image file
  const validateImage = (
    file: File,
    maxSizeMB = 5
  ): { isValid: boolean; error?: string } => {
    // Check file type
    if (!file.type.startsWith("image/")) {
      return { isValid: false, error: "Súbor nie je obrázok" };
    }

    // Check file size
    const maxSizeBytes = maxSizeMB * 1024 * 1024;
    if (file.size > maxSizeBytes) {
      return {
        isValid: false,
        error: `Obrázok je príliš veľký (max ${maxSizeMB}MB)`,
      };
    }

    // Check supported formats
    const supportedTypes = [
      "image/jpeg",
      "image/png",
      "image/gif",
      "image/webp",
    ];
    if (!supportedTypes.includes(file.type)) {
      return { isValid: false, error: "Nepodporovaný formát obrázka" };
    }

    return { isValid: true };
  };

  // Get optimized image URL (with transformations)
  const getOptimizedImageUrl = (
    originalUrl: string,
    options: { width?: number; height?: number; quality?: number } = {}
  ): string => {
    // For Supabase Storage, we can add transformation parameters
    // This is a basic implementation - Supabase Pro has image transformations
    const url = new URL(originalUrl);

    if (options.width) {
      url.searchParams.set("width", options.width.toString());
    }
    if (options.height) {
      url.searchParams.set("height", options.height.toString());
    }
    if (options.quality) {
      url.searchParams.set("quality", options.quality.toString());
    }

    return url.toString();
  };

  return {
    uploadImage,
    uploadImages,
    deleteImage,
    compressImage,
    validateImage,
    getOptimizedImageUrl,
  };
};
