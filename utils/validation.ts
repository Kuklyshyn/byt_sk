// Comprehensive validation and sanitization utilities
import { z } from "zod";
import DOMPurify from "dompurify";
import validator from "validator";

// ==============================================
// SANITIZATION UTILITIES
// ==============================================

/**
 * Sanitize HTML content to prevent XSS attacks
 */
export const sanitizeHtml = (html: string): string => {
  if (typeof window === "undefined") {
    // Server-side: basic sanitization
    return html
      .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
      .replace(/javascript:/gi, "")
      .replace(/on\w+\s*=/gi, "");
  }

  // Client-side: use DOMPurify
  return DOMPurify.sanitize(html, {
    ALLOWED_TAGS: ["b", "i", "em", "strong", "p", "br", "ul", "ol", "li"],
    ALLOWED_ATTR: [],
  });
};

/**
 * Sanitize plain text input
 */
export const sanitizeText = (text: string): string => {
  if (!text) return "";

  return text
    .trim()
    .replace(/[\x00-\x1F\x7F]/g, "") // Remove control characters
    .replace(/\s+/g, " ") // Normalize whitespace
    .substring(0, 10000); // Limit length
};

/**
 * Sanitize URL to prevent malicious redirects
 */
export const sanitizeUrl = (url: string): string => {
  if (!url) return "";

  // Allow only http/https URLs
  if (!validator.isURL(url, { protocols: ["http", "https"] })) {
    return "";
  }

  return url;
};

/**
 * Sanitize phone number
 */
export const sanitizePhone = (phone: string): string => {
  if (!phone) return "";

  return phone
    .replace(/[^\d+\-\s()]/g, "") // Keep only digits, +, -, spaces, parentheses
    .trim()
    .substring(0, 20);
};

// ==============================================
// VALIDATION SCHEMAS
// ==============================================

/**
 * User Profile Validation Schema
 */
export const ProfileSchema = z.object({
  name: z
    .string()
    .min(2, "Meno musí mať aspoň 2 znaky")
    .max(100, "Meno môže mať maximálne 100 znakov")
    .regex(
      /^[a-zA-ZáäčďéíĺľňóôŕšťúýžÁÄČĎÉÍĹĽŇÓÔŔŠŤÚÝŽ\s-]+$/,
      "Meno obsahuje nepovolené znaky"
    ),

  phone: z
    .string()
    .optional()
    .refine((phone) => {
      if (!phone) return true;
      return (
        validator.isMobilePhone(phone, "sk-SK") ||
        /^(\+421|0)[0-9]{9}$/.test(phone.replace(/\s/g, ""))
      );
    }, "Neplatné slovenské telefónne číslo"),

  location: z
    .string()
    .max(200, "Lokalita môže mať maximálne 200 znakov")
    .optional(),

  email: z
    .string()
    .email("Neplatná emailová adresa")
    .max(255, "Email môže mať maximálne 255 znakov"),
});

/**
 * Advertisement Validation Schema
 */
export const AdSchema = z.object({
  title: z
    .string()
    .min(5, "Názov musí mať aspoň 5 znakov")
    .max(100, "Názov môže mať maximálne 100 znakov")
    .refine(
      (title) => sanitizeText(title).length >= 5,
      "Názov obsahuje neplatné znaky"
    ),

  description: z
    .string()
    .min(20, "Popis musí mať aspoň 20 znakov")
    .max(5000, "Popis môže mať maximálne 5000 znakov")
    .refine(
      (desc) => sanitizeText(desc).length >= 20,
      "Popis obsahuje neplatné znaky"
    ),

  price: z
    .number()
    .min(0, "Cena nemôže byť záporná")
    .max(1000000, "Cena nemôže byť vyššia ako 1,000,000 €")
    .refine((price) => Number.isFinite(price), "Neplatná cena"),

  category: z
    .string()
    .min(1, "Kategória je povinná")
    .max(100, "Kategória môže mať maximálne 100 znakov"),

  location: z
    .string()
    .min(2, "Lokalita je povinná")
    .max(200, "Lokalita môže mať maximálne 200 znakov"),

  images: z
    .array(z.string().url("Neplatná URL obrázka"))
    .min(1, "Aspoň jeden obrázok je povinný")
    .max(10, "Maximálne 10 obrázkov"),

  contact_phone: z
    .string()
    .optional()
    .refine((phone) => {
      if (!phone) return true;
      return (
        validator.isMobilePhone(phone, "sk-SK") ||
        /^(\+421|0)[0-9]{9}$/.test(phone.replace(/\s/g, ""))
      );
    }, "Neplatné slovenské telefónne číslo"),
});

/**
 * Message Validation Schema
 */
export const MessageSchema = z.object({
  content: z
    .string()
    .min(1, "Správa nemôže byť prázdna")
    .max(1000, "Správa môže mať maximálne 1000 znakov")
    .refine(
      (content) => sanitizeText(content).length >= 1,
      "Správa obsahuje neplatné znaky"
    ),

  conversation_id: z.string().uuid("Neplatné ID konverzácie"),
});

