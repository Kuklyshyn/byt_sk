# Design Document

## Overview

Цей дизайн описує переробку існуючої платформи оголошень Tralo з універсальної системи на спеціалізовану платформу для нерухомості. Основна мета - створити оптимізовану структуру бази даних та адаптувати існуючий код для роботи з характеристиками нерухомості, зберігши при цьому всю існуючу функціональність та UX.

## Architecture

### Database Architecture

Нова архітектура бази даних буде оптимізована для нерухомості з наступними ключовими змінами:

1. **Розширена таблиця оголошень** - додані поля специфічні для нерухомості
2. **Нова система категорій** - категорії адаптовані під типи нерухомості
3. **Покращена геолокація** - підтримка точних координат та районів
4. **Додаткові характеристики** - окрема таблиця для розширених властивостей

### Application Architecture

Існуюча архітектура Nuxt.js залишається незмінною:

- **Frontend**: Vue.js 3 + Nuxt.js 4 + Tailwind CSS
- **Backend**: Supabase (PostgreSQL + Auth + Storage)
- **State Management**: Composables pattern
- **Authentication**: Supabase Auth

## Components and Interfaces

### Core Data Models

#### RealEstateProperty Interface

```typescript
interface RealEstateProperty {
  id: string;
  title: string;
  description: string;
  price: number;
  property_type: "apartment" | "house" | "land" | "commercial" | "garage";
  transaction_type: "sale" | "rent";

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
  building_type?: "panel" | "brick" | "monolith" | "wood" | "other";
  condition?:
    | "new"
    | "excellent"
    | "good"
    | "needs_renovation"
    | "under_construction";

  // Features
  features: string[]; // ['balcony', 'parking', 'elevator', 'cellar', etc.]
  heating_type?: string;

  // Media and contact
  images: string[];
  video_url?: string;
  virtual_tour_url?: string;

  // System fields
  status: "active" | "sold" | "rented" | "expired" | "deleted";
  created_at: string;
  updated_at: string;
  expires_at: string;
  user_id: string;

  // Relations
  user_profile?: UserProfile;
}
```

#### PropertyCategory Interface

```typescript
interface PropertyCategory {
  id: string;
  name: string;
  name_en: string;
  icon: string;
  parent_id?: string;
  sort_order: number;
  description?: string;
}
```

#### PropertyFilters Interface

```typescript
interface PropertyFilters {
  property_type?: string[];
  transaction_type?: "sale" | "rent";
  region?: string;
  city?: string;
  district?: string;
  min_price?: number;
  max_price?: number;
  min_area?: number;
  max_area?: number;
  rooms?: number[];
  floor_min?: number;
  floor_max?: number;
  building_year_min?: number;
  building_year_max?: number;
  condition?: string[];
  features?: string[];
  search?: string;
}
```

### Updated Composables

#### useRealEstate Composable

Розширена версія useAds з методами специфічними для нерухомості:

```typescript
export const useRealEstate = () => {
  // CRUD operations
  const createProperty = async (data: CreatePropertyData) => { ... }
  const getProperty = async (id: string) => { ... }
  const getProperties = async (filters: PropertyFilters) => { ... }
  const updateProperty = async (id: string, data: UpdatePropertyData) => { ... }
  const deleteProperty = async (id: string) => { ... }

  // Real estate specific methods
  const getPropertiesByType = async (type: string) => { ... }
  const getPropertiesInArea = async (bounds: GeoBounds) => { ... }
  const getSimilarProperties = async (propertyId: string) => { ... }
  const calculatePricePerSqm = (property: RealEstateProperty) => { ... }

  // Validation
  const validatePropertyData = (data: Partial<CreatePropertyData>) => { ... }

  return { ... }
}
```

#### usePropertyCategories Composable

```typescript
export const usePropertyCategories = () => {
  const getPropertyTypes = async () => { ... }
  const getTransactionTypes = () => { ... }
  const getBuildingTypes = () => { ... }
  const getConditionTypes = () => { ... }
  const getFeaturesList = () => { ... }

  return { ... }
}
```

#### usePropertySearch Composable

```typescript
export const usePropertySearch = () => {
  const searchProperties = async (filters: PropertyFilters) => { ... }
  const getSearchSuggestions = async (query: string) => { ... }
  const buildPropertySearchUrl = (filters: PropertyFilters) => { ... }
  const parsePropertySearchUrl = (url: string) => { ... }

  return { ... }
}
```

## Data Models

### Database Schema

#### properties table

```sql
CREATE TABLE properties (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  price DECIMAL(12,2) NOT NULL,
  property_type TEXT NOT NULL CHECK (property_type IN ('apartment', 'house', 'land', 'commercial', 'garage')),
  transaction_type TEXT NOT NULL CHECK (transaction_type IN ('sale', 'rent')),

  -- Location
  region TEXT NOT NULL,
  city TEXT NOT NULL,
  district TEXT,
  address TEXT,
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),

  -- Characteristics
  area_total DECIMAL(8,2) NOT NULL,
  area_living DECIMAL(8,2),
  rooms INTEGER,
  bedrooms INTEGER,
  bathrooms INTEGER,
  floor INTEGER,
  total_floors INTEGER,

  -- Building
  building_year INTEGER,
  building_type TEXT,
  condition TEXT,
  heating_type TEXT,

  -- Features (JSON array)
  features JSONB DEFAULT '[]',

  -- Media
  images TEXT[] DEFAULT '{}',
  video_url TEXT,
  virtual_tour_url TEXT,

  -- System
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'sold', 'rented', 'expired', 'deleted')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  expires_at TIMESTAMP WITH TIME ZONE DEFAULT (NOW() + INTERVAL '60 days'),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL
);
```

