import { Resend } from "resend";
import { createClient } from "@supabase/supabase-js";

interface NotificationRequest {
  type:
    | "ad_expired"
    | "ad_expiring_soon"
    | "ad_renewal_reminder"
    | "new_message";
  user_id?: string;
  ad_id?: string;
  email: string;
  data?: any;
}

export default defineEventHandler(async (event) => {
  // Get runtime config
  const config = useRuntimeConfig();

  if (!config.resendApiKey) {
    throw createError({
      statusCode: 500,
      statusMessage: "RESEND_API_KEY not configured",
    });
  }

  const resend = new Resend(config.resendApiKey);

  // Create Supabase client for server-side use
  const supabase = createClient(config.supabaseUrl, config.supabaseAnonKey);

  try {
    const body: NotificationRequest = await readBody(event);
    const { type, user_id, ad_id, email, data } = body;

    // Validate required fields
    if (!type || !email) {
      throw createError({
        statusCode: 400,
        statusMessage: "Missing required fields: type, email",
      });
    }

    // supabase client is already created above

    // Get ad information if ad_id provided
    let adData = null;
    if (ad_id) {
      const { data: ad, error: adError } = await supabase
        .from("ads")
        .select("id, title, price, created_at, status")
        .eq("id", ad_id)
        .single();

      if (!adError && ad) {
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
        htmlContent = generateExpiredAdEmail(adData, email);
        textContent = `Váš inzerát "${
          adData?.title || "Neznámy"
        }" vypršal po 30 dňoch. Môžete ho obnoviť v sekcii "Moje inzeráty" na Topbyt.`;
        break;

      case "ad_expiring_soon":
        subject = "Váš inzerát čoskoro vyprší - Topbyt";
        htmlContent = generateExpiringAdEmail(adData, email);
        textContent = `Váš inzerát "${
          adData?.title || "Neznámy"
        }" vyprší za 3 dni. Môžete ho obnoviť v sekcii "Moje inzeráty" na Topbyt.`;
        break;

      case "ad_renewal_reminder":
        subject = "Obnovte svoj inzerát - Topbyt";
        htmlContent = generateRenewalReminderEmail(adData, email);
        textContent = `Nezabudnite obnoviť svoj inzerát "${
          adData?.title || "Neznámy"
        }" na Topbyt.`;
        break;

      case "new_message":
        subject = `Nová správa ohľadom "${
          data?.ad_title || "vášho inzerátu"
        }" - Topbyt`;
        htmlContent = generateNewMessageEmail(data, email);
        textContent = `Máte novú správu od ${
          data?.sender_name || "používateľa"
        } ohľadom inzerátu "${
          data?.ad_title || "Neznámy"
        }". Prihláste sa na Topbyt pre odpoveď.`;
        break;

      default:
        throw createError({
          statusCode: 400,
          statusMessage: "Unknown notification type",
        });
    }

    // Send email using Resend
    const emailResult = await resend.emails.send({
      from: "Topbyt <no-reply@topbyt.sk>",
      to: [email],
      subject,
      html: htmlContent,
      text: textContent,
    });

    // Create notification record in database if user_id provided
    if (user_id) {
      const { error: notificationError } = await supabase
        .from("notifications")
        .insert({
          user_id,
          type,
          title: subject,
          message: textContent,
          data: {
            ad_id,
            email_sent: true,
            resend_id: emailResult.data?.id,
            ...data,
          },
          created_at: new Date().toISOString(),
        });

      if (notificationError) {
        console.error("Error creating notification record:", notificationError);
      }
    }

    return {
      success: true,
      message: "Notification sent successfully",
      type,
      recipient: email,
      emailId: emailResult.data?.id,
    };
  } catch (error: any) {
    console.error("Error in send-notification API:", error);

    throw createError({
      statusCode: 500,
      statusMessage: error.message || "Failed to send notification",
    });
  }
});

// Email template generators (same as Edge Function)
function generateExpiredAdEmail(adData: any, userEmail: string): string {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>Inzerát vypršal</title>
    </head>
    <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
      <div style="text-align: center; margin-bottom: 30px;">
        <h1 style="color: #f97316; margin: 0;">🇸🇰 Topbyt</h1>
      </div>
      
      <h2 style="color: #333;">Váš inzerát vypršal</h2>
      
      <p>Dobrý deň,</p>
      
      <p>Váš inzerát <strong>"${
        adData?.title || "Neznámy"
      }"</strong> vypršal po 30 dňoch aktivity.</p>
      
      ${
        adData
          ? `
      <div style="border: 1px solid #e5e7eb; border-radius: 8px; padding: 16px; margin: 20px 0; background-color: #f9fafb;">
        <h3 style="margin: 0 0 10px 0; color: #333;">${adData.title}</h3>
        <p style="margin: 5px 0; color: #f97316; font-weight: bold; font-size: 18px;">Cena: ${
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
      
      <div style="text-align: center; margin: 30px 0;">
        <a href="http://localhost:3000/my-ads" 
           style="background-color: #f97316; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block; font-weight: bold;">
          Obnoviť inzerát
        </a>
      </div>
      
      <p>Ďakujeme za používanie Topbyt!</p>
      
      <hr style="margin: 30px 0; border: none; border-top: 1px solid #e5e7eb;">
      <p style="color: #6b7280; font-size: 14px; text-align: center;">
        Tento email bol odoslaný na adresu ${userEmail}.<br>
        Topbyt - Nájdite alebo predajte čokoľvek na Slovensku.<br>
        <a href="http://localhost:3000" style="color: #f97316;">topbyt.sk</a>
      </p>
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
    <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
      <div style="text-align: center; margin-bottom: 30px;">
        <h1 style="color: #f97316; margin: 0;">🇸🇰 Topbyt</h1>
      </div>
      
      <h2 style="color: #333;">⚠️ Váš inzerát čoskoro vyprší</h2>
      
      <p>Dobrý deň,</p>
      
      <p>Váš inzerát <strong>"${
        adData?.title || "Neznámy"
      }"</strong> vyprší za 3 dni.</p>
      
      ${
        adData
          ? `
      <div style="border: 1px solid #fbbf24; border-radius: 8px; padding: 16px; margin: 20px 0; background-color: #fffbeb;">
        <h3 style="margin: 0 0 10px 0; color: #333;">${adData.title}</h3>
        <p style="margin: 5px 0; color: #f97316; font-weight: bold; font-size: 18px;">Cena: ${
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
      
      <div style="text-align: center; margin: 30px 0;">
        <a href="http://localhost:3000/my-ads" 
           style="background-color: #f97316; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block; font-weight: bold;">
          Obnoviť inzerát
        </a>
      </div>
      
      <p>Ďakujeme za používanie Topbyt!</p>
      
      <hr style="margin: 30px 0; border: none; border-top: 1px solid #e5e7eb;">
      <p style="color: #6b7280; font-size: 14px; text-align: center;">
        Tento email bol odoslaný na adresu ${userEmail}.<br>
        Topbyt - Nájdite alebo predajte čokoľvek na Slovensku.<br>
        <a href="http://localhost:3000" style="color: #f97316;">topbyt.sk</a>
      </p>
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
    <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
      <div style="text-align: center; margin-bottom: 30px;">
        <h1 style="color: #f97316; margin: 0;">🇸🇰 Topbyt</h1>
      </div>
      
      <h2 style="color: #333;">🔄 Obnovte svoj inzerát</h2>
      
      <p>Dobrý deň,</p>
      
      <p>Pripomíname vám, že môžete obnoviť svoj inzerát <strong>"${
        adData?.title || "Neznámy"
      }"</strong> a zvýšiť tak jeho viditeľnosť.</p>
      
      ${
        adData
          ? `
      <div style="border: 1px solid #3b82f6; border-radius: 8px; padding: 16px; margin: 20px 0; background-color: #eff6ff;">
        <h3 style="margin: 0 0 10px 0; color: #333;">${adData.title}</h3>
        <p style="margin: 5px 0; color: #f97316; font-weight: bold; font-size: 18px;">Cena: ${adData.price} €</p>
        <p style="margin: 5px 0; color: #6b7280;">Status: ${adData.status}</p>
      </div>
      `
          : ""
      }
      
      <p>Obnovenie inzerátu ho presunie na začiatok zoznamu a zvýši šancu na rýchly predaj.</p>
      
      <div style="text-align: center; margin: 30px 0;">
        <a href="http://localhost:3000/my-ads" 
           style="background-color: #f97316; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block; font-weight: bold;">
          Obnoviť inzerát
        </a>
      </div>
      
      <p>Ďakujeme za používanie Topbyt!</p>
      
      <hr style="margin: 30px 0; border: none; border-top: 1px solid #e5e7eb;">
      <p style="color: #6b7280; font-size: 14px; text-align: center;">
        Tento email bol odoslaný na adresu ${userEmail}.<br>
        Topbyt - Nájdite alebo predajte čokoľvek na Slovensku.<br>
        <a href="http://localhost:3000" style="color: #f97316;">topbyt.sk</a>
      </p>
    </body>
    </html>
  `;
}

function generateNewMessageEmail(data: any, userEmail: string): string {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>Nová správa</title>
    </head>
    <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
      <div style="text-align: center; margin-bottom: 30px;">
        <h1 style="color: #f97316; margin: 0;">🇸🇰 Topbyt</h1>
      </div>
      
      <h2 style="color: #333;">💬 Máte novú správu!</h2>
      
      <p>Dobrý deň,</p>
      
      <p>Používateľ <strong>${
        data?.sender_name || "Neznámy"
      }</strong> vám poslal správu ohľadom vášho inzerátu <strong>"${
    data?.ad_title || "Neznámy"
  }"</strong>.</p>
      
      <div style="border-left: 4px solid #f97316; background-color: #f9fafb; padding: 16px; margin: 20px 0;">
        <h3 style="margin: 0 0 10px 0; color: #333;">Správa:</h3>
        <p style="margin: 0; font-style: italic; color: #4b5563;">"${
          data?.message_content || "Správa sa nezobrazila správne."
        }"</p>
      </div>
      
      <p>Pre odpoveď na túto správu sa prihláste do svojho účtu na Topbyt.</p>
      
      <div style="text-align: center; margin: 30px 0;">
        <a href="http://localhost:3000/messages" 
           style="background-color: #f97316; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block; font-weight: bold;">
          💬 Odpovedať na správu
        </a>
      </div>
      
      <p>Ďakujeme za používanie Topbyt!</p>
      
      <hr style="margin: 30px 0; border: none; border-top: 1px solid #e5e7eb;">
      <p style="color: #6b7280; font-size: 14px; text-align: center;">
        Tento email bol odoslaný na adresu ${userEmail}.<br>
        Topbyt - Nájdite alebo predajte čokoľvek na Slovensku.<br>
        <a href="http://localhost:3000" style="color: #f97316;">topbyt.sk</a>
      </p>
    </body>
    </html>
  `;
}
