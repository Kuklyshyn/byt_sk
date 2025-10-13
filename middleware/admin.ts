// Admin middleware - restricts access to admin pages
export default defineNuxtRouteMiddleware((to, from) => {
  const user = useSupabaseUser();

  // Check if user is authenticated
  if (!user.value) {
    throw createError({
      statusCode: 401,
      statusMessage: "Authentication required",
    });
  }

  // For now, allow any authenticated user to access admin pages
  // In production, you would check for admin role/permissions
  // Example: if (!user.value.app_metadata?.role === 'admin') { ... }

  // Admin access granted
});
