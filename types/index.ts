// Shared types for Real Estate Platform

// Property Types
export type PropertyType =
  | "apartment"
  | "house"
  | "land"
  | "commercial"
  | "garage";
export type TransactionType = "sale" | "rent";
export type PropertyStatus =
  | "active"
  | "sold"
  | "rented"
  | "expired"
  | "deleted";
export type BuildingType =
  | "panel"
  | "brick"
  | "monolith"
  | "wood"
  | "block"
  | "other";
export type PropertyCondition =
  | "new"
  | "excellent"
  | "good"
  | "needs_renovation"
  | "under_construction";

// Enhanced Property Types for detailed categorization
export type PropertySubtype =
  | "studio"
  | "1-room"
  | "2-room"
  | "3-room"
  | "4-room"
  | "5-room"
  | "6-room"
  | "penthouse"
  | "duplex"
  | "loft"
  | "family_house"
  | "villa"
  | "townhouse"
  | "cottage"
  | "farmhouse"
  | "office"
  | "retail"
  | "warehouse"
  | "industrial";

export type EnergyEfficiency =
  | "A++"
  | "A+"
  | "A"
  | "B"
  | "C"
  | "D"
  | "E"
  | "F"
  | "G";

export type BalconyType =
  | "balcony"
  | "loggia"
  | "terrace"
  | "french_balcony"
  | "winter_garden";

export type ParkingType =
  | "garage"
  | "underground"
  | "surface"
  | "street"
  | "covered";

export type EnhancedPropertyCondition =
  | "excellent"
  | "very_good"
  | "good"
  | "satisfactory"
  | "needs_renovation"
  | "under_construction"
  | "project"
  | "demolished";

// Property Features
export type PropertyFeature =
  | "balcony"
  | "loggia"
  | "terrace"
  | "parking"
  | "garage"
  | "elevator"
  | "cellar"
  | "storage"
  | "air_conditioning"
  | "heating_individual"
  | "heating_central"
  | "internet"
  | "cable_tv"
  | "security"
  | "concierge"
  | "playground"
  | "garden"
  | "pool"
  | "gym"
  | "sauna"
  | "fireplace"
  | "furnished"
  | "appliances"
  | "renovation_new"
  | "renovation_euro"
  | "pets_allowed"
  | "smoking_allowed";

// Main Property Interface
export interface RealEstateProperty {
  id: string;
  title: string;
  description: string;
  price: number;
  property_type: PropertyType;
  transaction_type: TransactionType;

  // Location
  region: string;
  city: string;
  district?: string;
  address?: string;
  latitude?: number;
  longitude?: number;

  // Basic characteristics
  area_total: number; // m²
  area_living?: number; // m² (for apartments/houses)
  rooms?: number;
  bedrooms?: number;
  bathrooms?: number;
  floor?: number;
  total_floors?: number;

  // Building info
  building_year?: number;
  building_type?: BuildingType;
  condition?: PropertyCondition;
  heating_type?: string;

  // Enhanced attributes
  property_subtype?: PropertySubtype;
  is_new_building?: boolean;
  construction_year?: number;
  energy_efficiency?: EnergyEfficiency;
  has_balcony?: boolean;
  balcony_type?: BalconyType;
  has_parking?: boolean;
  parking_type?: ParkingType;
  property_condition?: EnhancedPropertyCondition;

  // Features
  features: PropertyFeature[];

  // Media and contact
  images: string[];
  video_url?: string;
  virtual_tour_url?: string;
  contact_phone?: string;

  // System fields
  status: PropertyStatus;
  created_at: string;
  updated_at: string;
  expires_at: string;
  user_id: string;

  // Relations
  user_profile?: UserProfile;
}

// Legacy Advertisement interface for backward compatibility
export interface Advertisement extends RealEstateProperty {
  category: string; // Maps to property_type for backward compatibility
  location: string; // Maps to city for backward compatibility
}

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  phone?: string;
  location?: string;
  picture?: string;
  created_at: string;
  updated_at: string;
}

export interface PropertyCategory {
  id: string;
  name: string;
  name_en: string;
  icon?: string;
  parent_id?: string;
  sort_order: number;
  description?: string;
}

export interface SlovakRegion {
  id: string;
  name: string;
  name_en: string;
  type: "region" | "city" | "district";
  parent_id?: string;
  sort_order: number;
  latitude?: number;
  longitude?: number;
}

