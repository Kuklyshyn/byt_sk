#!/usr/bin/env node

/**
 * Data Migration Script for Real Estate Platform
 *
 * This script migrates existing ads data to the new real estate property structure.
 * It transforms the old generic ads format to the new property-specific format.
 */

import { createClient } from "@supabase/supabase-js";
import { config } from "dotenv";

// Load environment variables
config();

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey =
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error("❌ Missing Supabase credentials in environment variables");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

// Migration configuration
const BATCH_SIZE = 50;
const DRY_RUN = process.argv.includes("--dry-run");

console.log(`🚀 Starting data migration ${DRY_RUN ? "(DRY RUN)" : ""}`);

/**
 * Map old category to new property type
 */
function mapCategoryToPropertyType(category) {
  const categoryMap = {
    nehnutelnosti: "apartment",
    byty: "apartment",
    domy: "house",
    pozemky: "land",
    kancelarie: "commercial",
    obchody: "commercial",
    garaze: "garage",
    garaz: "garage",
  };

  const normalizedCategory = category.toLowerCase();

  // Try exact match first
  if (categoryMap[normalizedCategory]) {
    return categoryMap[normalizedCategory];
  }

  // Try partial matches
  for (const [key, value] of Object.entries(categoryMap)) {
    if (normalizedCategory.includes(key) || key.includes(normalizedCategory)) {
      return value;
    }
  }

  // Default to apartment for real estate
  return "apartment";
}

/**
 * Determine transaction type from title and description
 */
function determineTransactionType(title, description) {
  const text = `${title} ${description}`.toLowerCase();

  if (
    text.includes("prenájom") ||
    text.includes("prenajom") ||
    text.includes("rent")
  ) {
    return "rent";
  }

  return "sale"; // Default to sale
}

/**
 * Extract area from title or description
 */
function extractArea(title, description) {
  const text = `${title} ${description}`;

  // Look for patterns like "50m2", "50 m²", "50m²", "50 m2"
  const areaMatch = text.match(/(\d+(?:\.\d+)?)\s*m[²2]/i);

  if (areaMatch) {
    const area = parseFloat(areaMatch[1]);
    return area > 0 && area < 10000 ? area : null;
  }

  return null;
}

/**
 * Extract number of rooms from title or description
 */
function extractRooms(title, description) {
  const text = `${title} ${description}`.toLowerCase();

  // Look for patterns like "3-izbový", "3 izbový", "3-room", "3 rooms"
  const roomMatch = text.match(/(\d+)[-\s]?izbov[ýá]|(\d+)[-\s]?room/i);

  if (roomMatch) {
    const rooms = parseInt(roomMatch[1] || roomMatch[2]);
    return rooms > 0 && rooms <= 10 ? rooms : null;
  }

  return null;
}

/**
 * Extract floor from title or description
 */
function extractFloor(title, description) {
  const text = `${title} ${description}`.toLowerCase();

  // Look for patterns like "3. poschodie", "3.p.", "floor 3"
  const floorMatch = text.match(/(\d+)\.?\s*(?:poschodie|p\.|floor)/i);

  if (floorMatch) {
    const floor = parseInt(floorMatch[1]);
    return floor >= 0 && floor <= 50 ? floor : null;
  }

  return null;
}

/**
 * Map Slovak location to region/city structure
 */
function mapLocation(location) {
  const locationMap = {
    bratislava: { region: "bratislava-region", city: "bratislava" },
    košice: { region: "kosice-region", city: "kosice" },
    prešov: { region: "presov-region", city: "presov" },
    žilina: { region: "zilina-region", city: "zilina" },
    "banská bystrica": {
      region: "banska-bystrica-region",
      city: "banska-bystrica",
    },
    nitra: { region: "nitra-region", city: "nitra" },
    trnava: { region: "trnava-region", city: "trnava" },
    trenčín: { region: "trencin-region", city: "trencin" },
    martin: { region: "zilina-region", city: "martin" },
    poprad: { region: "presov-region", city: "poprad" },
  };

  const normalizedLocation = location.toLowerCase();

  // Try exact match first
  if (locationMap[normalizedLocation]) {
    return locationMap[normalizedLocation];
  }

  // Try partial matches
  for (const [key, value] of Object.entries(locationMap)) {
    if (normalizedLocation.includes(key) || key.includes(normalizedLocation)) {
      return value;
    }
  }

  // Default to Bratislava region
  return { region: "bratislava-region", city: "bratislava" };
}

/**
 * Extract features from description
 */
function extractFeatures(description) {
  const features = [];
  const text = description.toLowerCase();

  const featureMap = {
    balkón: "balcony",
    balkon: "balcony",
    lodžia: "loggia",
    terasa: "terrace",
    parkovanie: "parking",
    garáž: "garage",
    garaz: "garage",
    výťah: "elevator",
    vytah: "elevator",
    pivnica: "cellar",
    klimatizácia: "air_conditioning",
    klimatizacia: "air_conditioning",
    záhrada: "garden",
    zahrada: "garden",
    zariadený: "furnished",
    zariadeny: "furnished",
    krb: "fireplace",
  };

  for (const [keyword, feature] of Object.entries(featureMap)) {
    if (text.includes(keyword)) {
      features.push(feature);
    }
  }

  return features;
}

/**
 * Transform old ad to new property format
 */
