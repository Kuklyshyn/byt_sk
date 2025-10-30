// Supabase Edge Function to send email notifications to users
// This function handles various types of notifications (ad expiry, renewal reminders, etc.)

import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Max-Age": "86400",
};

interface NotificationRequest {
  type: "ad_expired" | "ad_expiring_soon" | "ad_renewal_reminder";
  user_id: string;
  ad_id?: string;
  email?: string;
  data?: any;
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    // Only allow POST requests
    if (req.method !== "POST") {
      return new Response(JSON.stringify({ error: "Method not allowed" }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 405,
      });
    }

    // Parse request body
    const body: NotificationRequest = await req.json();
    const { type, user_id, ad_id, email, data } = body;

    // Create Supabase client
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    // Get user information if email not provided
    let userEmail = email;
    if (!userEmail && user_id) {
      const { data: userData, error: userError } =
        await supabase.auth.admin.getUserById(user_id);
      if (userError) {
        console.error("Error fetching user:", userError);
        throw new Error("User not found");
      }
      userEmail = userData.user?.email;
    }

    if (!userEmail) {
      throw new Error("No email address found");
    }

    // Get ad information if ad_id provided
    let adData = null;
    if (ad_id) {
      const { data: ad, error: adError } = await supabase
        .from("ads")
        .select("id, title, price, created_at, status")
        .eq("id", ad_id)
        .single();

      if (adError) {
        console.error("Error fetching ad:", adError);
      } else {
        adData = ad;
      }
    }

    // Generate email content based on notification type
    let subject = "";
    let htmlContent = "";
    let textContent = "";

    switch (type) {
      case "ad_expired":
        subject = "Váš inzerát vypršal - Topbyt";
        htmlContent = generateExpiredAdEmail(adData, userEmail);
        textContent = `Váš inzerát "${
          adData?.title || "Neznámy"
        }" vypršal po 30 dňoch. Môžete ho obnoviť v sekcii "Moje inzeráty" na Topbyt.`;
        break;

      case "ad_expiring_soon":
        subject = "Váš inzerát čoskoro vyprší - Topbyt";
        htmlContent = generateExpiringAdEmail(adData, userEmail);
        textContent = `Váš inzerát "${
          adData?.title || "Neznámy"
        }" vyprší za 3 dni. Môžete ho obnoviť v sekcii "Moje inzeráty" na Topbyt.`;
        break;

      case "ad_renewal_reminder":
        subject = "Obnovte svoj inzerát - Topbyt";
        htmlContent = generateRenewalReminderEmail(adData, userEmail);
        textContent = `Nezabudnite obnoviť svoj inzerát "${
          adData?.title || "Neznámy"
        }" na Topbyt.`;
        break;

      default:
        throw new Error("Unknown notification type");
    }

    // Send email using Resend API
    const resendApiKey = Deno.env.get("RESEND_API_KEY");
    let emailSent = false;

