# Implementation Plan

- [x] 1. Create database migration for new property attributes

  - Create new migration file that safely adds columns to existing properties table
  - Add proper constraints and validation rules for new fields
  - Create indexes for performance optimization
  - Include rollback procedures for safe deployment
  - _Requirements: 1.1, 2.1, 3.1, 4.1, 7.1, 7.3_

- [x] 2. Update TypeScript interfaces and types

  - [x] 2.1 Add new property subtypes and enums to types/index.ts

    - Define PropertySubtype, EnergyEfficiency, BalconyType, ParkingType enums
    - Create EnhancedRealEstateProperty interface extending existing interface
    - Add validation type definitions for new fields
    - _Requirements: 1.1, 2.1, 3.1, 4.1, 5.1_

  - [x] 2.2 Update PropertyFilters interface with new filter options
    - Add filters for property subtype, construction year, energy efficiency
    - Add boolean filters for balcony and parking features
    - Update validation rules for enhanced filters
    - _Requirements: 6.1, 6.2_

- [ ] 3. Update database composables and API functions

  - [ ] 3.1 Modify useRealEstate composable to handle new fields

    - Update createProperty function to accept new attributes
    - Update updateProperty function with new field validation
    - Modify property queries to include new columns
    - _Requirements: 1.1, 2.1, 3.1, 4.1, 5.1_

  - [ ] 3.2 Update usePropertySearch composable for enhanced filtering
    - Add new filter parameters to search queries
    - Update SQL queries to handle new WHERE conditions
    - Implement proper indexing for search performance
    - _Requirements: 6.1, 6.2, 6.3_

- [x] 4. Update PropertyForm component with new input fields

  - [x] 4.1 Add property subtype selection for apartments

    - Create dropdown with Slovak apartment types (štúdio, 1-izbový, 2-izbový, etc.)
    - Add conditional logic based on property_type selection
    - Implement proper validation and error handling
    - _Requirements: 1.1, 1.2, 1.3_

  - [x] 4.2 Add new building vs secondary housing selection

    - Create radio buttons for "Novostavba" vs "Sekundárne bývanie"
    - Add conditional year fields (rok odovzdania vs rok výstavby)
    - Implement proper validation for year ranges
    - _Requirements: 4.1, 4.2, 4.3, 4.4_

  - [x] 4.3 Add area input fields with proper validation

    - Create separate inputs for total area and living area
    - Add m² unit labels and proper number validation
    - Implement range validation (10-10000 m²)
    - _Requirements: 2.1, 2.2, 2.4, 2.5_

  - [x] 4.4 Add floor selection for apartments

    - Create floor number input with validation (1-50)
    - Add total floors input for building context
    - Show floor information in "X z Y poschodia" format
    - _Requirements: 3.1, 3.2, 3.3, 3.4_

  - [x] 4.5 Add additional property features
    - Create checkboxes for balcony/loggia with type selection
    - Add parking checkbox with type selection (garáž, podzemné, povrchové)
    - Add energy efficiency dropdown (A++ to G)
    - Add property condition selection
    - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5_

- [ ] 5. Update PropertyFilters component with new filter options

  - [ ] 5.1 Add property subtype filter

    - Create multi-select dropdown for apartment types
    - Add conditional display based on property type
    - Implement proper filter state management
    - _Requirements: 6.1, 6.2_

  - [ ] 5.2 Add construction year and building type filters

    - Create year range slider for construction year
    - Add "Len novostavby" checkbox filter
    - Implement proper range validation and display
    - _Requirements: 6.1, 6.2_

  - [ ] 5.3 Add area range filter

    - Create dual-range slider for area filtering
    - Add quick preset buttons (do 50m², 50-100m², nad 100m²)
    - Display current range values with m² units
    - _Requirements: 6.1, 6.2_

  - [ ] 5.4 Add floor range filter for apartments

    - Create floor range inputs with validation
    - Add conditional display only for apartment searches
    - Implement proper range logic and validation
    - _Requirements: 6.1, 6.2_

  - [ ] 5.5 Add feature-based filters
    - Create checkboxes for balcony and parking features
    - Add energy efficiency multi-select filter
    - Add property condition filter options
    - _Requirements: 6.1, 6.2_

- [ ] 6. Update PropertyCard component to display new attributes

  - [ ] 6.1 Add property subtype display in card header

    - Show apartment type (1-izbový, 2-izbový, etc.) prominently
    - Add conditional display logic based on property type
    - Style consistently with existing card design
    - _Requirements: 1.3, 1.4_

  - [ ] 6.2 Add area information display

    - Show total area with m² unit in prominent location
    - Add living area as secondary information for apartments
    - Format numbers properly with Slovak locale
    - _Requirements: 2.4, 2.5_

  - [ ] 6.3 Add floor information for apartments

    - Display floor in "X. poschodie z Y" format
    - Add conditional display only for apartments
    - Style consistently with other property details
    - _Requirements: 3.4, 3.5_

  - [ ] 6.4 Add building type and year indicators

    - Show "Novostavba" badge or construction year
    - Add building type information where relevant
    - Use appropriate styling and icons
    - _Requirements: 4.4, 4.5_

  - [ ] 6.5 Add feature icons for amenities
    - Create icons for balcony, parking, and other features
    - Add hover tooltips with feature details
    - Ensure icons are accessible and properly labeled
    - _Requirements: 5.5_

- [ ] 7. Update PropertyDetails page with comprehensive attribute display

  - [ ] 7.1 Create structured layout for all property attributes

    - Organize attributes into logical sections (Základné info, Budova, Vybavenie)
    - Use consistent styling and spacing throughout
    - Ensure responsive design for mobile devices
    - _Requirements: 1.3, 2.4, 3.4, 4.4, 5.5_

  - [ ] 7.2 Add detailed floor and building information section

    - Show complete floor information with building context
    - Display construction year and building type details
    - Add energy efficiency information if available
    - _Requirements: 3.4, 4.4, 5.4_

  - [ ] 7.3 Create amenities and features section
    - List all available features with proper icons
    - Show parking and balcony details with types
    - Display property condition and other characteristics
    - _Requirements: 5.5_

- [ ] 8. Run database migration and update existing data

  - [ ] 8.1 Execute migration on development database

    - Run new migration file to add columns safely
    - Verify all constraints and indexes are created properly
    - Test rollback procedures to ensure safety
    - _Requirements: 7.1, 7.2, 7.3_

  - [ ] 8.2 Set default values for existing properties
    - Update existing records with appropriate default values
    - Ensure data consistency and integrity after migration
    - Validate that all existing functionality still works
    - _Requirements: 7.2, 7.4, 7.5_

- [ ]\* 9. Create comprehensive test suite for new features

  - [ ]\* 9.1 Write unit tests for new TypeScript interfaces

    - Test validation functions for new property attributes
    - Test filter logic with new parameters
    - Test data transformation and formatting functions
    - _Requirements: 1.2, 2.2, 3.2, 4.2, 5.1_

  - [ ]\* 9.2 Write integration tests for form functionality

    - Test property creation with all new attributes
    - Test form validation and error handling
    - Test conditional field display logic
    - _Requirements: 1.1, 2.1, 3.1, 4.1, 5.1_

  - [ ]\* 9.3 Write end-to-end tests for search and filtering
    - Test complete user journey with new filters
    - Test property display with new attributes
    - Test mobile responsiveness of new components
    - _Requirements: 6.1, 6.2, 6.3, 6.4, 6.5_
