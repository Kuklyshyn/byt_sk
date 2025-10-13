// Advertisement management composable
// Provides CRUD operations for advertisements with Supabase integration

export interface Advertisement {
  id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  location: string;
  images: string[];
  status: "ACTIVE" | "SOLD" | "EXPIRED" | "DELETED";
  created_at: string;
  updated_at: string;
  expires_at: string;
  user_id: string;

  // Extended fields for real estate compatibility
  transaction_type?: string;
  region?: string;
  city?: string;
  district?: string;
  address?: string;
  latitude?: number;
  longitude?: number;
  area_total?: number;
  area?: number; // Alias for area_total
  area_living?: number;
  rooms?: number;
  bedrooms?: number;
  bathrooms?: number;
  floor?: number;
  total_floors?: number;
  building_year?: number;
  construction_year?: number; // Alias for building_year
  building_type?: string;
  condition?: string;
  heating_type?: string;
  features?: string[];
  video_url?: string;
  virtual_tour_url?: string;
  contact_phone?: string;

  // Legacy fields
  has_balcony?: boolean;
  has_parking?: boolean;
}

export interface CreateAdData {
  title: string;
  description: string;
  price: number;
  category: string; // Maps to property_type
  transaction_type?: string;
  location: string; // Maps to city
  images?: string[];

  // Location fields
  region?: string;
  city?: string;
  district?: string;
  address?: string;
  latitude?: number;
  longitude?: number;

  // Real estate fields
  area_total?: number;
  area_living?: number;
  area?: number; // Alias for area_total
  rooms?: number;
  bedrooms?: number;
  bathrooms?: number;
  floor?: number;
  total_floors?: number;
  building_year?: number;
  construction_year?: number; // Alias for building_year
  building_type?: string;
  condition?: string;
  heating_type?: string;
  features?: string[];

  // Media
  video_url?: string;
  virtual_tour_url?: string;

  // Contact
  contact_phone?: string;

  // Legacy fields for backward compatibility
  has_balcony?: boolean;
  has_parking?: boolean;
}

export interface UpdateAdData {
  title?: string;
  description?: string;
  price?: number;
  category?: string;
  transaction_type?: string;
  location?: string;
  images?: string[];
  status?: "ACTIVE" | "SOLD" | "EXPIRED" | "DELETED";
  expires_at?: string;

  // Real estate fields
  area_total?: number;
  area_living?: number;
  rooms?: number;
  bedrooms?: number;
  floor?: number;
  total_floors?: number;
  construction_year?: number;
  building_type?: string;
  has_balcony?: boolean;
  has_parking?: boolean;
  contact_phone?: string;
}

export interface AdFilters {
  category?: string;
  location?: string;
  minPrice?: number;
  maxPrice?: number;
  search?: string;
  status?: string;
}