function transformAdToProperty(ad) {
  const location = mapLocation(ad.location || "");
  const area = extractArea(ad.title, ad.description);

  return {
    id: ad.id,
    title: ad.title,
    description: ad.description,
    price: ad.price,
    property_type: mapCategoryToPropertyType(ad.category || ""),
    transaction_type: determineTransactionType(ad.title, ad.description),

    // Location
    region: location.region,
    city: location.city,
    district: null,
    address: null,
    latitude: null,
    longitude: null,

    // Characteristics
    area_total: area || 50, // Default to 50m² if not found
    area_living: null,
    rooms: extractRooms(ad.title, ad.description),
    bedrooms: null,
    bathrooms: null,
    floor: extractFloor(ad.title, ad.description),
    total_floors: null,

    // Building info
    building_year: null,
    building_type: null,
    condition: null,
    heating_type: null,

    // Features
    features: extractFeatures(ad.description),

    // Media and contact
    images: ad.images || [],
    video_url: null,
    virtual_tour_url: null,
    contact_phone: ad.contact_phone,

    // System fields
    status:
      ad.status === "ACTIVE"
        ? "active"
        : ad.status === "SOLD"
        ? "sold"
        : ad.status === "EXPIRED"
        ? "expired"
        : "active",
    created_at: ad.created_at,
    updated_at: ad.updated_at,
    expires_at:
      ad.expires_at ||
      new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString(),
    user_id: ad.user_id,
  };
}

/**
 * Migrate ads in batches
 */
async function migrateAds() {
  let offset = 0;
  let totalMigrated = 0;
  let totalErrors = 0;

  console.log("📊 Starting ads migration...");

  while (true) {
    try {
      // Fetch batch of ads
      const { data: ads, error: fetchError } = await supabase
        .from("ads")
        .select("*")
        .range(offset, offset + BATCH_SIZE - 1)
        .order("created_at", { ascending: true });

      if (fetchError) {
        console.error("❌ Error fetching ads:", fetchError);
        break;
      }

      if (!ads || ads.length === 0) {
        console.log("✅ No more ads to migrate");
        break;
      }

      console.log(`📦 Processing batch: ${offset + 1}-${offset + ads.length}`);

      // Transform ads to properties
      const properties = ads
        .map((ad) => {
          try {
            return transformAdToProperty(ad);
          } catch (error) {
            console.error(`❌ Error transforming ad ${ad.id}:`, error);
            totalErrors++;
            return null;
          }
        })
        .filter(Boolean);

      if (properties.length === 0) {
        console.log("⚠️  No valid properties in this batch");
        offset += BATCH_SIZE;
        continue;
      }

      if (!DRY_RUN) {
        // Insert properties
        const { error: insertError } = await supabase
          .from("properties")
          .upsert(properties, { onConflict: "id" });

        if (insertError) {
          console.error("❌ Error inserting properties:", insertError);
          totalErrors += properties.length;
        } else {
          totalMigrated += properties.length;
          console.log(`✅ Migrated ${properties.length} properties`);
        }
      } else {
        console.log(
          `🔍 DRY RUN: Would migrate ${properties.length} properties`
        );
        totalMigrated += properties.length;
      }

      offset += BATCH_SIZE;

      // Small delay to avoid overwhelming the database
      await new Promise((resolve) => setTimeout(resolve, 100));
    } catch (error) {
      console.error("❌ Unexpected error in migration batch:", error);
      break;
    }
  }

  return { totalMigrated, totalErrors };
}

/**
 * Validate migration results
 */
async function validateMigration() {
  console.log("🔍 Validating migration results...");

  try {
    // Count original ads
    const { count: adsCount, error: adsError } = await supabase
      .from("ads")
      .select("*", { count: "exact", head: true });

    if (adsError) {
      console.error("❌ Error counting ads:", adsError);
      return;
    }

    // Count migrated properties
    const { count: propertiesCount, error: propertiesError } = await supabase
      .from("properties")
      .select("*", { count: "exact", head: true });

    if (propertiesError) {
      console.error("❌ Error counting properties:", propertiesError);
      return;
    }

    console.log(`📊 Original ads: ${adsCount}`);
    console.log(`📊 Migrated properties: ${propertiesCount}`);

    if (propertiesCount >= adsCount * 0.9) {
      // Allow for some failed migrations
      console.log("✅ Migration validation passed");
    } else {
      console.log(
        "⚠️  Migration validation warning: significant data loss detected"
      );
    }
  } catch (error) {
    console.error("❌ Error validating migration:", error);
  }
}

/**
 * Main migration function
 */
async function main() {
  try {
    console.log("🏠 Real Estate Data Migration Tool");
    console.log("=====================================");

    if (DRY_RUN) {
      console.log("🔍 Running in DRY RUN mode - no data will be modified");
    }

    // Check database connection
    const { data, error } = await supabase
      .from("ads")
      .select("count", { count: "exact", head: true });
    if (error) {
      console.error("❌ Database connection failed:", error);
      process.exit(1);
    }

    console.log(`📊 Found ${data} ads to migrate`);

    // Run migration
    const { totalMigrated, totalErrors } = await migrateAds();

    console.log("\n📈 Migration Summary:");
    console.log(`✅ Successfully migrated: ${totalMigrated}`);
    console.log(`❌ Errors: ${totalErrors}`);

    if (!DRY_RUN && totalMigrated > 0) {
      await validateMigration();
    }

    console.log("\n🎉 Migration completed!");
  } catch (error) {
    console.error("❌ Migration failed:", error);
    process.exit(1);
  }
}

// Run migration
main();
