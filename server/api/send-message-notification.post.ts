import { Resend } from "resend";
import { createClient } from "@supabase/supabase-js";

interface MessageNotificationRequest {
  conversation_id: string;
  sender_name: string;
  message_content: string;
  recipient_email: string;
  ad_title?: string;
  original_recipient_name?: string;
  original_recipient_email?: string;
  is_development_redirect?: boolean;
}

export default defineEventHandler(async (event) => {
  // Get runtime config
  const config = useRuntimeConfig();

  if (!config.resendApiKey) {
    console.error("❌ RESEND_API_KEY not configured");
    throw createError({
      statusCode: 500,
      statusMessage: "RESEND_API_KEY not configured",
    });
  }

  const resend = new Resend(config.resendApiKey);

  try {
    const body: MessageNotificationRequest = await readBody(event);

    const {
      conversation_id,
      sender_name,
      message_content,
      recipient_email,
      ad_title,
      original_recipient_name,
      original_recipient_email,
      is_development_redirect,
    } = body;

    // Validate required fields
    if (
      !conversation_id ||
      !sender_name ||
      !message_content ||
      !recipient_email
    ) {
      throw createError({
        statusCode: 400,
        statusMessage: "Missing required fields",
      });
    }

    // Generate email content
    const subject = `Nová správa ohľadom "${
      ad_title || "vášho inzerátu"
    }" - Topbyt`;
    const htmlContent = generateNewMessageEmail(
      {
        sender_name,
        message_content,
        ad_title,
        conversation_id,
        original_recipient_name,
        original_recipient_email,
        is_development_redirect,
        baseUrl: config.baseUrl,
      },
      recipient_email
    );
    const textContent = `Máte novú správu od ${sender_name} ohľadom inzerátu "${
      ad_title || "Neznámy"
    }". Prihláste sa na Topbyt pre odpoveď.`;

    // Send email using Resend
    const emailResult = await resend.emails.send({
      from: "Topbyt <no-reply@topbyt.sk>",
      to: [recipient_email],
      subject,
      html: htmlContent,
      text: textContent,
    });

    return {
      success: true,
      message: "Message notification sent successfully",
      recipient: recipient_email,
      emailId: emailResult.data?.id,
      resendResult: emailResult.data,
    };
  } catch (error: any) {
    console.error("❌ Error in send-message-notification API:", {
      error: error.message,
      stack: error.stack,
      timestamp: new Date().toISOString(),
    });

    throw createError({
      statusCode: 500,
      statusMessage: error.message || "Failed to send message notification",
    });
  }
});

function generateNewMessageEmail(data: any, userEmail: string): string {
  const developmentNotice = data?.is_development_redirect
    ? `
    <div style="background-color: #fef3c7; border: 1px solid #f59e0b; border-radius: 6px; padding: 12px; margin: 20px 0;">
      <p style="margin: 0; color: #92400e; font-size: 14px;">
        <strong>🚧 DEVELOPMENT MODE:</strong> Tento email bol pôvodne určený pre <strong>${
          data?.original_recipient_name || "používateľa"
        }</strong> 
        (${
          data?.original_recipient_email
        }), ale kvôli obmedzeniam Resend v testovom režime bol presmerovaný na vašu adresu.
      </p>
    </div>
  `
    : "";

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
      
      ${developmentNotice}
      
      <h2 style="color: #333;">💬 Máte novú správu!</h2>
      
      <p>Dobrý deň${
        data?.is_development_redirect ? " (toto je test email)" : ""
      },</p>
      
      <p>Používateľ <strong>${data?.sender_name || "Neznámy"}</strong> ${
    data?.is_development_redirect
      ? `poslal správu používateľovi <strong>${
          data?.original_recipient_name || "neznámy"
        }</strong>`
      : "vám poslal správu"
  } ohľadom ${
    data?.is_development_redirect ? "inzerátu" : "vášho inzerátu"
  } <strong>"${data?.ad_title || "Neznámy"}"</strong>.</p>
      
      <div style="border-left: 4px solid #f97316; background-color: #f9fafb; padding: 16px; margin: 20px 0;">
        <h3 style="margin: 0 0 10px 0; color: #333;">Správa:</h3>
        <p style="margin: 0; font-style: italic; color: #4b5563;">"${
          data?.message_content || "Správa sa nezobrazila správne."
        }"</p>
      </div>
      
      <p>Pre odpoveď na túto správu sa prihláste do svojho účtu na Topbyt.</p>
      
      <div style="text-align: center; margin: 30px 0;">
        <a href="${data?.baseUrl || "http://localhost:3000"}/messages" 
           style="background-color: #f97316; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block; font-weight: bold;">
          💬 Odpovedať na správu
        </a>
      </div>
      
      <p>Ďakujeme za používanie Topbyt!</p>
      
      <hr style="margin: 30px 0; border: none; border-top: 1px solid #e5e7eb;">
      <p style="color: #6b7280; font-size: 14px; text-align: center;">
        Tento email bol odoslaný na adresu ${userEmail}.<br>
        ${
          data?.is_development_redirect
            ? `Pôvodný príjemca: ${data?.original_recipient_email}<br>`
            : ""
        }
        Topbyt - Nájdite alebo predajte čokoľvek na Slovensku.<br>
        <a href="${
          data?.baseUrl || "http://localhost:3000"
        }" style="color: #f97316;">topbyt.sk</a>
      </p>
    </body>
    </html>
  `;
}
