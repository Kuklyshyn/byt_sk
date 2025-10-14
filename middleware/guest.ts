export default defineNuxtRouteMiddleware(() => {
  // Skip middleware on server-side to avoid hydration issues
  if (process.server) return;

  const user = useSupabaseUser();

  // Only redirect if user is definitely authenticated
  if (user.value?.id) {
    console.log("Guest middleware: User is authenticated, redirecting to home");
    return navigateTo("/");
  }

  console.log("Guest middleware: User not authenticated, allowing access");
});