export interface PropertyFilters {
  property_type?: PropertyType[];
  transaction_type?: TransactionType;
  region?: string;
  city?: string;
  district?: string;
  location?: string;
  min_price?: number;
  max_price?: number;
  min_area?: number;
  max_area?: number;
  rooms?: number[];
  floor_min?: number;
  floor_max?: number;
  building_year_min?: number;
  building_year_max?: number;
  condition?: PropertyCondition[];
  features?: PropertyFeature[];
  search?: string;
  status?: PropertyStatus;

  // Enhanced filters
  property_subtype?: PropertySubtype[];
  is_new_building?: boolean;
  construction_year_min?: number;
  construction_year_max?: number;
  energy_efficiency?: EnergyEfficiency[];
  has_balcony?: boolean;
  balcony_type?: BalconyType[];
  has_parking?: boolean;
  parking_type?: ParkingType[];
  property_condition?: EnhancedPropertyCondition[];
}

// Legacy AdFilters interface for backward compatibility
export interface AdFilters extends Partial<PropertyFilters> {
  category?: string;
  location?: string;
  minPrice?: number;
  maxPrice?: number;
}

export interface CreatePropertyData {
  title: string;
  description: string;
  price: number;
  property_type: PropertyType;
  transaction_type: TransactionType;

  // Location
  region: string;
  city: string;
  district?: string;
  address?: string;
  latitude?: number;
  longitude?: number;

  // Characteristics
  area_total: number;
  area_living?: number;
  rooms?: number;
  bedrooms?: number;
  bathrooms?: number;
  floor?: number;
  total_floors?: number;

  // Building
  building_year?: number;
  building_type?: BuildingType;
  condition?: PropertyCondition;
  heating_type?: string;

  // Enhanced attributes
  property_subtype?: PropertySubtype;
  is_new_building?: boolean;
  construction_year?: number;
  energy_efficiency?: EnergyEfficiency;
  has_balcony?: boolean;
  balcony_type?: BalconyType;
  has_parking?: boolean;
  parking_type?: ParkingType;
  property_condition?: EnhancedPropertyCondition;

  // Features and media
  features?: PropertyFeature[];
  images: string[];
  video_url?: string;
  virtual_tour_url?: string;
  contact_phone?: string;
}

export interface UpdatePropertyData extends Partial<CreatePropertyData> {
  status?: PropertyStatus;
}

// Legacy interfaces for backward compatibility
export interface CreateAdData extends Partial<CreatePropertyData> {
  category: string; // Maps to property_type
  location: string; // Maps to city
}

export interface UpdateAdData extends Partial<UpdatePropertyData> {
  category?: string;
  location?: string;
  status?: "active" | "sold" | "expired";
}

// Search and utility interfaces
export interface PropertySearchResult {
  properties: RealEstateProperty[];
  total: number;
  hasMore: boolean;
  filters: PropertyFilters;
}

export interface PropertyStatistics {
  property_type: PropertyType;
  avg_price: number;
  avg_price_per_sqm: number;
  min_price: number;
  max_price: number;
  total_count: number;
}

export interface GeoBounds {
  north: number;
  south: number;
  east: number;
  west: number;
}

export interface PropertyWithDistance extends RealEstateProperty {
  distance_km: number;
}

// Validation interfaces
export interface ValidationError {
  field: string;
  message: string;
}

export interface ValidationResult {
  isValid: boolean;
  errors: ValidationError[];
}

// Contact and messaging interfaces
export interface PropertyContact {
  id: string;
  created_at: string;
  buyer_id: string;
  property_id: string;
  message?: string;
}

export interface PropertyMessage {
  id: string;
  created_at: string;
  sender_id: string;
  recipient_id: string;
  property_id?: string;
  subject?: string;
  content: string;
  read_at?: string;
  replied_at?: string;
}

// Enhanced Property Validation Rules
export interface PropertyValidationRules {
  property_subtype: {
    required: boolean;
    validValues: PropertySubtype[];
  };
  construction_year: {
    required: boolean;
    min: number;
    max: number;
  };
  energy_efficiency: {
    required: boolean;
    validValues: EnergyEfficiency[];
  };
  balcony_type: {
    required: boolean;
    validValues: BalconyType[];
  };
  parking_type: {
    required: boolean;
    validValues: ParkingType[];
  };
  property_condition: {
    required: boolean;
    validValues: EnhancedPropertyCondition[];
  };
}

