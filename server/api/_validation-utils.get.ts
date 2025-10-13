// Validation utilities API endpoint
export default defineEventHandler(async () => {
  // Simple sanitization functions for server-side use
  const sanitizeText = (text: string): string => {
    if (!text) return "";

    return text
      .trim()
      .replace(/[\x00-\x1F\x7F]/g, "") // Remove control characters
      .replace(/\s+/g, " ") // Normalize whitespace
      .substring(0, 10000); // Limit length
  };

  const sanitizeHtml = (html: string): string => {
    if (!html) return "";

    // Basic HTML sanitization (server-side)
    return html
      .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
      .replace(/javascript:/gi, "")
      .replace(/on\w+\s*=/gi, "")
      .trim();
  };

  return {
    sanitizeText,
    sanitizeHtml,
  };
});
