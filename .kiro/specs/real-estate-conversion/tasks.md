# Implementation Plan

- [x] 1. Create database schema and migration scripts

  - Create SQL migration files for new real estate database structure
  - Set up property categories and Slovak regions reference data
  - Configure Row Level Security (RLS) policies for all tables
  - Create performance indexes for optimal query performance
  - _Requirements: 1.1, 1.2, 6.1, 6.2, 6.3_

- [x] 2. Update TypeScript interfaces and types

  - Create RealEstateProperty interface with all property characteristics
  - Define PropertyFilters interface for advanced search functionality
  - Update existing Advertisement type to extend RealEstateProperty
  - Create PropertyCategory and SlovakRegion interfaces
  - _Requirements: 3.1, 3.2_

- [x] 3. Implement core real estate composables
- [x] 3.1 Create useRealEstate composable

  - Implement CRUD operations for properties (create, read, update, delete)
  - Add real estate specific methods (getPropertiesByType, calculatePricePerSqm)
  - Implement comprehensive validation for property data
  - _Requirements: 3.3, 5.1, 5.2_

- [x] 3.2 Create usePropertyCategories composable

  - Implement methods to fetch property types and categories
  - Add functions for building types, conditions, and features
  - Create category tree building functionality
  - _Requirements: 2.1, 2.2_

- [x] 3.3 Update usePropertySearch composable

  - Implement advanced filtering for real estate properties
  - Add geospatial search capabilities for location-based queries
  - Create search suggestion system for property-specific terms
  - _Requirements: 4.1, 4.2, 4.3_

- [ ]\* 3.4 Write unit tests for composables

  - Test CRUD operations in useRealEstate
  - Test filtering logic in usePropertySearch
  - Test validation functions and error handling
  - _Requirements: 3.1, 3.2, 3.3_

- [x] 4. Update existing components for real estate
- [x] 4.1 Modify AdCard component for property display

  - Update to show property-specific information (area, rooms, type)
  - Add property type icons and transaction type badges
  - Implement price per square meter calculation display
  - _Requirements: 7.1, 7.2_

- [x] 4.2 Update AdForm component for property creation

  - Add property type selection and transaction type options
  - Implement area, rooms, and building characteristics inputs
  - Add location selection with region/city/district hierarchy
  - Create features selection component with checkboxes
  - _Requirements: 5.1, 5.2, 5.3_

- [x] 4.3 Enhance search and filter components

  - Update CategorySelector for property types
  - Modify LocationSelector for Slovak regions and cities
  - Add property-specific filters (area range, rooms, building year)
  - _Requirements: 2.2, 4.1, 4.2_

- [ ]\* 4.4 Write component tests

  - Test property form validation and submission
  - Test search filter interactions and results
  - Test property card display and navigation
  - _Requirements: 7.1, 7.2, 7.3_

- [ ] 5. Create database seed data and migration utilities
- [ ] 5.1 Implement Slovak regions and cities data

  - Create comprehensive list of Slovak regions (kraje) and major cities
  - Add geographic coordinates for location-based features
  - Implement hierarchical structure (region -> city -> district)
  - _Requirements: 6.3, 4.3_

- [x] 5.2 Create property categories and features data

  - Define property types (apartment, house, land, commercial, garage)
  - Create building types, conditions, and heating types
  - Implement comprehensive features list (balcony, parking, elevator, etc.)
  - _Requirements: 2.1, 2.2, 6.3_

- [x] 5.3 Develop data migration scripts

  - Create scripts to export existing ads data
  - Implement transformation logic to map to new property schema
  - Add validation and error handling for data migration
  - _Requirements: 1.3, 6.1_

- [ ]\* 5.4 Write migration tests

  - Test data export and transformation accuracy
  - Validate migrated data integrity and completeness
  - Test rollback procedures for failed migrations
  - _Requirements: 1.3, 6.1_

- [x] 6. Update validation and utility functions
- [x] 6.1 Enhance validation utilities

  - Implement property-specific validation rules (area, price, coordinates)
  - Add Slovak address and phone number validation
  - Create comprehensive error messages in Slovak language
  - _Requirements: 5.1, 5.2_

- [x] 6.2 Update formatting and calculation utilities

  - Implement Euro (EUR) price formatting for Slovak market
  - Add area formatting (square meters) and price per sqm calculations
  - Create property feature display formatting functions
  - _Requirements: 5.2, 7.2_

- [ ]\* 6.3 Write utility function tests

  - Test validation functions with various input scenarios
  - Test formatting functions for different locales and currencies
  - Test calculation accuracy for price per square meter
  - _Requirements: 5.1, 5.2_

- [ ] 7. Configure Supabase project and deployment
- [ ] 7.1 Set up new Supabase project

  - Create new Supabase project for real estate platform
  - Configure authentication settings and providers
  - Set up storage buckets for property images
  - _Requirements: 1.1, 6.1_

- [ ] 7.2 Apply database migrations and policies

  - Execute all migration scripts in correct order
  - Configure Row Level Security policies for data protection
  - Set up database functions and triggers
  - _Requirements: 1.1, 1.2, 6.2_

- [ ] 7.3 Update environment configuration

  - Update Nuxt config with new Supabase project credentials
  - Configure environment variables for production deployment
  - Set up proper CORS and security headers
  - _Requirements: 7.1, 7.3_

- [ ]\* 7.4 Write deployment tests

  - Test database connectivity and authentication
  - Validate all API endpoints functionality
  - Test image upload and storage operations
  - _Requirements: 7.1, 7.2, 7.3_

- [ ] 8. Integration testing and final validation
- [ ] 8.1 Implement end-to-end property workflows

  - Test complete property creation and publication flow
  - Validate property search and filtering functionality
  - Test property editing and status management
  - _Requirements: 7.1, 7.2, 7.3_

- [ ] 8.2 Validate data migration and system integration

  - Test migrated data display and functionality
  - Validate user authentication and permissions
  - Test messaging system with new property structure
  - _Requirements: 1.3, 7.1, 7.2_

- [ ]\* 8.3 Performance and load testing
  - Test database query performance with large datasets
  - Validate frontend performance with many property listings
  - Test search functionality response times
  - _Requirements: 4.1, 4.2, 7.2_