// Slovak Language Labels for UI
export interface PropertyLabels {
  sk: {
    property_subtype: string;
    is_new_building: string;
    construction_year: string;
    energy_efficiency: string;
    has_balcony: string;
    balcony_type: string;
    has_parking: string;
    parking_type: string;
    property_condition: string;
  };
  en: {
    property_subtype: string;
    is_new_building: string;
    construction_year: string;
    energy_efficiency: string;
    has_balcony: string;
    balcony_type: string;
    has_parking: string;
    parking_type: string;
    property_condition: string;
  };
}

// Property Subtype Labels for Slovak Market
export interface PropertySubtypeLabels {
  [key in PropertySubtype]: {
    sk: string;
    en: string;
  };
}

// Enhanced Property with all new attributes
export interface EnhancedRealEstateProperty extends RealEstateProperty {
  // All enhanced attributes are already included in RealEstateProperty
  // This interface exists for explicit typing when all enhanced features are required
}

// Error Handling Types and Interfaces

export enum PropertyErrorType {
  NOT_FOUND = "not_found",
  NETWORK_ERROR = "network_error",
  DATABASE_ERROR = "database_error",
  PERMISSION_ERROR = "permission_error",
  VALIDATION_ERROR = "validation_error",
  TIMEOUT_ERROR = "timeout_error",
  RATE_LIMIT_ERROR = "rate_limit_error",
  UNKNOWN_ERROR = "unknown_error",
}

export interface PropertyError {
  type: PropertyErrorType;
  message: string;
  code?: string;
  details?: any;
  timestamp: Date;
  propertyId?: string;
  context?: string;
}

export interface PropertyFetchResult {
  property: RealEstateProperty | null;
  error: PropertyError | null;
  isLoading: boolean;
  retry: () => Promise<void>;
}

export interface EnhancedPropertyResponse {
  property: RealEstateProperty | null;
  userProfile: UserProfile | null;
  similarProperties: RealEstateProperty[];
  errors: PropertyError[];
  metadata: {
    fetchedAt: Date;
    source: string;
    cacheHit: boolean;
  };
}

export interface PropertyErrorLog {
  id: string;
  propertyId: string;
  errorType: PropertyErrorType;
  message: string;
  userAgent?: string;
  referrer?: string;
  userId?: string;
  timestamp: Date;
  resolved: boolean;
}

export interface LoadingState {
  property: boolean;
  similarProperties: boolean;
  images: boolean;
  userProfile: boolean;
}

export interface RetryConfig {
  maxAttempts: number;
  baseDelay: number;
  maxDelay: number;
  backoffMultiplier: number;
}

export interface ErrorHandlingOptions {
  enableRetry: boolean;
  enableLogging: boolean;
  enableCaching: boolean;
  retryConfig: RetryConfig;
}

// Error classification utility types
export type NetworkErrorCode =
  | "NETWORK_TIMEOUT"
  | "CONNECTION_REFUSED"
  | "DNS_ERROR"
  | "OFFLINE";

export type DatabaseErrorCode =
  | "PGRST116" // Supabase not found
  | "PGRST301" // Supabase permission denied
  | "CONNECTION_ERROR"
  | "QUERY_TIMEOUT"
  | "CONSTRAINT_VIOLATION";

export type ValidationErrorCode =
  | "INVALID_PROPERTY_ID"
  | "MISSING_REQUIRED_FIELD"
  | "INVALID_FORMAT"
  | "OUT_OF_RANGE";

// Error context information
export interface ErrorContext {
  propertyId?: string;
  userId?: string;
  userAgent?: string;
  referrer?: string;
  timestamp: Date;
  operation: string;
  additionalData?: Record<string, any>;
}

// Error recovery strategies
export type ErrorRecoveryStrategy =
  | "retry"
  | "fallback"
  | "cache"
  | "redirect"
  | "ignore";

export interface ErrorRecoveryAction {
  strategy: ErrorRecoveryStrategy;
  params?: Record<string, any>;
  message?: string;
}

// Property error handling composable interface
export interface UsePropertyErrorHandling {
  handlePropertyError: (
    error: any,
    propertyId: string,
    context?: string
  ) => PropertyError;
  logError: (error: PropertyError, context: string) => void;
  getErrorMessage: (error: PropertyError) => string;
  shouldRetry: (error: PropertyError) => boolean;
  getRecoveryAction: (error: PropertyError) => ErrorRecoveryAction;
  classifyError: (error: any) => PropertyErrorType;
}
