// Authentication middleware
// Redirects unauthenticated users to login page

export default defineNuxtRouteMiddleware((to) => {
  const user = useSupabaseUser();

  if (!user.value) {
    // Redirect to login with return URL
    return navigateTo(
      `/?login=required&redirect=${encodeURIComponent(to.fullPath)}`
    );
  }
});
