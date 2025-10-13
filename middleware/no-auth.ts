// Middleware to explicitly disable authentication
// Use this for public pages that should be accessible to everyone

export default defineNuxtRouteMiddleware((to, from) => {
  // This middleware does nothing - it's just to override any auth middleware
});
