// Categories and regions management composable
// Provides access to Slovak categories and regions from Supabase

export interface Category {
  id: string;
  name: string;
  icon?: string;
  parent_id?: string;
  sort_order: number;
}

export interface Region {
  id: string;
  name: string;
  type: "region" | "city";
  parent_id?: string;
  sort_order: number;
}

export const useCategories = () => {
  const supabase = useSupabaseClient();

  // Get all categories
  const getCategories = async (): Promise<Category[]> => {
    try {
      const { data, error } = await supabase
        .from("categories")
        .select("*")
        .order("sort_order", { ascending: true });

      if (error) {
        throw error;
      }

      return data || [];
    } catch (error) {
      console.error("Error fetching categories:", error);
      return [];
    }
  };

  // Get main categories (no parent)
  const getMainCategories = async (): Promise<Category[]> => {
    try {
      const { data, error } = await supabase
        .from("categories")
        .select("*")
        .is("parent_id", null)
        .order("sort_order", { ascending: true });

      if (error) {
        throw error;
      }

      return data || [];
    } catch (error) {
      console.error("Error fetching main categories:", error);
      return [];
    }
  };

  // Get subcategories for a parent category
  const getSubcategories = async (parentId: string): Promise<Category[]> => {
    try {
      const { data, error } = await supabase
        .from("categories")
        .select("*")
        .eq("parent_id", parentId)
        .order("sort_order", { ascending: true });

      if (error) {
        throw error;
      }

      return data || [];
    } catch (error) {
      console.error("Error fetching subcategories:", error);
      return [];
    }
  };

  // Get category by ID
  const getCategory = async (id: string): Promise<Category | null> => {
    try {
      const { data, error } = await supabase
        .from("categories")
        .select("*")
        .eq("id", id)
        .single();

      if (error) {
        throw error;
      }

      return data;
    } catch (error) {
      console.error("Error fetching category:", error);
      return null;
    }
  };

  // Get category by slug (using ID as slug for now)
  const getCategoryBySlug = async (slug: string): Promise<Category | null> => {
    // For now, we'll use the category ID as the slug
    // In a real implementation, you might have a separate slug field
    return await getCategory(slug);
  };

  // Get all regions
  const getRegions = async (): Promise<Region[]> => {
    try {
      const { data, error } = await supabase
        .from("regions")
        .select("*")
        .order("sort_order", { ascending: true });

      if (error) {
        throw error;
      }

      return data || [];
    } catch (error) {
      console.error("Error fetching regions:", error);
      return [];
    }
  };

  // Get main regions (kraje)
  const getMainRegions = async (): Promise<Region[]> => {
    try {
      const { data, error } = await supabase
        .from("regions")
        .select("*")
        .eq("type", "region")
        .is("parent_id", null)
        .order("sort_order", { ascending: true });

      if (error) {
        throw error;
      }

      return data || [];
    } catch (error) {
      console.error("Error fetching main regions:", error);
      return [];
    }
  };

  // Get cities for a region
  const getCitiesForRegion = async (regionId: string): Promise<Region[]> => {
    try {
      const { data, error } = await supabase
        .from("regions")
        .select("*")
        .eq("parent_id", regionId)
        .eq("type", "city")
        .order("sort_order", { ascending: true });

      if (error) {
        throw error;
      }

      return data || [];
    } catch (error) {
      console.error("Error fetching cities:", error);
      return [];
    }
  };

  // Get region by ID
  const getRegion = async (id: string): Promise<Region | null> => {
    try {
      const { data, error } = await supabase
        .from("regions")
        .select("*")
        .eq("id", id)
        .single();

      if (error) {
        throw error;
      }

      return data;
    } catch (error) {
      console.error("Error fetching region:", error);
      return null;
    }
  };

  // Build hierarchical category tree
  const buildCategoryTree = (categories: Category[]): Category[] => {
    const categoryMap = new Map<string, Category & { children?: Category[] }>();
    const rootCategories: (Category & { children?: Category[] })[] = [];

    // Create map of all categories
    categories.forEach((category) => {
      categoryMap.set(category.id, { ...category, children: [] });
    });

    // Build tree structure
    categories.forEach((category) => {
      const categoryWithChildren = categoryMap.get(category.id)!;

      if (category.parent_id) {
        const parent = categoryMap.get(category.parent_id);
        if (parent) {
          parent.children!.push(categoryWithChildren);
        }
      } else {
        rootCategories.push(categoryWithChildren);
      }
    });

    return rootCategories;
  };

  // Build hierarchical region tree
  const buildRegionTree = (regions: Region[]): Region[] => {
    const regionMap = new Map<string, Region & { children?: Region[] }>();
    const rootRegions: (Region & { children?: Region[] })[] = [];

    // Create map of all regions
    regions.forEach((region) => {
      regionMap.set(region.id, { ...region, children: [] });
    });

    // Build tree structure
    regions.forEach((region) => {
      const regionWithChildren = regionMap.get(region.id)!;

      if (region.parent_id) {
        const parent = regionMap.get(region.parent_id);
        if (parent) {
          parent.children!.push(regionWithChildren);
        }
      } else {
        rootRegions.push(regionWithChildren);
      }
    });

    return rootRegions;
  };

  // Get category breadcrumb path
  const getCategoryBreadcrumb = async (
    categoryId: string
  ): Promise<Category[]> => {
    const breadcrumb: Category[] = [];
    let currentId: string | null = categoryId;

    while (currentId) {
      const category = await getCategory(currentId);
      if (category) {
        breadcrumb.unshift(category);
        currentId = category.parent_id || null;
      } else {
        break;
      }
    }

    return breadcrumb;
  };

  // Get region breadcrumb path
  const getRegionBreadcrumb = async (regionId: string): Promise<Region[]> => {
    const breadcrumb: Region[] = [];
    let currentId: string | null = regionId;

    while (currentId) {
      const region = await getRegion(currentId);
      if (region) {
        breadcrumb.unshift(region);
        currentId = region.parent_id || null;
      } else {
        break;
      }
    }

    return breadcrumb;
  };

  return {
    getCategories,
    getMainCategories,
    getSubcategories,
    getCategory,
    getCategoryBySlug,
    getRegions,
    getMainRegions,
    getCitiesForRegion,
    getRegion,
    buildCategoryTree,
    buildRegionTree,
    getCategoryBreadcrumb,
    getRegionBreadcrumb,
  };
};
