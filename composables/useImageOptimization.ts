// Simplified image optimization composable
export const useImageOptimization = () => {
  /**
   * Generate optimized image URL with Supabase transformations
   */
  const getOptimizedImageUrl = (
    originalUrl: string,
    options: {
      width?: number;
      height?: number;
      quality?: number;
      format?: "webp" | "jpeg" | "png";
      resize?: "cover" | "contain" | "fill";
    } = {}
  ): string => {
    if (!originalUrl) return "";

    // Default options
    const {
      width = 800,
      height,
      quality = 80,
      format = "webp",
      resize = "cover",
    } = options;

    // Check if it's a Supabase Storage URL
    if (originalUrl.includes("supabase.co/storage")) {
      // Build transformation parameters
      const params = new URLSearchParams();

      if (width) params.append("width", width.toString());
      if (height) params.append("height", height.toString());
      if (quality) params.append("quality", quality.toString());
      if (format) params.append("format", format);
      if (resize) params.append("resize", resize);

      // Add transformation parameters to Supabase URL
      const separator = originalUrl.includes("?") ? "&" : "?";
      return `${originalUrl}${separator}${params.toString()}`;
    }

    // Return original URL if not Supabase
    return originalUrl;
  };

  /**
   * Generate responsive image srcset
   */
  const getResponsiveSrcSet = (
    originalUrl: string,
    format: "webp" | "jpeg" = "webp"
  ): string => {
    if (!originalUrl) return "";

    const sizes = [400, 600, 800, 1200, 1600];

    return sizes
      .map(
        (size) =>
          `${getOptimizedImageUrl(originalUrl, {
            width: size,
            format,
          })} ${size}w`
      )
      .join(", ");
  };

  /**
   * Generate image sizes attribute for responsive images
   */
  const getImageSizes = (
    breakpoints: { [key: string]: string } = {}
  ): string => {
    const defaultBreakpoints = {
      "(max-width: 640px)": "100vw",
      "(max-width: 768px)": "50vw",
      "(max-width: 1024px)": "33vw",
      ...breakpoints,
    };

    const sizeEntries = Object.entries(defaultBreakpoints);
    const mediaQueries = sizeEntries
      .slice(0, -1)
      .map(([media, size]) => `${media} ${size}`);
    const defaultSize = sizeEntries[sizeEntries.length - 1][1];

    return [...mediaQueries, defaultSize].join(", ");
  };

  /**
   * Simple lazy loading composable
   */
  const useLazyImage = () => {
    const imageRef = ref<HTMLImageElement>();
    const isLoaded = ref(false);
    const isInView = ref(false);

    onMounted(() => {
      if (!process.client || !imageRef.value) return;

      // Simple intersection observer
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            isInView.value = true;
            observer.disconnect();
          }
        },
        { rootMargin: "50px" }
      );

      if (imageRef.value) {
        observer.observe(imageRef.value);
      }
    });

    const onLoad = () => {
      isLoaded.value = true;
    };

    return {
      imageRef,
      isLoaded,
      isInView,
      onLoad,
    };
  };

  /**
   * Generate blur placeholder for images
   */
  const generateBlurPlaceholder = (
    width: number = 40,
    height: number = 30
  ): string => {
    // Generate a simple SVG blur placeholder
    const svg = `
      <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#f3f4f6;stop-opacity:1" />
            <stop offset="100%" style="stop-color:#e5e7eb;stop-opacity:1" />
          </linearGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#grad)" />
      </svg>
    `;

    return `data:image/svg+xml;base64,${btoa(svg)}`;
  };

  return {
    getOptimizedImageUrl,
    getResponsiveSrcSet,
    getImageSizes,
    useLazyImage,
    generateBlurPlaceholder,
  };
};
