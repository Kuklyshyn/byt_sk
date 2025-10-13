#!/usr/bin/env node

import puppeteer from "puppeteer";
import { createClient } from "@supabase/supabase-js";
import { config } from "dotenv";

// Load environment variables
config();

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error("Missing Supabase credentials");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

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

    // Process and clean the data
    const processedListings = listings.map((listing, index) => ({
      title: listing.title.substring(0, 200), // Limit title length
      description:
        listing.description.substring(0, 1000) ||
        `Predám ${listing.title}. Kontaktujte ma pre viac informácií.`,
      price: listing.price,
      category: "nehnutelnosti",
      location: listing.location || "Bratislava, Bratislavský kraj",
      images: listing.imageUrl
        ? [listing.imageUrl]
        : ["https://picsum.photos/800/600?random=" + (index + 100)],
      user_email: `reality.${index + 1}@bazos.sk`,
      user_name: `Reality ${index + 1}`,
    }));

    return processedListings;
  } catch (error) {
    console.error("Error scraping:", error);
    return [];
  } finally {
    await browser.close();
  }
}

// Function to create or get user
async function createOrGetUser(email, name) {
  // Check if user exists
  let { data: existingUser, error: selectError } = await supabase
    .from("profiles")
    .select("*")
    .eq("email", email)
    .maybeSingle();

  if (existingUser) {
    return existingUser.id;
  }

  try {
    // Generate a UUID using crypto.randomUUID()
    const userId = crypto.randomUUID();

    const { data: newUser, error } = await supabase
      .from("profiles")
      .insert({
        id: userId,
        email: email,
        name: name,
      })
      .select()
      .single();

    if (error) {
      console.error("Error creating user:", error);
      return null;
    }

    console.log(`👤 Created user: ${name}`);
    return newUser.id;
  } catch (error) {
    console.error("Error in createOrGetUser:", error);
    return null;
  }
}

// Function to create advertisement
async function createAd(adData) {
  try {
    // Create or get user
    const userId = await createOrGetUser(adData.user_email, adData.user_name);

    if (!userId) {
      console.error("Failed to create/get user for ad:", adData.title);
      return null;
    }

    // Create advertisement
    const { data: ad, error } = await supabase
      .from("ads")
      .insert({
        title: adData.title,
        description: adData.description,
        price: adData.price,
        category: adData.category,
        location: adData.location,
        images: adData.images || [],
        user_id: userId,
        status: "ACTIVE",
      })
      .select()
      .single();

    if (error) {
      console.error("Error creating ad:", error);
      return null;
    }

    console.log(`✅ Created ad: ${adData.title.substring(0, 50)}...`);
    return ad;
  } catch (error) {
    console.error("Error in createAd:", error);
    return null;
  }
}

// Main function
async function main() {
  console.log("🏠 Bazos.sk Reality Scraper");
  console.log("============================");

  try {
    // Scrape listings
    const listings = await scrapeBazosReality();

    if (listings.length === 0) {
      console.log("❌ No listings found");
      return;
    }

    console.log(`\n📊 Processing ${listings.length} listings...`);

    let successCount = 0;
    let errorCount = 0;

    // Create ads in database
    for (let i = 0; i < listings.length; i++) {
      const listing = listings[i];
      console.log(
        `\n📝 Creating ad ${i + 1}/${
          listings.length
        }: ${listing.title.substring(0, 50)}...`
      );

      const result = await createAd(listing);

      if (result) {
        successCount++;
      } else {
        errorCount++;
      }

      // Small delay to avoid overwhelming the database
      await new Promise((resolve) => setTimeout(resolve, 200));
    }

    console.log("\n🎉 Scraping completed!");
    console.log(`✅ Successfully created: ${successCount} ads`);
    console.log(`❌ Failed to create: ${errorCount} ads`);
    console.log(
      `📈 Success rate: ${((successCount / listings.length) * 100).toFixed(1)}%`
    );
  } catch (error) {
    console.error("❌ Scraping failed:", error);
  }
}

// Run the scraper
if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch(console.error);
}

export { scrapeBazosReality, main };
