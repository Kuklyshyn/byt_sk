# Data Migration Scripts

This directory contains scripts for migrating data from the old generic ads structure to the new real estate-specific structure.

## Scripts Overview

### 1. export-ads-data.js

Exports existing ads data to JSON format for backup and analysis.

**Usage:**

```bash
npm run export-ads
```

**Features:**

- Exports all ads with user profiles
- Generates comprehensive statistics
- Creates backup file `ads-export.json`
- Shows data distribution by category, location, price ranges

### 2. migrate-to-real-estate.js

Migrates existing ads to the new properties table with real estate-specific fields.

**Usage:**

```bash
# Dry run (preview changes without modifying data)
npm run migrate-to-real-estate:dry-run

# Actual migration
npm run migrate-to-real-estate
```

**Features:**

- Transforms generic ads to property-specific format
- Maps categories to property types (apartment, house, land, etc.)
- Extracts area, rooms, floor from titles/descriptions
- Maps Slovak locations to region/city structure
- Determines transaction type (sale/rent) from content
- Extracts features from descriptions
- Batch processing for large datasets
- Validation and error reporting

## Migration Process

### Step 1: Backup Current Data

```bash
npm run export-ads
```

This creates a complete backup of your current ads data.

### Step 2: Test Migration (Dry Run)

```bash
npm run migrate-to-real-estate:dry-run
```

This shows what would be migrated without making changes.

### Step 3: Run Migration

```bash
npm run migrate-to-real-estate
```

This performs the actual data migration.

## Data Transformation Rules

### Category Mapping

- `nehnutelnosti`, `byty` → `apartment`
- `domy` → `house`
- `pozemky` → `land`
- `kancelarie`, `obchody` → `commercial`
- `garaze`, `garaz` → `garage`

### Transaction Type Detection

- Contains "prenájom", "prenajom", "rent" → `rent`
- Default → `sale`

### Area Extraction

- Patterns: "50m2", "50 m²", "50m²", "50 m2"
- Range: 1-10,000 m²

### Rooms Extraction

- Patterns: "3-izbový", "3 izbový", "3-room"
- Range: 1-10 rooms

### Floor Extraction

- Patterns: "3. poschodie", "3.p.", "floor 3"
- Range: 0-50 floors

### Location Mapping

Maps Slovak cities to region/city structure:

- Bratislava → bratislava-region/bratislava
- Košice → kosice-region/kosice
- etc.

### Feature Extraction

Detects features from descriptions:

- balkón/balkon → balcony
- lodžia → loggia
- parkovanie → parking
- garáž → garage
- výťah → elevator
- etc.

## Environment Variables

Make sure these are set in your `.env` file:

```env
SUPABASE_URL=your_supabase_url
SUPABASE_ANON_KEY=your_anon_key
# Or for service role access:
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

## Error Handling

The migration script includes:

- Batch processing to handle large datasets
- Error logging for failed transformations
- Validation of migration results
- Rollback capabilities (manual)

## Post-Migration Validation

After migration, verify:

1. Property count matches original ads count
2. Critical data (title, price, images) preserved
3. Location mapping worked correctly
4. Property types assigned appropriately

## Troubleshooting

### Common Issues

1. **Database Connection Failed**

   - Check SUPABASE_URL and keys in .env
   - Verify network connectivity

2. **Migration Validation Warning**

   - Review error logs
   - Check for data that couldn't be transformed
   - Consider manual fixes for edge cases

3. **Memory Issues with Large Datasets**
   - Reduce BATCH_SIZE in scripts
   - Run migration in smaller chunks

### Manual Fixes

Some data may require manual review:

- Properties with unusual descriptions
- Non-standard location names
- Complex property types

## Backup and Recovery

Always keep the exported JSON file as backup. To restore:

1. Drop properties table data
2. Restore ads table from backup
3. Re-run migration with fixes

## Performance Tips

- Run during low-traffic periods
- Monitor database performance
- Use service role key for faster access
- Consider temporary indexes for large datasets
