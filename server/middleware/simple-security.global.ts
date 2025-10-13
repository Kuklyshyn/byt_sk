// Simplified global security middleware
export default defineEventHandler(async (event) => {
  // Apply basic security headers to all responses

  // Prevent XSS attacks
  setHeader(event, "X-Content-Type-Options", "nosniff");
  setHeader(event, "X-Frame-Options", "DENY");
  setHeader(event, "X-XSS-Protection", "1; mode=block");
  setHeader(event, "Referrer-Policy", "strict-origin-when-cross-origin");

  // Basic CORS handling
  const origin = getHeader(event, "origin");
  const allowedOrigins = [
    "http://localhost:3000",
    "https://your-domain.com", // Replace with your actual domain
  ];

  if (origin && allowedOrigins.includes(origin)) {
    setHeader(event, "Access-Control-Allow-Origin", origin);
    setHeader(event, "Access-Control-Allow-Credentials", "true");
  }

  setHeader(
    event,
    "Access-Control-Allow-Methods",
    "GET, POST, PUT, DELETE, OPTIONS"
  );
  setHeader(
    event,
    "Access-Control-Allow-Headers",
    "Content-Type, Authorization, X-Requested-With"
  );

  // Handle preflight requests
  if (event.node.req.method === "OPTIONS") {
    setResponseStatus(event, 204);
    return "";
  }
});
