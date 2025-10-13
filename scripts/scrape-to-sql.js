#!/usr/bin/env node

import puppeteer from "puppeteer";
import fs from "fs";

// Function to scrape bazos.sk reality listings
async function scrapeBazosReality() {
  console.log("🚀 Starting bazos.sk reality scraper...");

  const browser = await puppeteer.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  try {
    const page = await browser.newPage();

    // Set user agent to avoid blocking
    await page.setUserAgent(
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
    );

    const baseUrl =
      "https://reality.bazos.sk/predam/byt/?hledat=&rubriky=reality&hlokalita=81101&humkreis=10&cenaod=&cenado=&order=&crp=&kitx=ano";

    console.log("📄 Loading page:", baseUrl);
    await page.goto(baseUrl, { waitUntil: "networkidle2" });

    // Wait for listings to load
    await page.waitForSelector(".inzeraty", { timeout: 10000 });

    console.log("🔍 Extracting listings...");

    // Extract listing data
    const listings = await page.evaluate(() => {
      const ads = [];
      const listingElements = document.querySelectorAll(".inzeraty tbody tr");

      listingElements.forEach((row, index) => {
        try {
          // Skip header rows and ads
          if (
            row.querySelector(".inzeratynadpis") ||
            row.querySelector(".inzeratyreklama")
          ) {
            return;
          }

          const titleElement = row.querySelector(".nadpis a");
          const priceElement = row.querySelector(".cena");
          const locationElement = row.querySelector(".lokalita");
          const descElement = row.querySelector(".popis");
          const imageElement = row.querySelector("img");

          if (titleElement && priceElement) {
            const title = titleElement.textContent.trim();
            const priceText = priceElement.textContent.trim();
            const location = locationElement
              ? locationElement.textContent.trim()
              : "Bratislava, Bratislavský kraj";
            const description = descElement
              ? descElement.textContent.trim()
              : "";
            const imageUrl = imageElement ? imageElement.src : null;

            // Parse price
            let price = 0;
            const priceMatch = priceText.match(/(\d+(?:\s*\d+)*)/);
            if (priceMatch) {
              price = parseInt(priceMatch[1].replace(/\s/g, ""));
            }

            // Skip if no valid price or title
            if (price > 0 && title.length > 10) {
              ads.push({
                title: title,
                description:
                  description ||
                  `Predám ${title.toLowerCase()}. Viac informácií na požiadanie.`,
                price: price,
                location: location,
                imageUrl: imageUrl,
                category: "nehnutelnosti",
              });
            }
          }
        } catch (error) {
          console.log("Error processing listing:", error.message);
        }
      });

      return ads;
    });

    console.log(`✅ Extracted ${listings.length} listings`);
    return listings;
  } catch (error) {
    console.error("Error scraping:", error);
    return [];
  } finally {
    await browser.close();
  }
}

// Function to generate SQL from scraped data
function generateSQL(listings) {
  let sql = `-- Scraped real estate listings from bazos.sk
-- Generated on ${new Date().toISOString()}
-- Total listings: ${listings.length}

-- Insert scraped ads using existing user (replace with your user ID)
DO $$
DECLARE
    test_user_id UUID;
BEGIN
    -- Get the first existing user
    SELECT id INTO test_user_id FROM public.profiles LIMIT 1;
    
    IF test_user_id IS NULL THEN
        RAISE NOTICE 'No existing users found. Please sign up through the website first.';
        RETURN;
    END IF;
    
    RAISE NOTICE 'Using user ID: % for scraped listings', test_user_id;
    
    -- Insert scraped advertisements
    INSERT INTO public.ads (title, description, price, category, location, images, user_id, status, created_at, updated_at) VALUES\n`;

  const values = listings
    .map((listing, index) => {
      const title = listing.title.replace(/'/g, "''").substring(0, 200);
      const description = (
        listing.description ||
        `Predám ${listing.title}. Kontaktujte ma pre viac informácií.`
      )
        .replace(/'/g, "''")
        .substring(0, 1000);
      const location = listing.location.replace(/'/g, "''");
      const imageUrl =
        listing.imageUrl ||
        `https://picsum.photos/800/600?random=${index + 200}`;

      return `        (
            '${title}',
            '${description}',
            ${listing.price}.00,
            'nehnutelnosti',
            '${location}',
            ARRAY['${imageUrl}'],
            test_user_id,
            'ACTIVE',
            NOW(),
            NOW()
        )`;
    })
    .join(",\n");

  sql += values;
  sql += `;\n\n    RAISE NOTICE 'Successfully inserted % scraped real estate listings!', ${listings.length};\n    
END $$;`;

  return sql;
}

// Main function
async function main() {
  console.log("🏠 Bazos.sk Reality Scraper to SQL");
  console.log("===================================");

  try {
    // Scrape listings
    const listings = await scrapeBazosReality();

    if (listings.length === 0) {
      console.log("❌ No listings found");
      return;
    }

    console.log(`\n📊 Processing ${listings.length} listings...`);

    // Generate SQL
    const sql = generateSQL(listings);

    // Write to file
    const filename = `scripts/scraped-reality-${Date.now()}.sql`;
    fs.writeFileSync(filename, sql);

    console.log(`\n✅ SQL file generated: ${filename}`);
    console.log(
      `📄 Contains ${listings.length} real estate listings from bazos.sk`
    );
    console.log("\n🚀 To use:");
    console.log("1. Sign up for an account on your website");
    console.log("2. Open Supabase SQL Editor");
    console.log(`3. Copy and paste contents of ${filename}`);
    console.log("4. Run the script");

    // Show sample of scraped data
    console.log("\n📋 Sample listings:");
    listings.slice(0, 3).forEach((listing, index) => {
      console.log(
        `${index + 1}. ${listing.title} - €${listing.price.toLocaleString()}`
      );
      console.log(`   📍 ${listing.location}`);
    });
  } catch (error) {
    console.error("❌ Scraping failed:", error);
  }
}

// Run the scraper
main().catch(console.error);
