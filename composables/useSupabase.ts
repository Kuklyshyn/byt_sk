/**
 * Supabase client composable
 * Provides access to Supabase client instance
 */
export const useSupabase = () => {
  const supabase = useSupabaseClient();

  return {
    supabase,
  };
};