#### property_categories table

```sql
CREATE TABLE property_categories (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  name_en TEXT NOT NULL,
  icon TEXT,
  parent_id TEXT REFERENCES property_categories(id),
  sort_order INTEGER DEFAULT 0,
  description TEXT
);
```

#### ukrainian_regions table

```sql
CREATE TABLE ukrainian_regions (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  name_en TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('oblast', 'city', 'district')),
  parent_id TEXT REFERENCES ukrainian_regions(id),
  sort_order INTEGER DEFAULT 0,
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8)
);
```

### Indexes and Performance

```sql
-- Performance indexes
CREATE INDEX idx_properties_type ON properties(property_type);
CREATE INDEX idx_properties_transaction ON properties(transaction_type);
CREATE INDEX idx_properties_location ON properties(region, city);
CREATE INDEX idx_properties_price ON properties(price);
CREATE INDEX idx_properties_area ON properties(area_total);
CREATE INDEX idx_properties_rooms ON properties(rooms);
CREATE INDEX idx_properties_created ON properties(created_at DESC);
CREATE INDEX idx_properties_status ON properties(status);
CREATE INDEX idx_properties_user ON properties(user_id);

-- Geospatial index for location-based searches
CREATE INDEX idx_properties_location_gist ON properties USING GIST(
  ll_to_earth(latitude, longitude)
) WHERE latitude IS NOT NULL AND longitude IS NOT NULL;

-- Full-text search index
CREATE INDEX idx_properties_search ON properties USING GIN(
  to_tsvector('ukrainian', title || ' ' || description)
);
```

## Error Handling

### Validation Rules

1. **Property Type Validation**

   - Must be one of predefined types
   - Required field

2. **Area Validation**

   - Total area must be positive
   - Living area cannot exceed total area
   - Minimum area limits by property type

3. **Price Validation**

   - Must be positive
   - Maximum price limits
   - Currency validation (UAH)

4. **Location Validation**

   - Region and city are required
   - Coordinates validation if provided
   - Address format validation

5. **Images Validation**
   - Minimum 1 image required
   - Maximum 20 images
   - File size and format validation

### Error Messages (Ukrainian)

```typescript
const errorMessages = {
  required_field: "Це поле є обов'язковим",
  invalid_property_type: "Невірний тип нерухомості",
  invalid_price: "Ціна повинна бути більше 0",
  invalid_area: "Площа повинна бути більше 0",
  area_mismatch: "Житлова площа не може перевищувати загальну",
  invalid_coordinates: "Невірні координати",
  too_many_images: "Максимум 20 зображень",
  no_images: "Додайте хоча б одне зображення",
};
```

## Testing Strategy

### Unit Tests

1. **Composables Testing**

   - useRealEstate CRUD operations
   - usePropertyCategories data fetching
   - usePropertySearch filtering logic
   - Validation functions

2. **Utility Functions Testing**
   - Price formatting
   - Area calculations
   - Date formatting
   - Coordinate validation

### Integration Tests

1. **Database Operations**

   - Property creation with all fields
   - Complex filtering queries
   - Geospatial searches
   - Full-text search

2. **API Endpoints**
   - Property CRUD operations
   - Search functionality
   - Image upload
   - User permissions

### Component Tests

1. **Property Forms**

   - Form validation
   - Field interactions
   - Image upload
   - Category selection

2. **Search Components**
   - Filter interactions
   - Results display
   - Pagination
   - Map integration

### Performance Tests

1. **Database Performance**

   - Large dataset queries
   - Complex filter combinations
   - Geospatial query performance
   - Index effectiveness

2. **Frontend Performance**
   - Large property lists rendering
   - Image loading optimization
   - Search responsiveness
   - Mobile performance

### Migration Testing

1. **Data Migration**

   - Existing data preservation
   - Category mapping
   - User data integrity
   - Image URL migration

2. **Backward Compatibility**
   - API compatibility
   - Frontend functionality
   - User experience consistency
   - Performance comparison

## Implementation Considerations

### Migration Strategy

1. **Phase 1: Database Setup**

   - Create new Supabase project
   - Run migration scripts
   - Set up RLS policies
   - Import reference data

2. **Phase 2: Backend Updates**

   - Update TypeScript interfaces
   - Modify composables
   - Update validation logic
   - Test API endpoints

3. **Phase 3: Frontend Adaptation**

   - Update forms and components
   - Modify search functionality
   - Update category displays
   - Test user flows

4. **Phase 4: Data Migration**
   - Export existing data
   - Transform to new schema
   - Import to new database
   - Verify data integrity

### Deployment Strategy

1. **Environment Setup**

   - New Supabase project configuration
   - Environment variables update
   - DNS and domain setup
   - SSL certificate configuration

2. **Testing Environment**

   - Staging deployment
   - Data migration testing
   - User acceptance testing
   - Performance validation

3. **Production Deployment**
   - Blue-green deployment
   - Database migration
   - DNS switchover
   - Monitoring setup

### Monitoring and Analytics

1. **Performance Monitoring**

   - Database query performance
   - API response times
   - Frontend loading times
   - Error tracking

2. **Business Analytics**
   - Property listing metrics
   - Search behavior analysis
   - User engagement tracking
   - Conversion funnel analysis
