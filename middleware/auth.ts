export default defineNuxtRouteMiddleware(async (to) => {
  // Skip middleware on server-side to avoid hydration issues
  if (process.server) return;

  const supabase = useSupabaseClient();

  try {
    const {
      data: { session },
    } = await supabase.auth.getSession();

    if (!session?.user) {
      console.log(
        "Auth middleware: User not authenticated, redirecting to login"
      );
      return navigateTo({
        path: "/auth/login",
        query: {
          redirect: to.fullPath,
        },
      });
    } else {
      console.log("Auth middleware: User is authenticated, allowing access");
    }
  } catch (error) {
    // If there's an error checking session, redirect to login
    console.error("Error checking session in auth middleware:", error);
    return navigateTo({
      path: "/auth/login",
      query: {
        redirect: to.fullPath,
      },
    });
  }
});
