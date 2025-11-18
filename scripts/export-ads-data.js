#!/usr/bin/env node

/**
 * Data Export Script for Real Estate Migration
 *
 * This script exports existing ads data to JSON format for backup
 * and analysis before migration to the new real estate structure.
 */

import { createClient } from "@supabase/supabase-js";
import { writeFileSync } from "fs";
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

const BATCH_SIZE = 100;
const OUTPUT_FILE = "ads-export.json";

/**
 * Export all ads data
 */
async function exportAdsData() {
  let offset = 0;
  let allAds = [];
  let totalExported = 0;

  while (true) {
    try {
      // Fetch batch of ads with user profiles
      const { data: ads, error } = await supabase
        .from("ads")
        .select(
          `
          *,
          profiles:user_id (
            id,
            name,
            email,
            phone,
            location,
            created_at
          )
        `
        )
        .range(offset, offset + BATCH_SIZE - 1)
        .order("created_at", { ascending: true });

      if (error) {
        console.error("❌ Error fetching ads:", error);
        break;
      }

      if (!ads || ads.length === 0) {
        break;
      }

      allAds.push(...ads);
      totalExported += ads.length;
      offset += BATCH_SIZE;

      // Small delay to avoid overwhelming the database
      await new Promise((resolve) => setTimeout(resolve, 50));
    } catch (error) {
      console.error("❌ Unexpected error during export:", error);
      break;
    }
  }

  return { allAds, totalExported };
}

/**
 * Generate export statistics
 */
function generateStatistics(ads) {
  const stats = {
    total: ads.length,
    byCategory: {},
    byStatus: {},
    byLocation: {},
    priceRanges: {
      "0-100": 0,
      "100-500": 0,
      "500-1000": 0,
      "1000-5000": 0,
      "5000+": 0,
    },
    withImages: 0,
    withPhone: 0,
    dateRange: {
      oldest: null,
      newest: null,
    },
  };

  ads.forEach((ad) => {
    // Category statistics
    const category = ad.category || "unknown";
    stats.byCategory[category] = (stats.byCategory[category] || 0) + 1;

    // Status statistics
    const status = ad.status || "unknown";
    stats.byStatus[status] = (stats.byStatus[status] || 0) + 1;

    // Location statistics
    const location = ad.location || "unknown";
    stats.byLocation[location] = (stats.byLocation[location] || 0) + 1;

    // Price ranges
    const price = ad.price || 0;
    if (price < 100) stats.priceRanges["0-100"]++;
    else if (price < 500) stats.priceRanges["100-500"]++;
    else if (price < 1000) stats.priceRanges["500-1000"]++;
    else if (price < 5000) stats.priceRanges["1000-5000"]++;
    else stats.priceRanges["5000+"]++;

    // Features
    if (ad.images && ad.images.length > 0) stats.withImages++;
    if (ad.contact_phone) stats.withPhone++;

    // Date range
    const createdAt = new Date(ad.created_at);
    if (
      !stats.dateRange.oldest ||
      createdAt < new Date(stats.dateRange.oldest)
    ) {
      stats.dateRange.oldest = ad.created_at;
    }
    if (
      !stats.dateRange.newest ||
      createdAt > new Date(stats.dateRange.newest)
    ) {
      stats.dateRange.newest = ad.created_at;
    }
  });

  return stats;
}

/**
 * Main export function
 */
async function main() {
  try {
    // Check database connection
    const { count, error } = await supabase
      .from("ads")
      .select("*", { count: "exact", head: true });

    if (error) {
      console.error("❌ Database connection failed:", error);
      process.exit(1);
    }

    // Export data
    const { allAds, totalExported } = await exportAdsData();

    if (totalExported === 0) {
      return;
    }

    // Generate statistics
    const stats = generateStatistics(allAds);

    // Prepare export data
    const exportData = {
      exportDate: new Date().toISOString(),
      totalRecords: totalExported,
      statistics: stats,
      data: allAds,
    };

    // Write to file
    writeFileSync(OUTPUT_FILE, JSON.stringify(exportData, null, 2));
  } catch (error) {
    console.error("❌ Export failed:", error);
    process.exit(1);
  }
}

// Run export
main();
