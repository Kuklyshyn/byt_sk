// Supabase Edge Function to automatically expire advertisements after 30 days
// This function should be called periodically (e.g., daily via cron job)

import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    // Create Supabase client
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    // Calculate the date 30 days ago
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    console.log(`Checking for ads older than: ${thirtyDaysAgo.toISOString()}`);

    // Find active ads that are older than 30 days
    const { data: expiredAds, error: selectError } = await supabase
      .from("ads")
      .select("id, title, user_id, created_at")
      .eq("status", "ACTIVE")
      .lt("created_at", thirtyDaysAgo.toISOString());

    if (selectError) {
      console.error("Error selecting expired ads:", selectError);
      throw selectError;
    }

    console.log(`Found ${expiredAds?.length || 0} ads to expire`);

    if (!expiredAds || expiredAds.length === 0) {
      return new Response(
        JSON.stringify({
          success: true,
          message: "No ads to expire",
          expiredCount: 0,
        }),
        {
          headers: { ...corsHeaders, "Content-Type": "application/json" },
          status: 200,
        }
      );
    }

    // Update ads status to EXPIRED
    const adIds = expiredAds.map((ad) => ad.id);
    const { error: updateError } = await supabase
      .from("ads")
      .update({
        status: "EXPIRED",
        updated_at: new Date().toISOString(),
      })
      .in("id", adIds);

    if (updateError) {
      console.error("Error updating ads status:", updateError);
      throw updateError;
    }

    // Log the expired ads for monitoring
    console.log(
      "Expired ads:",
      expiredAds.map((ad) => ({
        id: ad.id,
        title: ad.title,
        created_at: ad.created_at,
      }))
    );

    // Optionally, send notifications to users about expired ads
    // This could be implemented as a separate function or integrated here
    for (const ad of expiredAds) {
      try {
        // Create a notification record (if you have a notifications table)
        await supabase.from("notifications").insert({
          user_id: ad.user_id,
          type: "ad_expired",
          title: "Inzerát vypršal",
          message: `Váš inzerát "${ad.title}" vypršal po 30 dňoch. Môžete ho obnoviť v sekcii "Moje inzeráty".`,
          data: { ad_id: ad.id },
          created_at: new Date().toISOString(),
        });
      } catch (notificationError) {
        console.error(
          `Error creating notification for ad ${ad.id}:`,
          notificationError
        );
        // Don't fail the whole process if notification fails
      }
    }

    return new Response(
      JSON.stringify({
        success: true,
        message: `Successfully expired ${expiredAds.length} ads`,
        expiredCount: expiredAds.length,
        expiredAds: expiredAds.map((ad) => ({ id: ad.id, title: ad.title })),
      }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 200,
      }
    );
  } catch (error) {
    console.error("Error in expire-ads function:", error);

    return new Response(
      JSON.stringify({
        success: false,
        error: error.message,
      }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 500,
      }
    );
  }
});
