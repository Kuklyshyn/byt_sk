// Property Validation Rules and Constants
import type {
  PropertySubtype,
  EnergyEfficiency,
  BalconyType,
  ParkingType,
  EnhancedPropertyCondition,
  PropertyValidationRules,
  PropertyLabels,
  PropertySubtypeLabels,
} from "./index";

// Validation Rules
export const propertyValidationRules: PropertyValidationRules = {
  property_subtype: {
    required: false,
    validValues: [
      "studio",
      "1-room",
      "2-room",
      "3-room",
      "4-room",
      "5-room",
      "6-room",
      "penthouse",
      "duplex",
      "loft",
      "family_house",
      "villa",
      "townhouse",
      "cottage",
      "farmhouse",
      "office",
      "retail",
      "warehouse",
      "industrial",
    ],
  },
  construction_year: {
    required: false,
    min: 1800,
    max: new Date().getFullYear() + 10,
  },
  energy_efficiency: {
    required: false,
    validValues: ["A++", "A+", "A", "B", "C", "D", "E", "F", "G"],
  },
  balcony_type: {
    required: false,
    validValues: [
      "balcony",
      "loggia",
      "terrace",
      "french_balcony",
      "winter_garden",
    ],
  },
  parking_type: {
    required: false,
    validValues: ["garage", "underground", "surface", "street", "covered"],
  },
  property_condition: {
    required: false,
    validValues: [
      "excellent",
      "very_good",
      "good",
      "satisfactory",
      "needs_renovation",
      "under_construction",
      "project",
      "demolished",
    ],
  },
};

// Slovak Language Labels
export const propertyLabels: PropertyLabels = {
  sk: {
    property_subtype: "Typ nehnuteľnosti",
    is_new_building: "Novostavba",
    construction_year: "Rok výstavby",
    energy_efficiency: "Energetická efektívnosť",
    has_balcony: "Balkón/Lodžia",
    balcony_type: "Typ balkónu",
    has_parking: "Parkovanie",
    parking_type: "Typ parkovania",
    property_condition: "Stav nehnuteľnosti",
  },
  en: {
    property_subtype: "Property Subtype",
    is_new_building: "New Building",
    construction_year: "Construction Year",
    energy_efficiency: "Energy Efficiency",
    has_balcony: "Balcony/Loggia",
    balcony_type: "Balcony Type",
    has_parking: "Parking",
    parking_type: "Parking Type",
    property_condition: "Property Condition",
  },
};

// Property Subtype Labels for Slovak Market
export const propertySubtypeLabels: PropertySubtypeLabels = {
  studio: { sk: "Štúdio", en: "Studio" },
  "1-room": { sk: "1-izbový", en: "1-room" },
  "2-room": { sk: "2-izbový", en: "2-room" },
  "3-room": { sk: "3-izbový", en: "3-room" },
  "4-room": { sk: "4-izbový", en: "4-room" },
  "5-room": { sk: "5-izbový", en: "5-room" },
  "6-room": { sk: "6+ izbový", en: "6+ room" },
  penthouse: { sk: "Penthouse", en: "Penthouse" },
  duplex: { sk: "Duplex", en: "Duplex" },
  loft: { sk: "Loft", en: "Loft" },
  family_house: { sk: "Rodinný dom", en: "Family House" },
  villa: { sk: "Vila", en: "Villa" },
  townhouse: { sk: "Radový dom", en: "Townhouse" },
  cottage: { sk: "Chata", en: "Cottage" },
  farmhouse: { sk: "Vidiecky dom", en: "Farmhouse" },
  office: { sk: "Kancelária", en: "Office" },
  retail: { sk: "Obchod", en: "Retail" },
  warehouse: { sk: "Sklad", en: "Warehouse" },
  industrial: { sk: "Priemyselný objekt", en: "Industrial" },
};

// Energy Efficiency Labels
export const energyEfficiencyLabels: Record<
  EnergyEfficiency,
  { sk: string; en: string }