export const useAds = () => {
  const supabase = useSupabaseClient();

  // Helper function to convert CreateAdData to properties table format
  const convertAdDataToProperty = (adData: CreateAdData) => {
    // Handle legacy fields
    const features = [...(adData.features || [])];
    if (adData.has_balcony) features.push("balcony");
    if (adData.has_parking) features.push("parking");

    // Extract base property type from category (e.g., "apartment-2-room" -> "apartment")
    const getBasePropertyType = (category?: string): string => {
      if (!category) return "apartment";

      // Extract the base category before any dash
      const baseCategory = category.split("-")[0] || "apartment";

      // Ensure it's one of the allowed values
      const allowedTypes = [
        "apartment",
        "house",
        "land",
        "commercial",
        "garage",
      ];
      return allowedTypes.includes(baseCategory) ? baseCategory : "apartment";
    };

    return {
      title: adData.title,
      description: adData.description,
      price: adData.price,
      property_type: getBasePropertyType(adData.category),
      transaction_type: adData.transaction_type || "sale",
      region: adData.region || "Bratislavský",
      city: adData.city || adData.location || "Bratislava",
      district: adData.district,
      address: adData.address,
      latitude: adData.latitude,
      longitude: adData.longitude,
      area_total:
        adData.area_total && adData.area_total > 0
          ? adData.area_total
          : adData.area && adData.area > 0
          ? adData.area
          : null, // Allow NULL for non-real estate properties
      area_living: adData.area_living,
      rooms: adData.rooms,
      bedrooms: adData.bedrooms,
      bathrooms: adData.bathrooms,
      floor: adData.floor,
      total_floors: adData.total_floors,
      building_year: adData.building_year || adData.construction_year,
      building_type:
        adData.building_type && adData.building_type.trim() !== ""
          ? adData.building_type
          : null,
      condition: adData.condition,
      heating_type: adData.heating_type,
      features: features,
      images: adData.images || [],
      video_url: adData.video_url,
      virtual_tour_url: adData.virtual_tour_url,
      contact_phone: adData.contact_phone,
      status: "active", // Convert ACTIVE to active
    };
  };

  // Helper function to convert property back to Advertisement format for backward compatibility
  const convertPropertyToAd = (property: any): Advertisement => {
    // Extract legacy fields from features
    const features = property.features || [];
    const has_balcony = features.includes("balcony");
    const has_parking = features.includes("parking");

    return {
      id: property.id,
      title: property.title,
      description: property.description,
      price: property.price,
      category: property.property_type,
      location: property.city,
      images: property.images || [],
      status:
        property.status === "active"
          ? "ACTIVE"
          : property.status?.toUpperCase(),
      created_at: property.created_at,
      updated_at: property.updated_at,
      expires_at: property.expires_at,
      user_id: property.user_id,
      // Additional fields for compatibility
      transaction_type: property.transaction_type,
      region: property.region,
      city: property.city,
      district: property.district,
      address: property.address,
      latitude: property.latitude,
      longitude: property.longitude,
      area_total: property.area_total,
      area: property.area_total, // Alias
      area_living: property.area_living,
      rooms: property.rooms,
      bedrooms: property.bedrooms,
      bathrooms: property.bathrooms,
      floor: property.floor,
      total_floors: property.total_floors,
      building_year: property.building_year,
      construction_year: property.building_year, // Alias
      building_type: property.building_type,
      condition: property.condition,
      heating_type: property.heating_type,
      features: features,
      video_url: property.video_url,
      virtual_tour_url: property.virtual_tour_url,
      contact_phone: property.contact_phone,
      // Legacy fields
      has_balcony,
      has_parking,
    };
  };

  // Create new advertisement (now saves to properties table)
  const createAd = async (adData: CreateAdData): Promise<Advertisement> => {
    // Get current session to ensure we have authenticated user
    const {
      data: { session },
    } = await supabase.auth.getSession();

    if (!session?.user) {
      throw new Error("User must be authenticated to create ads");
    }

    try {
      // Convert ad data to property format
      const propertyData = convertAdDataToProperty(adData);

      const { data, error } = await (supabase as any)
        .from("properties")
        .insert({
          ...propertyData,
          user_id: session.user.id,
          expires_at: new Date(
            Date.now() + 60 * 24 * 60 * 60 * 1000
          ).toISOString(), // 60 days from now (properties have longer expiry)
        })
        .select()
        .single();

      if (error) {
        console.error("Supabase error details:", error);
        throw error;
      }

      // Convert back to Advertisement format for backward compatibility
      return convertPropertyToAd(data);
    } catch (error) {
      console.error("Error creating advertisement:", error);
      throw error;
    }
  };

  // Get advertisement by ID (now reads from properties table)
  const getAd = async (id: string): Promise<Advertisement | null> => {
    try {
      const { data, error } = await (supabase as any)
        .from("properties")
        .select(
          `
          *,
          profiles:user_id (
            id,
            name,
            picture,
            phone,
            location
          )
        `
        )
        .eq("id", id)
        .single();

      if (error) {
        throw error;
      }

      // Convert property to Advertisement format for backward compatibility
      return convertPropertyToAd(data);
    } catch (error) {
      console.error("Error fetching advertisement:", error);
      return null;
    }
  };

  // Get advertisements with filters (now reads from properties table)
  const getAds = async (
    filters: AdFilters = {},
    limit = 20,
    offset = 0
  ): Promise<Advertisement[]> => {
    try {
      let query = (supabase as any)
        .from("properties")
        .select(
          `
          *,
          profiles:user_id (
            id,
            name,
            picture,
            location
          )
        `
        )
        .eq(
          "status",
          filters.status === "ACTIVE"
            ? "active"
            : filters.status?.toLowerCase() || "active"
        )
        .order("created_at", { ascending: false })
        .range(offset, offset + limit - 1);

      // Apply filters (map old field names to new ones)
      if (filters.category) {
        query = query.eq("property_type", filters.category);
      }

      if (filters.location) {
        query = query.or(
          `city.ilike.%${filters.location}%,region.ilike.%${filters.location}%,address.ilike.%${filters.location}%`
        );
      }

      if (filters.minPrice !== undefined) {
        query = query.gte("price", filters.minPrice);
      }

      if (filters.maxPrice !== undefined) {
        query = query.lte("price", filters.maxPrice);
      }

      if (filters.search) {
        query = query.or(
          `title.ilike.%${filters.search}%,description.ilike.%${filters.search}%`
        );
      }

      const { data, error } = await query;

      if (error) {
        throw error;
      }

      // Convert properties to Advertisement format for backward compatibility
      return (data || []).map(convertPropertyToAd);
    } catch (error) {
      console.error("Error fetching advertisements:", error);
      return [];
    }
  };

  // Get user's advertisements (now reads from properties table)
  const getUserAds = async (userId?: string): Promise<Advertisement[]> => {
    let targetUserId = userId;

    // If no userId provided, get from current session
    if (!targetUserId) {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      targetUserId = session?.user?.id;
    }

    if (!targetUserId) {
      return [];
    }

    try {
      const { data, error } = await (supabase as any)
        .from("properties")
        .select("*")
        .eq("user_id", targetUserId)
        .order("created_at", { ascending: false });

      if (error) {
        throw error;
      }

      // Convert properties to Advertisement format for backward compatibility
      return (data || []).map(convertPropertyToAd);
    } catch (error) {
      console.error("Error fetching user advertisements:", error);
      return [];
    }
  };

  // Update advertisement (now updates properties table)
  const updateAd = async (
    id: string,
    updateData: UpdateAdData
  ): Promise<Advertisement> => {
    // Get current session to ensure we have authenticated user
    const {
      data: { session },
    } = await supabase.auth.getSession();

    if (!session?.user) {
      throw new Error("User must be authenticated to update ads");
    }

    try {
      // Convert update data to property format
      const propertyUpdateData: any = { ...updateData };

      // Map old field names to new ones
      if (updateData.category) {
        propertyUpdateData.property_type = updateData.category;
        delete propertyUpdateData.category;
      }
      if (updateData.location) {
        propertyUpdateData.city = updateData.location;
        delete propertyUpdateData.location;
      }
      if (updateData.status === "ACTIVE") {
        propertyUpdateData.status = "active";
      } else if (updateData.status === "SOLD") {
        propertyUpdateData.status = "sold";
      } else if (updateData.status) {
        propertyUpdateData.status = updateData.status.toLowerCase();
      }

      const { data, error } = await (supabase as any)
        .from("properties")
        .update({
          ...propertyUpdateData,
          updated_at: new Date().toISOString(),
        })
        .eq("id", id)
        .eq("user_id", session.user.id) // Ensure user can only update their own ads
        .select()
        .single();

      if (error) {
        console.error("Supabase error details:", error);
        throw error;
      }

      // Convert back to Advertisement format for backward compatibility
      return convertPropertyToAd(data);
    } catch (error) {
      console.error("Error updating advertisement:", error);
      throw error;
    }
  };

  // Delete advertisement (soft delete, now updates properties table)
  const deleteAd = async (id: string): Promise<void> => {
    // Get current session to ensure we have authenticated user
    const {
      data: { session },
    } = await supabase.auth.getSession();

    if (!session?.user) {
      throw new Error("User must be authenticated to delete ads");
    }

    try {
      const { error } = await (supabase as any)
        .from("properties")
        .update({
          status: "deleted",
          updated_at: new Date().toISOString(),
        })
        .eq("id", id)
        .eq("user_id", session.user.id); // Ensure user can only delete their own ads

      if (error) {
        console.error("Supabase error details:", error);
        throw error;
      }
    } catch (error) {
      console.error("Error deleting advertisement:", error);
      throw error;
    }
  };

  // Mark advertisement as sold
  const markAsSold = async (id: string): Promise<Advertisement> => {
    return updateAd(id, { status: "SOLD" });
  };

  // Renew advertisement (extend expiry date)
  const renewAd = async (id: string): Promise<Advertisement> => {
    const newExpiryDate = new Date(
      Date.now() + 30 * 24 * 60 * 60 * 1000
    ).toISOString();
    return updateAd(id, {
      status: "ACTIVE",
      expires_at: newExpiryDate,
    });
  };

  // Validate advertisement data
  const validateAdData = (adData: Partial<CreateAdData | UpdateAdData>) => {
    // Enhanced validation with sanitization
    const errors: Record<string, string> = {};

    // Local sanitization function
    const sanitizeText = (text: string): string => {
      if (!text) return "";
      return text
        .trim()
        .replace(/[\x00-\x1F\x7F]/g, "") // Remove control characters
        .replace(/\s+/g, " ") // Normalize whitespace
        .substring(0, 10000); // Limit length
    };

    if (adData.title !== undefined) {
      const sanitizedTitle = sanitizeText(adData.title || "");
      if (!sanitizedTitle || sanitizedTitle.length < 5) {
        errors.title = "Názov musí mať aspoň 5 znakov";
      }
      if (sanitizedTitle.length > 100) {
        errors.title = "Názov môže mať maximálne 100 znakov";
      }
      // Check for suspicious content
      if (
        sanitizedTitle.includes("<script") ||
        sanitizedTitle.includes("javascript:")
      ) {
        errors.title = "Názov obsahuje nepovolený obsah";
      }
    }

    if (adData.description !== undefined) {
      const sanitizedDesc = sanitizeText(adData.description || "");
      if (!sanitizedDesc || sanitizedDesc.length < 20) {
        errors.description = "Popis musí mať aspoň 20 znakov";
      }
      if (sanitizedDesc.length > 5000) {
        errors.description = "Popis môže mať maximálne 5000 znakov";
      }
      // Check for suspicious content
      if (
        sanitizedDesc.includes("<script") ||
        sanitizedDesc.includes("javascript:")
      ) {
        errors.description = "Popis obsahuje nepovolený obsah";
      }
    }

    if (adData.price !== undefined) {
      if (typeof adData.price !== "number" || !Number.isFinite(adData.price)) {
        errors.price = "Cena musí byť platné číslo";
      } else if (adData.price < 0) {
        errors.price = "Cena nemôže byť záporná";
      } else if (adData.price > 1000000) {
        errors.price = "Cena nemôže byť vyššia ako 1,000,000 €";
      }
    }

    // Validate area_total (required for real estate categories)
    const realEstateCategories = [
      "apartment",
      "house",
      "land",
      "commercial",
      "garage",
    ];
    const isRealEstate = realEstateCategories.some((category) =>
      adData.category?.startsWith(category)
    );

    if (isRealEstate) {
      if (adData.area_total === undefined || adData.area_total === null) {
        errors.area_total = "Celková plocha je povinná pre nehnuteľnosti";
      } else if (
        typeof adData.area_total !== "number" ||
        !Number.isFinite(adData.area_total)
      ) {
        errors.area_total = "Celková plocha musí byť platné číslo";
      } else if (adData.area_total <= 0) {
        errors.area_total = "Celková plocha musí byť väčšia ako 0";
      } else if (adData.area_total > 10000) {
        errors.area_total = "Celková plocha nemôže presiahnuť 10,000 m²";
      }
    } else if (adData.area_total !== undefined && adData.area_total !== null) {
      // For non-real estate, validate only if provided
      if (
        typeof adData.area_total !== "number" ||
        !Number.isFinite(adData.area_total)
      ) {
        errors.area_total = "Celková plocha musí byť platné číslo";
      } else if (adData.area_total <= 0) {
        errors.area_total = "Celková plocha musí byť väčšia ako 0";
      } else if (adData.area_total > 10000) {
        errors.area_total = "Celková plocha nemôže presiahnuť 10,000 m²";
      }
    }

    if (adData.category !== undefined) {
      const sanitizedCategory = sanitizeText(adData.category || "");
      if (!sanitizedCategory) {
        errors.category = "Kategória je povinná";
      }
    }

    if (adData.location !== undefined) {
      const sanitizedLocation = sanitizeText(adData.location || "");
      if (!sanitizedLocation) {
        errors.location = "Lokalita je povinná";
      }
    }

    // Validate images array (optional)
    if (adData.images !== undefined && adData.images !== null) {
      if (!Array.isArray(adData.images)) {
        errors.images = "Neplatný formát obrázkov";
      } else if (adData.images.length > 10) {
        errors.images = "Maximálne 10 obrázkov";
      } else if (adData.images.length > 0) {
        // Validate each image URL only if images are provided
        for (let i = 0; i < adData.images.length; i++) {
          const imageUrl = adData.images[i];
          if (typeof imageUrl !== "string" || !imageUrl.startsWith("http")) {
            errors.images = `Obrázok ${i + 1} má neplatnú URL`;
            break;
          }
        }
      }
    }

    // Validate contact phone if provided
    if (adData.contact_phone !== undefined && adData.contact_phone) {
      const sanitizedPhone = sanitizeText(adData.contact_phone);
      if (sanitizedPhone && !isValidSlovakPhone(sanitizedPhone)) {
        errors.contact_phone = "Neplatné slovenské telefónne číslo";
      }
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors,
    };
  };

  // Helper function to validate Slovak phone numbers
  const isValidSlovakPhone = (phone: string): boolean => {
    // Slovak phone number validation
    // Formats: +421XXXXXXXXX, 421XXXXXXXXX, 0XXXXXXXXX
    const cleanPhone = phone.replace(/[^0-9+]/g, "");
    return /^(\+421|421|0)[0-9]{9}$/.test(cleanPhone);
  };

  // Use localized formatting
  const { formatPrice: localizedFormatPrice } = useLocalization();

  // Format date for display
  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString("sk-SK", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  // Check if ad is expired
  const isExpired = (ad: Advertisement): boolean => {
    return new Date(ad.expires_at) < new Date();
  };

  // Get days until expiry
  const getDaysUntilExpiry = (ad: Advertisement): number => {
    const expiryDate = new Date(ad.expires_at);
    const today = new Date();
    const diffTime = expiryDate.getTime() - today.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  return {
    createAd,
    getAd,
    getAds,
    getUserAds,
    updateAd,
    deleteAd,
    markAsSold,
    renewAd,
    validateAdData,
    formatPrice: localizedFormatPrice,
    formatDate,
    isExpired,
    getDaysUntilExpiry,
  };
};