/**
 * Contact Form Validation Schema
 */
export const ContactSchema = z.object({
  message: z
    .string()
    .min(10, "Správa musí mať aspoň 10 znakov")
    .max(1000, "Správa môže mať maximálne 1000 znakov")
    .refine(
      (msg) => sanitizeText(msg).length >= 10,
      "Správa obsahuje neplatné znaky"
    ),

  ad_id: z.string().uuid("Neplatné ID inzerátu"),
});

/**
 * Search Query Validation Schema
 */
export const SearchSchema = z
  .object({
    query: z
      .string()
      .max(200, "Vyhľadávací dotaz môže mať maximálne 200 znakov")
      .optional()
      .transform((query) => (query ? sanitizeText(query) : "")),

    category: z
      .string()
      .max(100, "Kategória môže mať maximálne 100 znakov")
      .optional(),

    location: z
      .string()
      .max(200, "Lokalita môže mať maximálne 200 znakov")
      .optional(),

    minPrice: z
      .number()
      .min(0, "Minimálna cena nemôže byť záporná")
      .max(1000000, "Minimálna cena nemôže byť vyššia ako 1,000,000 €")
      .optional(),

    maxPrice: z
      .number()
      .min(0, "Maximálna cena nemôže byť záporná")
      .max(1000000, "Maximálna cena nemôže byť vyššia ako 1,000,000 €")
      .optional(),
  })
  .refine((data) => {
    if (data.minPrice && data.maxPrice) {
      return data.minPrice <= data.maxPrice;
    }
    return true;
  }, "Minimálna cena nemôže byť vyššia ako maximálna");

// ==============================================
// FILE VALIDATION
// ==============================================

/**
 * Validate image file
 */
export const validateImageFile = (
  file: File
): { isValid: boolean; error?: string } => {
  // Check file size (max 5MB)
  if (file.size > 5 * 1024 * 1024) {
    return { isValid: false, error: "Súbor je príliš veľký (max 5MB)" };
  }

  // Check MIME type
  const allowedTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
  if (!allowedTypes.includes(file.type)) {
    return {
      isValid: false,
      error: "Nepovolený typ súboru (povolené: JPG, PNG, WebP)",
    };
  }

  // Check file extension
  const allowedExtensions = [".jpg", ".jpeg", ".png", ".webp"];
  const extension = file.name
    .toLowerCase()
    .substring(file.name.lastIndexOf("."));
  if (!allowedExtensions.includes(extension)) {
    return { isValid: false, error: "Nepovolená prípona súboru" };
  }

  // Check filename length
  if (file.name.length > 255) {
    return { isValid: false, error: "Názov súboru je príliš dlhý" };
  }

  return { isValid: true };
};

// ==============================================
// RATE LIMITING UTILITIES
// ==============================================

interface RateLimitEntry {
  count: number;
  resetTime: number;
}

const rateLimitStore = new Map<string, RateLimitEntry>();

/**
 * Simple client-side rate limiting
 */
export const checkRateLimit = (
  key: string,
  maxRequests: number = 10,
  windowMs: number = 60000
): { allowed: boolean; resetTime?: number } => {
  const now = Date.now();
  const entry = rateLimitStore.get(key);

  if (!entry || now > entry.resetTime) {
    // New window or expired
    rateLimitStore.set(key, { count: 1, resetTime: now + windowMs });
    return { allowed: true };
  }

  if (entry.count >= maxRequests) {
    return { allowed: false, resetTime: entry.resetTime };
  }

  entry.count++;
  return { allowed: true };
};

// ==============================================
// VALIDATION HELPERS
// ==============================================

/**
 * Validate and sanitize form data
 */
export const validateAndSanitize = <T>(
  schema: z.ZodSchema<T>,
  data: unknown
):
  | { success: true; data: T }
  | { success: false; errors: Record<string, string> } => {
  try {
    const result = schema.parse(data);
    return { success: true, data: result };
  } catch (error) {
    if (error instanceof z.ZodError) {
      const errors: Record<string, string> = {};
      error.errors.forEach((err) => {
        const path = err.path.join(".");
        errors[path] = err.message;
      });
      return { success: false, errors };
    }
    return { success: false, errors: { general: "Neplatné dáta" } };
  }
};

/**
 * Sanitize object properties
 */
export const sanitizeObject = (
  obj: Record<string, any>
): Record<string, any> => {
  const sanitized: Record<string, any> = {};

  for (const [key, value] of Object.entries(obj)) {
    if (typeof value === "string") {
      sanitized[key] = sanitizeText(value);
    } else if (typeof value === "object" && value !== null) {
      sanitized[key] = sanitizeObject(value);
    } else {
      sanitized[key] = value;
    }
  }

  return sanitized;
};