> = {
  "A++": { sk: "A++ (Najvyššia)", en: "A++ (Highest)" },
  "A+": { sk: "A+ (Veľmi vysoká)", en: "A+ (Very High)" },
  A: { sk: "A (Vysoká)", en: "A (High)" },
  B: { sk: "B (Dobrá)", en: "B (Good)" },
  C: { sk: "C (Priemerná)", en: "C (Average)" },
  D: { sk: "D (Nižšia)", en: "D (Below Average)" },
  E: { sk: "E (Nízka)", en: "E (Low)" },
  F: { sk: "F (Veľmi nízka)", en: "F (Very Low)" },
  G: { sk: "G (Najnižšia)", en: "G (Lowest)" },
};

// Balcony Type Labels
export const balconyTypeLabels: Record<
  BalconyType,
  { sk: string; en: string }
> = {
  balcony: { sk: "Balkón", en: "Balcony" },
  loggia: { sk: "Lodžia", en: "Loggia" },
  terrace: { sk: "Terasa", en: "Terrace" },
  french_balcony: { sk: "Francúzsky balkón", en: "French Balcony" },
  winter_garden: { sk: "Zimná záhrada", en: "Winter Garden" },
};

// Parking Type Labels
export const parkingTypeLabels: Record<
  ParkingType,
  { sk: string; en: string }
> = {
  garage: { sk: "Garáž", en: "Garage" },
  underground: { sk: "Podzemné parkovisko", en: "Underground Parking" },
  surface: { sk: "Povrchové parkovisko", en: "Surface Parking" },
  street: { sk: "Pouličné parkovanie", en: "Street Parking" },
  covered: { sk: "Kryté parkovisko", en: "Covered Parking" },
};

// Property Condition Labels
export const propertyConditionLabels: Record<
  EnhancedPropertyCondition,
  { sk: string; en: string }
> = {
  excellent: { sk: "Výborný", en: "Excellent" },
  very_good: { sk: "Veľmi dobrý", en: "Very Good" },
  good: { sk: "Dobrý", en: "Good" },
  satisfactory: { sk: "Uspokojivý", en: "Satisfactory" },
  needs_renovation: { sk: "Potrebuje rekonštrukciu", en: "Needs Renovation" },
  under_construction: { sk: "Vo výstavbe", en: "Under Construction" },
  project: { sk: "Projekt", en: "Project" },
  demolished: { sk: "Na demolíciu", en: "To be Demolished" },
};

// Validation Functions
export const validateConstructionYear = (year: number): boolean => {
  const currentYear = new Date().getFullYear();
  return year >= 1800 && year <= currentYear + 10;
};

export const validatePropertySubtype = (
  subtype: string,
  propertyType: string
): boolean => {
  const apartmentSubtypes = [
    "studio",
    "1-room",
    "2-room",
    "3-room",
    "4-room",
    "5-room",
    "6-room",
    "penthouse",
    "duplex",
    "loft",
  ];
  const houseSubtypes = [
    "family_house",
    "villa",
    "townhouse",
    "cottage",
    "farmhouse",
  ];
  const commercialSubtypes = ["office", "retail", "warehouse", "industrial"];

  switch (propertyType) {
    case "apartment":
      return apartmentSubtypes.includes(subtype);
    case "house":
      return houseSubtypes.includes(subtype);
    case "commercial":
      return commercialSubtypes.includes(subtype);
    default:
      return propertyValidationRules.property_subtype.validValues.includes(
        subtype as PropertySubtype
      );
  }
};

export const getSubtypesByPropertyType = (
  propertyType: string
): PropertySubtype[] => {
  switch (propertyType) {
    case "apartment":
      return [
        "studio",
        "1-room",
        "2-room",
        "3-room",
        "4-room",
        "5-room",
        "6-room",
        "penthouse",
        "duplex",
        "loft",
      ];
    case "house":
      return ["family_house", "villa", "townhouse", "cottage", "farmhouse"];
    case "commercial":
      return ["office", "retail", "warehouse", "industrial"];
    default:
      return [];
  }
};

