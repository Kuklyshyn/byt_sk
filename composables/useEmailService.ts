// Email service composable for testing email functionality
// In production, this would integrate with SendGrid, Resend, or similar service

export interface EmailTemplate {
  subject: string;
  html: string;
  text: string;
}

export const useEmailService = () => {
  // Generate email preview (for testing without actually sending)
  const generateEmailPreview = (type: string, data: any): EmailTemplate => {
    switch (type) {
      case "ad_expired":
        return {
          subject: "Váš inzerát vypršal - Topbyt",
          html: generateExpiredAdEmailHTML(data),
          text: `Váš inzerát "${
            data?.title || "Neznámy"
          }" vypršal po 30 dňoch. Môžete ho obnoviť v sekcii "Moje inzeráty" na Topbyt.`,
        };

      case "ad_expiring_soon":
        return {
          subject: "Váš inzerát čoskoro vyprší - Topbyt",
          html: generateExpiringAdEmailHTML(data),
          text: `Váš inzerát "${
            data?.title || "Neznámy"
          }" vyprší za 3 dni. Môžete ho obnoviť v sekcii "Moje inzeráty" na Topbyt.`,
        };

      case "ad_renewal_reminder":
        return {
          subject: "Obnovte svoj inzerát - Topbyt",
          html: generateRenewalReminderEmailHTML(data),
          text: `Nezabudnite obnoviť svoj inzerát "${
            data?.title || "Neznámy"
          }" na Topbyt.`,
        };

      default:
        return {
          subject: "Test Email - Topbyt",
          html: "<p>This is a test email.</p>",
          text: "This is a test email.",
        };
    }
  };

  // Open email preview in new window
  const previewEmail = (template: EmailTemplate) => {
    const previewWindow = window.open("", "_blank", "width=800,height=600");
    if (previewWindow) {
      previewWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
          <title>${template.subject}</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 20px; }
            .email-preview { border: 1px solid #ccc; padding: 20px; }
            .subject { background: #f5f5f5; padding: 10px; margin-bottom: 20px; font-weight: bold; }
            .text-version { margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee; }
          </style>
        </head>
        <body>
          <h1>Email Preview</h1>
          <div class="email-preview">
            <div class="subject">Subject: ${template.subject}</div>
            <div class="html-version">
              <h3>HTML Version:</h3>
              ${template.html}
            </div>
            <div class="text-version">
              <h3>Text Version:</h3>
              <pre>${template.text}</pre>
            </div>
          </div>
        </body>
        </html>
      `);
      previewWindow.document.close();
    }
  };

  // Send email using Resend API
  const sendTestEmail = async (
    to: string,
    template: EmailTemplate
  ): Promise<boolean> => {
    try {
      const response = await $fetch("/api/send-email", {
        method: "POST",
        body: {
          to,
          subject: template.subject,
          html: template.html,
          text: template.text,
        },
      });

      return true;
    } catch (error: any) {
      console.error("❌ Error sending email:", error);
      return false;
    }
  };

  // Send real email (production function)
  const sendEmail = async (
    to: string | string[],
    subject: string,
    html: string,
    text?: string
  ): Promise<{ success: boolean; data?: any; error?: string }> => {
    try {
      const response = await $fetch("/api/send-email", {
        method: "POST",
        body: {
          to,
          subject,
          html,
          text,
        },
      });

      return { success: true, data: response };
    } catch (error: any) {
      console.error("Error sending email:", error);
      return {
        success: false,
        error: error.data?.message || error.message || "Failed to send email",
      };
    }
  };

  return {
    generateEmailPreview,
    previewEmail,
    sendTestEmail,
    sendEmail,
  };
};

// Email template generators
function generateExpiredAdEmailHTML(adData: any): string {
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
        Topbyt - Nájdite alebo predajte čokoľvek na Slovensku.<br>
        <a href="http://localhost:3000" style="color: #f97316;">topbyt.sk</a>
      </p>
    </body>
    </html>
  `;
}

function generateExpiringAdEmailHTML(adData: any): string {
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
        Topbyt - Nájdite alebo predajte čokoľvek na Slovensku.<br>
        <a href="http://localhost:3000" style="color: #f97316;">topbyt.sk</a>
      </p>
    </body>
    </html>
  `;
}

function generateRenewalReminderEmailHTML(adData: any): string {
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
        Topbyt - Nájdite alebo predajte čokoľvek na Slovensku.<br>
        <a href="http://localhost:3000" style="color: #f97316;">topbyt.sk</a>
      </p>
    </body>
    </html>
  `;
}
