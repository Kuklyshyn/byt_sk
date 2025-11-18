export default defineNuxtRouteMiddleware(() => {
  // Skip middleware on server-side to avoid hydration issues
  if (process.server) return;

  const user = useSupabaseUser();

  // Only redirect if user is definitely authenticated
  if (user.value?.id) {
    
    return navigateTo("/");
  }

  
});
