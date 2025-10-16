// Real Estate management composable
// Provides CRUD operations for real estate properties with Supabase integration

import type {
  RealEstateProperty,
  CreatePropertyData,
  UpdatePropertyData,
  PropertyFilters,
  PropertyWithDistance,
  PropertyStatistics,
  GeoBounds,
  ValidationResult,
  ValidationError,
  PropertyError,
  PropertyErrorType,
  ErrorContext,
  DatabaseErrorCode,
  NetworkErrorCode,
} from "~/types";

export const useRealEstate = () => {
  const supabase = useSupabaseClient();
  const user = useSupabaseUser();

  // Error classification and handling logic
  const classifyError = (error: any): PropertyErrorType => {
    if (!error) return PropertyErrorType.UNKNOWN_ERROR;

    // Network errors
    if (error.name === "NetworkError" || error.code === "NETWORK_ERROR") {
      return PropertyErrorType.NETWORK_ERROR;
    }

    // Timeout errors
    if (error.name === "TimeoutError" || error.message?.includes("timeout")) {
      return PropertyErrorType.TIMEOUT_ERROR;
    }

    // Supabase specific errors
    if (error.code) {
      switch (error.code) {
        case "PGRST116": // Not found
          return PropertyErrorType.NOT_FOUND;
        case "PGRST301": // Permission denied
          return PropertyErrorType.PERMISSION_ERROR;
        case "23505": // Unique constraint violation
        case "23503": // Foreign key constraint violation
        case "23502": // Not null constraint violation
          return PropertyErrorType.VALIDATION_ERROR;
        case "08000": // Connection exception
        case "08003": // Connection does not exist
        case "08006": // Connection failure
          return PropertyErrorType.DATABASE_ERROR;
        case "429": // Rate limit
          return PropertyErrorType.RATE_LIMIT_ERROR;
        default:
          return PropertyErrorType.DATABASE_ERROR;
      }
    }

    // HTTP status codes
    if (error.status) {
      switch (error.status) {
        case 404:
          return PropertyErrorType.NOT_FOUND;
        case 401:
        case 403:
          return PropertyErrorType.PERMISSION_ERROR;
        case 400:
        case 422:
          return PropertyErrorType.VALIDATION_ERROR;
        case 429:
          return PropertyErrorType.RATE_LIMIT_ERROR;
        case 500:
        case 502:
        case 503:
        case 504:
          return PropertyErrorType.DATABASE_ERROR;
        default:
          if (error.status >= 500) return PropertyErrorType.DATABASE_ERROR;
          if (error.status >= 400) return PropertyErrorType.VALIDATION_ERROR;
          return PropertyErrorType.UNKNOWN_ERROR;
      }
    }

    // Message-based classification
    const message = error.message?.toLowerCase() || "";
    if (message.includes("not found") || message.includes("no rows")) {
      return PropertyErrorType.NOT_FOUND;
    }
    if (message.includes("permission") || message.includes("unauthorized")) {
      return PropertyErrorType.PERMISSION_ERROR;
    }
    if (message.includes("network") || message.includes("connection")) {
      return PropertyErrorType.NETWORK_ERROR;
    }
    if (message.includes("validation") || message.includes("invalid")) {
      return PropertyErrorType.VALIDATION_ERROR;
    }

    return PropertyErrorType.UNKNOWN_ERROR;
  };

  const handlePropertyError = (
    error: any,
    propertyId: string,
    context: string = "property_operation"
  ): PropertyError => {
    const errorType = classifyError(error);
    const timestamp = new Date();

    const propertyError: PropertyError = {
      type: errorType,
      message: getErrorMessage(errorType, error),
      code: error.code || error.status?.toString(),
      details: {
        originalError: error.message,
        stack: error.stack,
        supabaseError: error.details || error.hint,
      },
      timestamp,
      propertyId,
      context,
    };

    // Log the error
    logError(propertyError, context);

    return propertyError;
  };

  const getErrorMessage = (
    errorType: PropertyErrorType,
    originalError?: any
  ): string => {
    switch (errorType) {
      case PropertyErrorType.NOT_FOUND:
        return "Nehnuteľnosť nebola nájdená. Možno už nie je dostupná alebo bola odstránená.";
      case PropertyErrorType.NETWORK_ERROR:
        return "Problém s pripojením k internetu. Skontrolujte svoje pripojenie a skúste to znova.";
      case PropertyErrorType.DATABASE_ERROR:
        return "Dočasný problém so serverom. Skúste to znova o chvíľu.";
      case PropertyErrorType.PERMISSION_ERROR:
        return "Nemáte oprávnenie na prístup k tejto nehnuteľnosti.";
      case PropertyErrorType.VALIDATION_ERROR:
        return "Neplatné údaje. Skontrolujte zadané informácie.";
      case PropertyErrorType.TIMEOUT_ERROR:
        return "Operácia trvala príliš dlho. Skúste to znova.";
      case PropertyErrorType.RATE_LIMIT_ERROR:
        return "Príliš veľa požiadaviek. Počkajte chvíľu a skúste to znova.";
      default:
        return "Nastala neočakávaná chyba. Skúste to znova alebo kontaktujte podporu.";
    }
  };

  const logError = (error: PropertyError, context: string): void => {
    // Enhanced error logging with context information
    const logData = {
      timestamp: error.timestamp.toISOString(),
      errorType: error.type,
      propertyId: error.propertyId,
      context,
      message: error.message,
      code: error.code,
      details: error.details,
      userAgent:
        typeof window !== "undefined" ? window.navigator.userAgent : undefined,
      url: typeof window !== "undefined" ? window.location.href : undefined,
      userId: user.value?.id,
    };

    // Console logging for development
    if (process.env.NODE_ENV === "development") {
      console.error("Property Error:", logData);
    }

    // TODO: Send to external logging service in production
    // This could be integrated with services like Sentry, LogRocket, etc.
    if (process.env.NODE_ENV === "production") {
      // Example: Send to logging service
      // logToExternalService(logData);
    }
  };

  const shouldRetry = (error: PropertyError): boolean => {
    // Determine if the error is retryable
    switch (error.type) {
      case PropertyErrorType.NETWORK_ERROR:
      case PropertyErrorType.TIMEOUT_ERROR:
      case PropertyErrorType.DATABASE_ERROR:
        return true;
      case PropertyErrorType.RATE_LIMIT_ERROR:
        return true; // With exponential backoff
      case PropertyErrorType.NOT_FOUND:
      case PropertyErrorType.PERMISSION_ERROR:
      case PropertyErrorType.VALIDATION_ERROR:
        return false;
      default:
        return false;
    }
  };

  // Retry mechanism with exponential backoff
  const sleep = (ms: number): Promise<void> => {
    return new Promise((resolve) => setTimeout(resolve, ms));
  };

  const calculateBackoffDelay = (
    attempt: number,
    baseDelay: number = 1000
  ): number => {
    // Exponential backoff with jitter
    const exponentialDelay = baseDelay * Math.pow(2, attempt - 1);
    const maxDelay = 30000; // 30 seconds max
    const jitter = Math.random() * 0.1 * exponentialDelay; // 10% jitter
    return Math.min(exponentialDelay + jitter, maxDelay);
  };

  const retryOperation = async <T>(
    operation: () => Promise<T>,
    context: string,
    maxAttempts: number = 3,
    baseDelay: number = 1000
  ): Promise<T> => {
    let lastError: any;

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      try {
        return await operation();
      } catch (error) {
        lastError = error;
        const propertyError = handlePropertyError(
          error,
          "",
          `${context}_retry_${attempt}`
        );

        // Don't retry if error is not retryable or this is the last attempt
        if (!shouldRetry(propertyError) || attempt === maxAttempts) {
          throw error;
        }

        // Calculate delay for next attempt
        const delay = calculateBackoffDelay(attempt, baseDelay);

        // Special handling for rate limit errors
        if (propertyError.type === PropertyErrorType.RATE_LIMIT_ERROR) {
          // Use longer delay for rate limit errors
          const rateLimitDelay = Math.max(delay, 5000); // At least 5 seconds
          await sleep(rateLimitDelay);
        } else {
          await sleep(delay);
        }

        console.log(
          `Retrying operation ${context}, attempt ${
            attempt + 1
          }/${maxAttempts} after ${delay}ms delay`
        );
      }
    }

    throw lastError;
  };

  // Create new property
  const createProperty = async (
    propertyData: CreatePropertyData
  ): Promise<RealEstateProperty> => {
    // Get current session to ensure we have authenticated user
    const {
      data: { session },
    } = await supabase.auth.getSession();

    if (!session?.user) {
      throw new Error("User must be authenticated to create properties");
    }

    try {
      const { data, error } = await supabase
        .from("properties")
        .insert({
          ...propertyData,
          user_id: session.user.id,
          status: "active",
          expires_at: new Date(
            Date.now() + 60 * 24 * 60 * 60 * 1000
          ).toISOString(), // 60 days from now
        })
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
        .single();

      if (error) {
        console.error("Supabase error details:", error);
        throw error;
      }

      return data;
    } catch (error) {
      console.error("Error creating property:", error);
      throw error;
    }
  };

  // Alternative method to get property without JOIN
  const getPropertySimple = async (
    id: string
  ): Promise<RealEstateProperty | null> => {
    if (!id || typeof id !== "string" || id.trim() === "") {
      return null;
    }

    const sanitizedId = id.trim();

    try {
      console.log(`Fetching property (simple) with ID: ${sanitizedId}`);

      // First, get the property without profile join
      const { data: propertyData, error: propertyError } = await supabase
        .from("properties")
        .select("*")
        .eq("id", sanitizedId)
        .eq("status", "active")
        .single();

      if (propertyError) {
        console.error("Property fetch error:", propertyError);
        if (propertyError.code === "PGRST116") {
          return null; // Property not found
        }
        throw propertyError;
      }

      if (!propertyData) {
        return null;
      }

      // Then, get the profile separately if needed
      let userProfile = null;
      if (propertyData.user_id) {
        try {
          const { data: profileData, error: profileError } = await supabase
            .from("profiles")
            .select("id, name, picture, phone, location")
            .eq("id", propertyData.user_id)
            .single();

          if (!profileError && profileData) {
            userProfile = profileData;
          }
        } catch (profileError) {
          console.warn(
            "Profile fetch failed, continuing without profile:",
            profileError
          );
        }
      }

      return {
        ...propertyData,
        profiles: userProfile,
        user_profile: userProfile, // Add both for compatibility
      } as RealEstateProperty;
    } catch (error) {
      console.error("Error in getPropertySimple:", error);
      throw error;
    }
  };

  // Get property by ID with robust error handling
  const getProperty = async (
    id: string
  ): Promise<RealEstateProperty | null> => {
    // Input validation
    if (!id || typeof id !== "string" || id.trim() === "") {
      const validationError = new Error("Invalid property ID provided");
      handlePropertyError(validationError, id, "getProperty_validation");
      return null;
    }

    const sanitizedId = id.trim();

    return await retryOperation(
      async () => {
        // First try the simple method to avoid JOIN issues
        try {
          const result = await getPropertySimple(sanitizedId);
          if (result) {
            console.log("Simple method succeeded");
            return result;
          }
        } catch (simpleError) {
          console.log(
            "Simple method failed, trying complex query:",
            simpleError
          );
        }

        try {
          console.log(`Fetching property with JOIN for ID: ${sanitizedId}`);

          // Primary query with full profile information
          const { data, error } = await supabase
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
            .eq("id", sanitizedId)
            .eq("status", "active") // Only fetch active properties
            .single();

          console.log("Supabase JOIN response:", { data, error });

          if (error) {
            console.error("Primary query error:", error);
            // Handle specific Supabase error codes
            if (error.code === "PGRST116") {
              // No rows returned - property not found
              const notFoundError = new Error(
                `Property with ID ${sanitizedId} not found`
              );
              notFoundError.code = "PGRST116";
              throw notFoundError;
            }

            // If we get a 406 error, try without the profile join
            if (error.message?.includes("406") || error.status === 406) {
              console.log(
                "Got 406 error, trying simplified query without profile join"
              );

              const { data: simpleData, error: simpleError } = await supabase
                .from("properties")
                .select("*")
                .eq("id", sanitizedId)
                .eq("status", "active")
                .single();

              if (simpleError) {
                console.error("Simplified query also failed:", simpleError);
                throw error; // throw original error
              }

              if (simpleData) {
                console.log(
                  "Simplified query succeeded, fetching profile separately"
                );
                // Try to fetch profile separately
                let userProfile = null;
                if (simpleData.user_id) {
                  try {
                    const { data: profileData } = await supabase
                      .from("profiles")
                      .select("id, name, picture, phone, location")
                      .eq("id", simpleData.user_id)
                      .single();
                    userProfile = profileData;
                  } catch (profileError) {
                    console.warn("Profile fetch failed:", profileError);
                  }
                }

                return {
                  ...simpleData,
                  profiles: userProfile,
                } as RealEstateProperty;
              }
            }

            throw error;
          }

          // Validate returned data
          if (!data) {
            const noDataError = new Error(
              `No data returned for property ${sanitizedId}`
            );
            throw noDataError;
          }

          return data;
        } catch (error) {
          // If primary query fails, try fallback query without profile
          if (error.code === "PGRST116") {
            // Property not found, don't retry
            throw error;
          }

          // Try fallback query for partial failures
          try {
            console.log(
              `Primary query failed for property ${sanitizedId}, trying fallback query`
            );

            const { data: fallbackData, error: fallbackError } = await supabase
              .from("properties")
              .select("*")
              .eq("id", sanitizedId)
              .eq("status", "active")
              .single();

            if (fallbackError) {
              throw fallbackError;
            }

            if (!fallbackData) {
              throw new Error(
                `No data returned in fallback query for property ${sanitizedId}`
              );
            }

            // Try to fetch profile separately if fallback succeeded
            let userProfile = null;
            if (fallbackData.user_id) {
              try {
                const { data: profileData } = await supabase
                  .from("profiles")
                  .select("id, name, picture, phone, location")
                  .eq("id", fallbackData.user_id)
                  .single();

                userProfile = profileData;
              } catch (profileError) {
                // Log profile fetch error but don't fail the whole operation
                console.warn(
                  `Failed to fetch profile for property ${sanitizedId}:`,
                  profileError
                );
              }
            }

            // Return property with profile if available
            return {
              ...fallbackData,
              profiles: userProfile,
            } as RealEstateProperty;
          } catch (fallbackError) {
            // Both queries failed, throw original error
            throw error;
          }
        }
      },
      "getProperty",
      3,
      1000
    );
  };

  // Get properties with filters
  const getProperties = async (
    filters: PropertyFilters = {},
    limit = 20,
    offset = 0
  ): Promise<RealEstateProperty[]> => {
    try {
      let query = supabase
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
        .eq("status", filters.status || "active")
        .order("created_at", { ascending: false })
        .range(offset, offset + limit - 1);

      // Apply property type filter
      if (filters.property_type && filters.property_type.length > 0) {
        query = query.in("property_type", filters.property_type);
      }

      // Apply transaction type filter
      if (filters.transaction_type) {
        query = query.eq("transaction_type", filters.transaction_type);
      }

      // Apply location filters
      if (filters.region) {
        query = query.eq("region", filters.region);
      }

      if (filters.city) {
        query = query.eq("city", filters.city);
      }

      if (filters.district) {
        query = query.eq("district", filters.district);
      }

      // Apply price filters
      if (filters.min_price !== undefined) {
        query = query.gte("price", filters.min_price);
      }

      if (filters.max_price !== undefined) {
        query = query.lte("price", filters.max_price);
      }

      // Apply area filters
      if (filters.min_area !== undefined) {
        query = query.gte("area_total", filters.min_area);
      }

      if (filters.max_area !== undefined) {
        query = query.lte("area_total", filters.max_area);
      }

      // Apply rooms filter
      if (filters.rooms && filters.rooms.length > 0) {
        query = query.in("rooms", filters.rooms);
      }

      // Apply floor filters
      if (filters.floor_min !== undefined) {
        query = query.gte("floor", filters.floor_min);
      }

      if (filters.floor_max !== undefined) {
        query = query.lte("floor", filters.floor_max);
      }

      // Apply building year filters
      if (filters.building_year_min !== undefined) {
        query = query.gte("building_year", filters.building_year_min);
      }

      if (filters.building_year_max !== undefined) {
        query = query.lte("building_year", filters.building_year_max);
      }

      // Apply condition filter
      if (filters.condition && filters.condition.length > 0) {
        query = query.in("condition", filters.condition);
      }

      // Apply features filter (JSON contains)
      if (filters.features && filters.features.length > 0) {
        for (const feature of filters.features) {
          query = query.contains("features", [feature]);
        }
      }

      // Apply search filter
      if (filters.search) {
        query = query.or(
          `title.ilike.%${filters.search}%,description.ilike.%${filters.search}%,address.ilike.%${filters.search}%`
        );
      }

      const { data, error } = await query;

      if (error) {
        throw error;
      }

      return data || [];
    } catch (error) {
      console.error("Error fetching properties:", error);
      return [];
    }
  };

  // Get properties by type
  const getPropertiesByType = async (
    propertyType: string,
    limit = 20
  ): Promise<RealEstateProperty[]> => {
    return getProperties({ property_type: [propertyType as any] }, limit);
  };

  // Get properties within geographic bounds
  const getPropertiesInArea = async (
    bounds: GeoBounds,
    limit = 50
  ): Promise<RealEstateProperty[]> => {
    try {
      const { data, error } = await supabase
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
        .eq("status", "active")
        .gte("latitude", bounds.south)
        .lte("latitude", bounds.north)
        .gte("longitude", bounds.west)
        .lte("longitude", bounds.east)
        .not("latitude", "is", null)
        .not("longitude", "is", null)
        .limit(limit);

      if (error) {
        throw error;
      }

      return data || [];
    } catch (error) {
      console.error("Error fetching properties in area:", error);
      return [];
    }
  };

  // Get properties within radius using PostGIS function
  const getPropertiesWithinRadius = async (
    centerLat: number,
    centerLng: number,
    radiusKm = 10,
    limit = 20
  ): Promise<PropertyWithDistance[]> => {
    try {
      const { data, error } = await supabase
        .rpc("search_properties_within_radius", {
          center_lat: centerLat,
          center_lng: centerLng,
          radius_km: radiusKm,
        })
        .limit(limit);

      if (error) {
        throw error;
      }

      return data || [];
    } catch (error) {
      console.error("Error fetching properties within radius:", error);
      return [];
    }
  };

  // Get similar properties with enhanced error handling
  const getSimilarProperties = async (
    propertyId: string,
    limit = 5
  ): Promise<RealEstateProperty[]> => {
    // Input validation
    if (
      !propertyId ||
      typeof propertyId !== "string" ||
      propertyId.trim() === ""
    ) {
      handlePropertyError(
        new Error("Invalid property ID for similar properties"),
        propertyId,
        "getSimilarProperties_validation"
      );
      return [];
    }

    try {
      return await retryOperation(
        async () => {
          const { data, error } = await supabase.rpc("get_similar_properties", {
            target_property_id: propertyId.trim(),
            similarity_limit: limit,
          });

          if (error) {
            throw error;
          }

          return data || [];
        },
        "getSimilarProperties",
        2,
        1000
      ); // Fewer retries for similar properties
    } catch (error) {
      // Log error but don't fail - similar properties are not critical
      handlePropertyError(error, propertyId, "getSimilarProperties");

      // Try fallback query with basic similarity matching
      try {
        console.log(
          `Similar properties RPC failed for ${propertyId}, trying fallback query`
        );

        // Get the original property first to match similar ones
        const originalProperty = await supabase
          .from("properties")
          .select("property_type, transaction_type, city, price")
          .eq("id", propertyId.trim())
          .single();

        if (originalProperty.data) {
          const { data: fallbackData } = await supabase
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
            .eq("property_type", originalProperty.data.property_type)
            .eq("transaction_type", originalProperty.data.transaction_type)
            .eq("city", originalProperty.data.city)
            .eq("status", "active")
            .neq("id", propertyId.trim())
            .limit(limit);

          return fallbackData || [];
        }
      } catch (fallbackError) {
        console.warn(
          `Fallback similar properties query also failed for ${propertyId}:`,
          fallbackError
        );
      }

      return [];
    }
  };

  // Get user's properties
  const getUserProperties = async (
    userId?: string
  ): Promise<RealEstateProperty[]> => {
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
      const { data, error } = await supabase
        .from("properties")
        .select("*")
        .eq("user_id", targetUserId)
        .order("created_at", { ascending: false });

      if (error) {
        throw error;
      }

      return data || [];
    } catch (error) {
      console.error("Error fetching user properties:", error);
      return [];
    }
  };

  // Update property
  const updateProperty = async (
    id: string,
    updateData: UpdatePropertyData
  ): Promise<RealEstateProperty> => {
    // Get current session to ensure we have authenticated user
    const {
      data: { session },
    } = await supabase.auth.getSession();

    if (!session?.user) {
      throw new Error("User must be authenticated to update properties");
    }

    try {
      const { data, error } = await supabase
        .from("properties")
        .update({
          ...updateData,
          updated_at: new Date().toISOString(),
        })
        .eq("id", id)
        .eq("user_id", session.user.id) // Ensure user can only update their own properties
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
        .single();

      if (error) {
        console.error("Supabase error details:", error);
        throw error;
      }

      return data;
    } catch (error) {
      console.error("Error updating property:", error);
      throw error;
    }
  };

  // Delete property (soft delete)
  const deleteProperty = async (id: string): Promise<void> => {
    // Get current session to ensure we have authenticated user
    const {
      data: { session },
    } = await supabase.auth.getSession();

    if (!session?.user) {
      throw new Error("User must be authenticated to delete properties");
    }

    try {
      const { error } = await supabase
        .from("properties")
        .update({
          status: "deleted",
          updated_at: new Date().toISOString(),
        })
        .eq("id", id)
        .eq("user_id", session.user.id); // Ensure user can only delete their own properties

      if (error) {
        console.error("Supabase error details:", error);
        throw error;
      }
    } catch (error) {
      console.error("Error deleting property:", error);
      throw error;
    }
  };

  // Mark property as sold/rented
  const markPropertySold = async (
    id: string,
    status: "sold" | "rented" = "sold"
  ): Promise<RealEstateProperty> => {
    return updateProperty(id, { status });
  };

  // Renew property (extend expiry date)
  const renewProperty = async (
    id: string,
    extensionDays = 30
  ): Promise<boolean> => {
    try {
      const { data, error } = await supabase.rpc("extend_property_expiry", {
        property_id: id,
        extension_days: extensionDays,
      });

      if (error) {
        throw error;
      }

      return data === true;
    } catch (error) {
      console.error("Error renewing property:", error);
      return false;
    }
  };

  // Calculate price per square meter
  const calculatePricePerSqm = (
    property: RealEstateProperty
  ): number | null => {
    if (
      !property.area_total ||
      property.area_total <= 0 ||
      !property.price ||
      property.price <= 0
    ) {
      return null;
    }
    const pricePerSqm = property.price / property.area_total;
    return isNaN(pricePerSqm) ? null : Math.round(pricePerSqm);
  };

  // Get property statistics by region
  const getPropertyStatistics = async (
    region: string
  ): Promise<PropertyStatistics[]> => {
    try {
      const { data, error } = await supabase.rpc(
        "get_property_stats_by_region",
        {
          region_name: region,
        }
      );

      if (error) {
        throw error;
      }

      return data || [];
    } catch (error) {
      console.error("Error fetching property statistics:", error);
      return [];
    }
  };

  // Validate property data
  const validatePropertyData = (
    propertyData: Partial<CreatePropertyData | UpdatePropertyData>
  ): ValidationResult => {
    const errors: ValidationError[] = [];

    // Helper function to sanitize text
    const sanitizeText = (text: string): string => {
      if (!text) return "";
      return text
        .trim()
        .replace(/[\x00-\x1F\x7F]/g, "") // Remove control characters
        .replace(/\s+/g, " ") // Normalize whitespace
        .substring(0, 10000); // Limit length
    };

    // Validate title
    if (propertyData.title !== undefined) {
      const sanitizedTitle = sanitizeText(propertyData.title || "");
      if (!sanitizedTitle || sanitizedTitle.length < 5) {
        errors.push({
          field: "title",
          message: "Názov musí obsahovať aspoň 5 znakov",
        });
      }
      if (sanitizedTitle.length > 100) {
        errors.push({
          field: "title",
          message: "Názov môže obsahovať maximálne 100 znakov",
        });
      }
    }

    // Validate description
    if (propertyData.description !== undefined) {
      const sanitizedDesc = sanitizeText(propertyData.description || "");
      if (!sanitizedDesc || sanitizedDesc.length < 20) {
        errors.push({
          field: "description",
          message: "Popis musí obsahovať aspoň 20 znakov",
        });
      }
      if (sanitizedDesc.length > 5000) {
        errors.push({
          field: "description",
          message: "Popis môže obsahovať maximálne 5000 znakov",
        });
      }
    }

    // Validate price
    if (propertyData.price !== undefined) {
      if (
        typeof propertyData.price !== "number" ||
        !Number.isFinite(propertyData.price)
      ) {
        errors.push({
          field: "price",
          message: "Cena musí byť platné číslo",
        });
      } else if (propertyData.price <= 0) {
        errors.push({ field: "price", message: "Cena musí byť väčšia ako 0" });
      } else if (propertyData.price > 10000000) {
        errors.push({
          field: "price",
          message: "Cena nemôže presiahnuť 10,000,000 €",
        });
      }
    }

    // Validate area
    if (propertyData.area_total !== undefined) {
      if (
        typeof propertyData.area_total !== "number" ||
        !Number.isFinite(propertyData.area_total)
      ) {
        errors.push({
          field: "area_total",
          message: "Celková plocha musí byť platné číslo",
        });
      } else if (propertyData.area_total <= 0) {
        errors.push({
          field: "area_total",
          message: "Celková plocha musí byť väčšia ako 0",
        });
      } else if (propertyData.area_total > 10000) {
        errors.push({
          field: "area_total",
          message: "Celková plocha nemôže presiahnuť 10,000 m²",
        });
      }
    }

    // Validate living area consistency
    if (
      propertyData.area_living !== undefined &&
      propertyData.area_total !== undefined
    ) {
      if (propertyData.area_living > propertyData.area_total) {
        errors.push({
          field: "area_living",
          message: "Obytná plocha nemôže presiahnuť celkovú plochu",
        });
      }
    }

    // Validate floor consistency
    if (
      propertyData.floor !== undefined &&
      propertyData.total_floors !== undefined
    ) {
      if (propertyData.floor > propertyData.total_floors) {
        errors.push({
          field: "floor",
          message: "Poschodie nemôže presiahnuť celkový počet poschodí",
        });
      }
    }

    // Validate building year
    if (propertyData.building_year !== undefined) {
      const currentYear = new Date().getFullYear();
      if (
        propertyData.building_year < 1800 ||
        propertyData.building_year > currentYear + 5
      ) {
        errors.push({
          field: "building_year",
          message: `Rok výstavby musí byť medzi 1800 a ${currentYear + 5}`,
        });
      }
    }

    // Validate coordinates for Slovakia
    if (
      propertyData.latitude !== undefined ||
      propertyData.longitude !== undefined
    ) {
      if (propertyData.latitude !== undefined) {
        if (propertyData.latitude < 47.7 || propertyData.latitude > 49.6) {
          errors.push({
            field: "latitude",
            message: "Zemepisná šírka musí byť v rámci Slovenska (47.7-49.6°)",
          });
        }
      }
      if (propertyData.longitude !== undefined) {
        if (propertyData.longitude < 16.8 || propertyData.longitude > 22.6) {
          errors.push({
            field: "longitude",
            message: "Zemepisná dĺžka musí byť v rámci Slovenska (16.8-22.6°)",
          });
        }
      }
    }

    // Validate images
    if (propertyData.images !== undefined) {
      if (!Array.isArray(propertyData.images)) {
        errors.push({
          field: "images",
          message: "Neplatný formát obrázkov",
        });
      } else if (propertyData.images.length === 0) {
        errors.push({
          field: "images",
          message: "Je potrebné pridať aspoň jeden obrázok",
        });
      } else if (propertyData.images.length > 20) {
        errors.push({ field: "images", message: "Maximálne 20 obrázkov" });
      }
    }

    // Validate required fields for creation
    if ("property_type" in propertyData && !propertyData.property_type) {
      errors.push({
        field: "property_type",
        message: "Typ nehnuteľnosti je povinný",
      });
    }

    if ("transaction_type" in propertyData && !propertyData.transaction_type) {
      errors.push({
        field: "transaction_type",
        message: "Typ transakcie je povinný",
      });
    }

    if ("region" in propertyData && !propertyData.region) {
      errors.push({ field: "region", message: "Kraj je povinný" });
    }

    if ("city" in propertyData && !propertyData.city) {
      errors.push({ field: "city", message: "Mesto je povinné" });
    }

    return {
      isValid: errors.length === 0,
      errors,
    };
  };

  // Format price in Euro for Slovak market
  const formatPrice = (price: number): string => {
    // Handle invalid or missing price values
    if (price == null || isNaN(price) || price < 0) {
      return "Cena na vyžiadanie";
    }

    return new Intl.NumberFormat("sk-SK", {
      style: "currency",
      currency: "EUR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  // Format area
  const formatArea = (area: number): string => {
    // Handle invalid or missing area values
    if (area == null || isNaN(area) || area <= 0) {
      return "Neznáma rozloha";
    }

    return `${area} м²`;
  };

  // Format date for display
  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString("sk-SK", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  // Check if property is expired
  const isExpired = (property: RealEstateProperty): boolean => {
    return new Date(property.expires_at) < new Date();
  };

  // Get days until expiry
  const getDaysUntilExpiry = (property: RealEstateProperty): number => {
    const expiryDate = new Date(property.expires_at);
    const today = new Date();
    const diffTime = expiryDate.getTime() - today.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  return {
    // CRUD operations
    createProperty,
    getProperty,
    getPropertySimple,
    getProperties,
    getUserProperties,
    updateProperty,
    deleteProperty,

    // Real estate specific methods
    getPropertiesByType,
    getPropertiesInArea,
    getPropertiesWithinRadius,
    getSimilarProperties,
    markPropertySold,
    renewProperty,
    calculatePricePerSqm,
    getPropertyStatistics,

    // Validation and formatting
    validatePropertyData,
    formatPrice,
    formatArea,
    formatDate,
    isExpired,
    getDaysUntilExpiry,

    // Error handling utilities
    classifyError,
    handlePropertyError,
    getErrorMessage,
    logError,
    shouldRetry,
    retryOperation,
  };
};