// Error Handling Validation Constants and Functions
import type {
  PropertyErrorType,
  NetworkErrorCode,
  DatabaseErrorCode,
  ValidationErrorCode,
} from "./index";

// Error message templates for different languages
export const errorMessageTemplates = {
  sk: {
    [PropertyErrorType.NOT_FOUND]: "Nehnuteľnosť nebola nájdená",
    [PropertyErrorType.NETWORK_ERROR]: "Chyba pripojenia k internetu",
    [PropertyErrorType.DATABASE_ERROR]: "Chyba databázy",
    [PropertyErrorType.PERMISSION_ERROR]: "Nemáte oprávnenie na prístup",
    [PropertyErrorType.VALIDATION_ERROR]: "Neplatné údaje",
    [PropertyErrorType.TIMEOUT_ERROR]: "Časový limit vypršal",
    [PropertyErrorType.RATE_LIMIT_ERROR]: "Príliš veľa požiadaviek",
    [PropertyErrorType.UNKNOWN_ERROR]: "Neočakávaná chyba",
  },
  en: {
    [PropertyErrorType.NOT_FOUND]: "Property not found",
    [PropertyErrorType.NETWORK_ERROR]: "Network connection error",
    [PropertyErrorType.DATABASE_ERROR]: "Database error",
    [PropertyErrorType.PERMISSION_ERROR]: "Access denied",
    [PropertyErrorType.VALIDATION_ERROR]: "Invalid data",
    [PropertyErrorType.TIMEOUT_ERROR]: "Request timeout",
    [PropertyErrorType.RATE_LIMIT_ERROR]: "Too many requests",
    [PropertyErrorType.UNKNOWN_ERROR]: "Unexpected error",
  },
};

// Default retry configuration
export const defaultRetryConfig = {
  maxAttempts: 3,
  baseDelay: 1000, // 1 second
  maxDelay: 10000, // 10 seconds
  backoffMultiplier: 2,
};

// Error codes that should trigger retries
export const retryableErrorCodes: (NetworkErrorCode | DatabaseErrorCode)[] = [
  "NETWORK_TIMEOUT",
  "CONNECTION_REFUSED",
  "CONNECTION_ERROR",
  "QUERY_TIMEOUT",
];

// Error codes that should not trigger retries
export const nonRetryableErrorCodes: (
  | DatabaseErrorCode
  | ValidationErrorCode
)[] = [
  "PGRST116", // Not found
  "PGRST301", // Permission denied
  "INVALID_PROPERTY_ID",
  "MISSING_REQUIRED_FIELD",
  "INVALID_FORMAT",
  "OUT_OF_RANGE",
  "CONSTRAINT_VIOLATION",
];

// Property ID validation
export const validatePropertyId = (id: string): boolean => {
  // UUID v4 format validation
  const uuidRegex =
    /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  return uuidRegex.test(id);
};

// Error severity levels
export enum ErrorSeverity {
  LOW = "low",
  MEDIUM = "medium",
  HIGH = "high",
  CRITICAL = "critical",
}

// Map error types to severity levels
export const errorSeverityMap: Record<PropertyErrorType, ErrorSeverity> = {
  [PropertyErrorType.NOT_FOUND]: ErrorSeverity.LOW,
  [PropertyErrorType.NETWORK_ERROR]: ErrorSeverity.MEDIUM,
  [PropertyErrorType.DATABASE_ERROR]: ErrorSeverity.HIGH,
  [PropertyErrorType.PERMISSION_ERROR]: ErrorSeverity.MEDIUM,
  [PropertyErrorType.VALIDATION_ERROR]: ErrorSeverity.LOW,
  [PropertyErrorType.TIMEOUT_ERROR]: ErrorSeverity.MEDIUM,
  [PropertyErrorType.RATE_LIMIT_ERROR]: ErrorSeverity.MEDIUM,
  [PropertyErrorType.UNKNOWN_ERROR]: ErrorSeverity.HIGH,
};