    if (resendApiKey) {
      try {
        const emailResponse = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${resendApiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: "Topbyt <no-reply@topbyt.sk>",
            to: [userEmail],
            subject,
            html: htmlContent,
            text: textContent,
          }),
        });

        if (emailResponse.ok) {
          emailSent = true;
          console.log("Email sent successfully via Resend:", {
            to: userEmail,
            subject,
            type,
          });
        } else {
          const errorData = await emailResponse.text();
          console.error("Resend API error:", errorData);
        }
      } catch (emailError) {
        console.error("Error sending email via Resend:", emailError);
      }
    }

    console.log("Email notification processed:", {
      to: userEmail,
      subject,
      type,
      ad_id,
      user_id,
      emailSent,
    });

    // Create notification record in database
    const { error: notificationError } = await supabase
      .from("notifications")
      .insert({
        user_id,
        type,
        title: subject,
        message: textContent,
        data: { ad_id, email_sent: emailSent, ...data },
        created_at: new Date().toISOString(),
      });

    if (notificationError) {
      console.error("Error creating notification record:", notificationError);
      // Don't fail the request if notification record creation fails
    }

    // In a real implementation, you would send the actual email here
    // Example with a hypothetical email service:
    /*
    const emailService = new EmailService(Deno.env.get('EMAIL_API_KEY'))
    await emailService.send({
      to: userEmail,
      subject,
      html: htmlContent,
      text: textContent
    })
    */

    return new Response(
      JSON.stringify({
        success: true,
        message: "Notification sent successfully",
        type,
        recipient: userEmail,
      }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 200,
      }
    );
  } catch (error) {
    console.error("Error in send-notifications function:", error);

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

// Email template generators
function generateExpiredAdEmail(adData: any, userEmail: string): string {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>Inzerát vypršal</title>
    </head>
    <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
      <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
        <h1 style="color: #f97316;">Topbyt</h1>
        
        <h2>Váš inzerát vypršal</h2>
        
        <p>Dobrý deň,</p>
        
        <p>Váš inzerát <strong>"${
          adData?.title || "Neznámy"
        }"</strong> vypršal po 30 dňoch aktivity.</p>
        
        ${
          adData
            ? `
        <div style="border: 1px solid #e5e7eb; border-radius: 8px; padding: 16px; margin: 20px 0;">
          <h3 style="margin: 0 0 10px 0;">${adData.title}</h3>
          <p style="margin: 5px 0; color: #f97316; font-weight: bold;">Cena: ${
            adData.price
          } €</p>
          <p style="margin: 5px 0; color: #6b7280;">Vytvorené: ${new Date(
            adData.created_at
          ).toLocaleDateString("sk-SK")}</p>
        </div>
        `
            : ""
        }
        
        <p>Ak chcete inzerát znovu aktivovať, môžete ho obnoviť v sekcii <strong>"Moje inzeráty"</strong> na našej stránke.</p>
        
        <p style="margin: 30px 0;">
          <a href="https://topbyt.sk/my-ads" 
             style="background-color: #f97316; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block;">
            Obnoviť inzerát
          </a>
        </p>
        
        <p>Ďakujeme za používanie Topbyt!</p>
        
        <hr style="margin: 30px 0; border: none; border-top: 1px solid #e5e7eb;">
        <p style="color: #6b7280; font-size: 14px;">
          Tento email bol odoslaný na adresu ${userEmail}.<br>
          Topbyt - Nájdite alebo predajte čokoľvek na Slovensku.
        </p>
      </div>
    </body>
    </html>
  `;
}

function generateExpiringAdEmail(adData: any, userEmail: string): string {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>Inzerát čoskoro vyprší</title>
    </head>
    <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
      <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
        <h1 style="color: #f97316;">Topbyt</h1>
        
        <h2>Váš inzerát čoskoro vyprší</h2>
        
        <p>Dobrý deň,</p>
        
        <p>Váš inzerát <strong>"${
          adData?.title || "Neznámy"
        }"</strong> vyprší za 3 dni.</p>
        
        ${
          adData
            ? `
        <div style="border: 1px solid #e5e7eb; border-radius: 8px; padding: 16px; margin: 20px 0;">
          <h3 style="margin: 0 0 10px 0;">${adData.title}</h3>
          <p style="margin: 5px 0; color: #f97316; font-weight: bold;">Cena: ${
            adData.price
          } €</p>
          <p style="margin: 5px 0; color: #6b7280;">Vytvorené: ${new Date(
            adData.created_at
          ).toLocaleDateString("sk-SK")}</p>
        </div>
        `
            : ""
        }
        
        <p>Ak chcete inzerát ponechať aktívny, môžete ho obnoviť už teraz v sekcii <strong>"Moje inzeráty"</strong>.</p>
        
        <p style="margin: 30px 0;">
          <a href="https://topbyt.sk/my-ads" 
             style="background-color: #f97316; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block;">
            Obnoviť inzerát
          </a>
        </p>
        
        <p>Ďakujeme za používanie Topbyt!</p>
        
        <hr style="margin: 30px 0; border: none; border-top: 1px solid #e5e7eb;">
        <p style="color: #6b7280; font-size: 14px;">
          Tento email bol odoslaný na adresu ${userEmail}.<br>
          Topbyt - Nájdite alebo predajte čokoľvek na Slovensku.
        </p>
      </div>
    </body>
    </html>
  `;
}

function generateRenewalReminderEmail(adData: any, userEmail: string): string {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>Obnovte svoj inzerát</title>
    </head>
    <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
      <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
        <h1 style="color: #f97316;">Topbyt</h1>
        
        <h2>Obnovte svoj inzerát</h2>
        
        <p>Dobrý deň,</p>
        
        <p>Pripomíname vám, že môžete obnoviť svoj inzerát <strong>"${
          adData?.title || "Neznámy"
        }"</strong> a zvýšiť tak jeho viditeľnosť.</p>
        
        ${
          adData
            ? `
        <div style="border: 1px solid #e5e7eb; border-radius: 8px; padding: 16px; margin: 20px 0;">
          <h3 style="margin: 0 0 10px 0;">${adData.title}</h3>
          <p style="margin: 5px 0; color: #f97316; font-weight: bold;">Cena: ${adData.price} €</p>
          <p style="margin: 5px 0; color: #6b7280;">Status: ${adData.status}</p>
        </div>
        `
            : ""
        }
        
        <p>Obnovenie inzerátu ho presunie na začiatok zoznamu a zvýši šancu na rýchly predaj.</p>
        
        <p style="margin: 30px 0;">
          <a href="https://topbyt.sk/my-ads" 
             style="background-color: #f97316; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block;">
            Obnoviť inzerát
          </a>
        </p>
        
        <p>Ďakujeme za používanie Topbyt!</p>
        
        <hr style="margin: 30px 0; border: none; border-top: 1px solid #e5e7eb;">
        <p style="color: #6b7280; font-size: 14px;">
          Tento email bol odoslaný na adresu ${userEmail}.<br>
          Topbyt - Nájdite alebo predajte čokoľvek na Slovensku.
        </p>
      </div>
    </body>
    </html>
  `;
}
