import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event);

    // Validate required fields
    if (!body.to || !body.subject || !body.html) {
      throw createError({
        statusCode: 400,
        statusMessage: "Missing required fields: to, subject, html",
      });
    }

    // Send email using Resend
    const data = await resend.emails.send({
      from: "Topbyt <no-reply@topbyt.sk>", // Use Resend's test domain
      to: Array.isArray(body.to) ? body.to : [body.to],
      subject: body.subject,
      html: body.html,
      // Optional: add text version
      text: body.text || undefined,
    });

    return {
      success: true,
      data,
      message: "Email sent successfully",
    };
  } catch (error: any) {
    console.error("Email sending error:", error);

    throw createError({
      statusCode: 500,
      statusMessage: error.message || "Failed to send email",
    });
  }
});
