// Property categories and regions management composable
// Provides access to Slovak property categories and regions from Supabase

import type { PropertyCategory, SlovakRegion } from "~/types";

export const usePropertyCategories = () => {
  const supabase = useSupabaseClient();

  // Get all property categories
  const getPropertyCategories = async (): Promise<PropertyCategory[]> => {
    try {
      const { data, error } = await supabase
        .from("property_categories")
        .select("*")
        .order("sort_order", { ascending: true });

      if (error) {
        throw error;
      }

      return data || [];
    } catch (error) {
      console.error("Error fetching property categories:", error);
      return [];
    }
  };

  // Get main property categories (no parent)
  const getMainPropertyCategories = async (): Promise<PropertyCategory[]> => {
    try {
      const { data, error } = await supabase
        .from("property_categories")
        .select("*")
        .is("parent_id", null)
        .order("sort_order", { ascending: true });

      if (error) {
        throw error;
      }

      return data || [];
    } catch (error) {
      console.error("Error fetching main property categories:", error);
      return [];
    }
  };

  // Get subcategories for a parent category
  const getPropertySubcategories = async (
    parentId: string
  ): Promise<PropertyCategory[]> => {
    try {
      const { data, error } = await supabase
        .from("property_categories")
        .select("*")
        .eq("parent_id", parentId)
        .order("sort_order", { ascending: true });

      if (error) {
        throw error;
      }

      return data || [];
    } catch (error) {
      console.error("Error fetching property subcategories:", error);
      return [];
    }
  };

  // Get property category by ID
  const getPropertyCategory = async (
    id: string
  ): Promise<PropertyCategory | null> => {
    try {
      const { data, error } = await supabase
        .from("property_categories")
        .select("*")
        .eq("id", id)
        .single();

      if (error) {
        throw error;
      }

      return data;
    } catch (error) {
      console.error("Error fetching property category:", error);
      return null;
    }
  };

  // Get all Slovak regions
  const getSlovakRegions = async (): Promise<SlovakRegion[]> => {
    try {
      const { data, error } = await supabase
        .from("slovak_regions")
        .select("*")
        .order("sort_order", { ascending: true });

      if (error) {
        throw error;
      }

      return data || [];
    } catch (error) {
      console.error("Error fetching Slovak regions:", error);
      return [];
    }
  };

  // Get main Slovak regions (kraje)
  const getMainSlovakRegions = async (): Promise<SlovakRegion[]> => {
    try {
      const { data, error } = await supabase
        .from("slovak_regions")
        .select("*")
        .eq("type", "region")
        .is("parent_id", null)
        .order("sort_order", { ascending: true });

      if (error) {
        throw error;
      }

      return data || [];
    } catch (error) {
      console.error("Error fetching main Slovak regions:", error);
      return [];
    }
  };

  // Get cities for a region
  const getCitiesForRegion = async (
    regionId: string
  ): Promise<SlovakRegion[]> => {
    try {
      const { data, error } = await supabase
        .from("slovak_regions")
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

  // Get districts for a city
  const getDistrictsForCity = async (
    cityId: string
  ): Promise<SlovakRegion[]> => {
    try {
      const { data, error } = await supabase
        .from("slovak_regions")
        .select("*")
        .eq("parent_id", cityId)
        .eq("type", "district")
        .order("sort_order", { ascending: true });

      if (error) {
        throw error;
      }

      return data || [];
    } catch (error) {
      console.error("Error fetching districts:", error);
      return [];
    }
  };

  // Get Slovak region by ID
  const getSlovakRegion = async (id: string): Promise<SlovakRegion | null> => {
    try {
      const { data, error } = await supabase
        .from("slovak_regions")
        .select("*")
        .eq("id", id)
        .single();

      if (error) {
        throw error;
      }

      return data;
    } catch (error) {
      console.error("Error fetching Slovak region:", error);
      return null;
    }
  };

  // Build hierarchical property category tree
  const buildPropertyCategoryTree = (
    categories: PropertyCategory[]
  ): PropertyCategory[] => {
    const categoryMap = new Map<
      string,
      PropertyCategory & { children?: PropertyCategory[] }
    >();
    const rootCategories: (PropertyCategory & {
      children?: PropertyCategory[];
    })[] = [];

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

  // Build hierarchical Slovak region tree
  const buildSlovakRegionTree = (regions: SlovakRegion[]): SlovakRegion[] => {
    const regionMap = new Map<
      string,
      SlovakRegion & { children?: SlovakRegion[] }
    >();
    const rootRegions: (SlovakRegion & { children?: SlovakRegion[] })[] = [];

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

  // Get property category breadcrumb path
  const getPropertyCategoryBreadcrumb = async (
    categoryId: string
  ): Promise<PropertyCategory[]> => {
    const breadcrumb: PropertyCategory[] = [];
    let currentId: string | null = categoryId;

    while (currentId) {
      const category = await getPropertyCategory(currentId);
      if (category) {
        breadcrumb.unshift(category);
        currentId = category.parent_id || null;
      } else {
        break;
      }
    }

    return breadcrumb;
  };

  // Get Slovak region breadcrumb path
  const getSlovakRegionBreadcrumb = async (
    regionId: string
  ): Promise<SlovakRegion[]> => {
    const breadcrumb: SlovakRegion[] = [];
    let currentId: string | null = regionId;

    while (currentId) {
      const region = await getSlovakRegion(currentId);
      if (region) {
        breadcrumb.unshift(region);
        currentId = region.parent_id || null;
      } else {
        break;
      }
    }

    return breadcrumb;
  };

  // Get property types (main categories)
  const getPropertyTypes = async () => {
    return getMainPropertyCategories();
  };

  // Get transaction types
  const getTransactionTypes = () => {
    return [
      { id: "sale", name: "Predaj", name_en: "Sale" },
      { id: "rent", name: "Prenájom", name_en: "Rent" },
    ];
  };

  // Get building types
  const getBuildingTypes = () => {
    return [
      { id: "panel", name: "Panelový", name_en: "Panel" },
      { id: "brick", name: "Tehlový", name_en: "Brick" },
      { id: "monolith", name: "Monolitický", name_en: "Monolith" },
      { id: "wood", name: "Drevený", name_en: "Wood" },
      { id: "block", name: "Blokový", name_en: "Block" },
      { id: "other", name: "Iný", name_en: "Other" },
    ];
  };

  // Get condition types
  const getConditionTypes = () => {
    return [
      { id: "new", name: "Nový", name_en: "New" },
      { id: "excellent", name: "Výborný", name_en: "Excellent" },
      { id: "good", name: "Dobrý", name_en: "Good" },
      {
        id: "needs_renovation",
        name: "Potrebuje rekonštrukciu",
        name_en: "Needs renovation",
      },
      {
        id: "under_construction",
        name: "Vo výstavbe",
        name_en: "Under construction",
      },
    ];
  };

  // Get heating types
  const getHeatingTypes = () => {
    return [
      { id: "central", name: "Ústredné", name_en: "Central" },
      { id: "individual", name: "Individuálne", name_en: "Individual" },
      { id: "gas", name: "Plynové", name_en: "Gas" },
      { id: "electric", name: "Elektrické", name_en: "Electric" },
      { id: "solid_fuel", name: "Tuhé palivo", name_en: "Solid fuel" },
      { id: "heat_pump", name: "Tepelné čerpadlo", name_en: "Heat pump" },
      { id: "other", name: "Iné", name_en: "Other" },
    ];
  };

  // Get features list
  const getFeaturesList = () => {
    return [
      { id: "balcony", name: "Balkón", name_en: "Balcony" },
      { id: "loggia", name: "Lodžia", name_en: "Loggia" },
      { id: "terrace", name: "Terasa", name_en: "Terrace" },
      { id: "parking", name: "Parkovanie", name_en: "Parking" },
      { id: "garage", name: "Garáž", name_en: "Garage" },
      { id: "elevator", name: "Výťah", name_en: "Elevator" },
      { id: "cellar", name: "Pivnica", name_en: "Cellar" },
      { id: "storage", name: "Komora", name_en: "Storage" },
      {
        id: "air_conditioning",
        name: "Klimatizácia",
        name_en: "Air conditioning",
      },
      {
        id: "heating_individual",
        name: "Individuálne kúrenie",
        name_en: "Individual heating",
      },
      {
        id: "heating_central",
        name: "Ústredné kúrenie",
        name_en: "Central heating",
      },
      { id: "internet", name: "Internet", name_en: "Internet" },
      { id: "cable_tv", name: "Káblová TV", name_en: "Cable TV" },
      { id: "security", name: "Zabezpečenie", name_en: "Security" },
      { id: "concierge", name: "Vrátnik", name_en: "Concierge" },
      { id: "playground", name: "Detské ihrisko", name_en: "Playground" },
      { id: "garden", name: "Záhrada", name_en: "Garden" },
      { id: "pool", name: "Bazén", name_en: "Pool" },
      { id: "gym", name: "Fitnes", name_en: "Gym" },
      { id: "sauna", name: "Sauna", name_en: "Sauna" },
      { id: "fireplace", name: "Krb", name_en: "Fireplace" },
      { id: "furnished", name: "Zariadený", name_en: "Furnished" },
      { id: "appliances", name: "Spotrebiče", name_en: "Appliances" },
      {
        id: "renovation_new",
        name: "Nová rekonštrukcia",
        name_en: "New renovation",
      },
      {
        id: "renovation_euro",
        name: "Euro rekonštrukcia",
        name_en: "Euro renovation",
      },
      {
        id: "pets_allowed",
        name: "Domáce zvieratá povolené",
        name_en: "Pets allowed",
      },
      {
        id: "smoking_allowed",
        name: "Fajčenie povolené",
        name_en: "Smoking allowed",
      },
    ];
  };

  // Get rooms options
  const getRoomsOptions = () => {
    return [
      { value: 1, label: "1 izba" },
      { value: 2, label: "2 izby" },
      { value: 3, label: "3 izby" },
      { value: 4, label: "4 izby" },
      { value: 5, label: "5+ izieb" },
    ];
  };

  // Format property type name
  const formatPropertyTypeName = (propertyType: string): string => {
    const types: Record<string, string> = {
      apartment: "Byt",
      house: "Dom",
      land: "Pozemok",
      commercial: "Komerčná nehnuteľnosť",
      garage: "Garáž",
    };
    return types[propertyType] || propertyType;
  };

  // Format transaction type name
  const formatTransactionTypeName = (transactionType: string): string => {
    const types: Record<string, string> = {
      sale: "Predaj",
      rent: "Prenájom",
    };
    return types[transactionType] || transactionType;
  };

  // Format building type name
  const formatBuildingTypeName = (buildingType: string): string => {
    const types: Record<string, string> = {
      panel: "Panelový",
      brick: "Tehlový",
      monolith: "Monolitický",
      wood: "Drevený",
      block: "Blokový",
      other: "Iný",
    };
    return types[buildingType] || buildingType;
  };

  // Format condition name
  const formatConditionName = (condition: string): string => {
    const conditions: Record<string, string> = {
      new: "Nový",
      excellent: "Výborný",
      good: "Dobrý",
      needs_renovation: "Potrebuje rekonštrukciu",
      under_construction: "Vo výstavbe",
    };
    return conditions[condition] || condition;
  };

  // Format feature name
  const formatFeatureName = (feature: string): string => {
    const features = getFeaturesList();
    const featureObj = features.find((f) => f.id === feature);
    return featureObj?.name || feature;
  };

  return {
    // Property categories
    getPropertyCategories,
    getMainPropertyCategories,
    getPropertySubcategories,
    getPropertyCategory,
    buildPropertyCategoryTree,
    getPropertyCategoryBreadcrumb,

    // Slovak regions
    getSlovakRegions,
    getMainSlovakRegions,
    getCitiesForRegion,
    getDistrictsForCity,
    getSlovakRegion,
    buildSlovakRegionTree,
    getSlovakRegionBreadcrumb,

    // Property types and options
    getPropertyTypes,
    getTransactionTypes,
    getBuildingTypes,
    getConditionTypes,
    getHeatingTypes,
    getFeaturesList,
    getRoomsOptions,

    // Formatting functions
    formatPropertyTypeName,
    formatTransactionTypeName,
    formatBuildingTypeName,
    formatConditionName,
    formatFeatureName,
  };
};
