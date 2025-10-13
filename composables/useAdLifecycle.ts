// Advertisement lifecycle management composable
// Handles ad expiration, renewal, and automated lifecycle processes

export interface AdLifecycleStats {
  totalAds: number;
  activeAds: number;
  expiredAds: number;
  soldAds: number;
  expiringInDays: number;
}

export const useAdLifecycle = () => {
  const supabase = useSupabaseClient();
  const user = useSupabaseUser();

  // Renew advertisement (reset created_at to current date)
  const renewAd = async (adId: string): Promise<void> => {
    try {
      if (!user.value?.id) {
        throw new Error("User must be authenticated");
      }

      // First verify the ad belongs to the user
      const { data: ad, error: fetchError } = await supabase
        .from("ads")
        .select("id, user_id, status")
        .eq("id", adId)
        .eq("user_id", user.value.id)
        .single();

      if (fetchError || !ad) {
        throw new Error("Advertisement not found or access denied");
      }

      // Update the ad to renew it
      const { error: updateError } = await supabase
        .from("ads")
        .update({
          status: "ACTIVE",
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        })
        .eq("id", adId)
        .eq("user_id", user.value.id);

      if (updateError) {
        console.error("Error renewing ad:", updateError);
        throw updateError;
      }

      // Ad renewed successfully
    } catch (error) {
      console.error("Error renewing ad:", error);
      throw error;
    }
  };

  // Mark advertisement as sold
  const markAsSold = async (adId: string): Promise<void> => {
    try {
      if (!user.value?.id) {
        throw new Error("User must be authenticated");
      }

      const { error } = await supabase
        .from("ads")
        .update({
          status: "SOLD",
          updated_at: new Date().toISOString(),
        })
        .eq("id", adId)
        .eq("user_id", user.value.id);

      if (error) {
        console.error("Error marking ad as sold:", error);
        throw error;
      }

      // Ad marked as sold
    } catch (error) {
      console.error("Error marking ad as sold:", error);
      throw error;
    }
  };

  // Reactivate advertisement (from sold back to active)
  const reactivateAd = async (adId: string): Promise<void> => {
    try {
      if (!user.value?.id) {
        throw new Error("User must be authenticated");
      }

      const { error } = await supabase
        .from("ads")
        .update({
          status: "ACTIVE",
          updated_at: new Date().toISOString(),
        })
        .eq("id", adId)
        .eq("user_id", user.value.id);

      if (error) {
        console.error("Error reactivating ad:", error);
        throw error;
      }

      // Ad reactivated
    } catch (error) {
      console.error("Error reactivating ad:", error);
      throw error;
    }
  };

  // Get ads expiring soon (within specified days)
  const getAdsExpiringSoon = async (
    days: number = 3
  ): Promise<Advertisement[]> => {
    try {
      if (!user.value?.id) return [];

      const futureDate = new Date();
      futureDate.setDate(futureDate.getDate() - (30 - days)); // 30 days total - days remaining

      const { data, error } = await supabase
        .from("ads")
        .select("*")
        .eq("user_id", user.value.id)
        .eq("status", "ACTIVE")
        .lt("created_at", futureDate.toISOString())
        .order("created_at", { ascending: true });

      if (error) {
        console.error("Error fetching expiring ads:", error);
        throw error;
      }

      return data || [];
    } catch (error) {
      console.error("Error getting expiring ads:", error);
      return [];
    }
  };

  // Get user's ad lifecycle statistics
  const getAdLifecycleStats = async (): Promise<AdLifecycleStats> => {
    try {
      if (!user.value?.id) {
        return {
          totalAds: 0,
          activeAds: 0,
          expiredAds: 0,
          soldAds: 0,
          expiringInDays: 0,
        };
      }

      // Get all ads for the user
      const { data: allAds, error } = await supabase
        .from("ads")
        .select("status, created_at")
        .eq("user_id", user.value.id);

      if (error) {
        console.error("Error fetching ad stats:", error);
        throw error;
      }

      const stats: AdLifecycleStats = {
        totalAds: allAds?.length || 0,
        activeAds: 0,
        expiredAds: 0,
        soldAds: 0,
        expiringInDays: 0,
      };

      if (!allAds) return stats;

      // Calculate stats
      const now = new Date();
      const threeDaysFromExpiry = new Date();
      threeDaysFromExpiry.setDate(threeDaysFromExpiry.getDate() - 27); // 30 - 3 = 27 days ago

      allAds.forEach((ad) => {
        switch (ad.status) {
          case "ACTIVE":
            stats.activeAds++;
            // Check if expiring soon
            const createdAt = new Date(ad.created_at);
            if (createdAt < threeDaysFromExpiry) {
              stats.expiringInDays++;
            }
            break;
          case "EXPIRED":
            stats.expiredAds++;
            break;
          case "SOLD":
            stats.soldAds++;
            break;
        }
      });

      return stats;
    } catch (error) {
      console.error("Error getting ad lifecycle stats:", error);
      return {
        totalAds: 0,
        activeAds: 0,
        expiredAds: 0,
        soldAds: 0,
        expiringInDays: 0,
      };
    }
  };

  // Calculate days until ad expires
  const getDaysUntilExpiry = (createdAt: string): number => {
    const created = new Date(createdAt);
    const now = new Date();
    const daysSinceCreated = Math.floor(
      (now.getTime() - created.getTime()) / (1000 * 60 * 60 * 24)
    );
    return Math.max(0, 30 - daysSinceCreated);
  };

  // Check if ad is expiring soon
  const isExpiringSoon = (createdAt: string, days: number = 3): boolean => {
    return getDaysUntilExpiry(createdAt) <= days;
  };

  // Check if ad is expired
  const isExpired = (createdAt: string): boolean => {
    return getDaysUntilExpiry(createdAt) <= 0;
  };

  // Get expiry status with color coding
  const getExpiryStatus = (createdAt: string, status: string) => {
    if (status !== "ACTIVE") {
      return {
        text:
          status === "SOLD"
            ? "Predané"
            : status === "EXPIRED"
            ? "Vypršané"
            : status,
        color: status === "SOLD" ? "text-green-600" : "text-red-600",
        bgColor: status === "SOLD" ? "bg-green-100" : "bg-red-100",
      };
    }

    const daysLeft = getDaysUntilExpiry(createdAt);

    if (daysLeft <= 0) {
      return {
        text: "Vypršané",
        color: "text-red-600",
        bgColor: "bg-red-100",
      };
    } else if (daysLeft <= 3) {
      return {
        text: `Vyprší za ${daysLeft} ${
          daysLeft === 1 ? "deň" : daysLeft <= 4 ? "dni" : "dní"
        }`,
        color: "text-yellow-600",
        bgColor: "bg-yellow-100",
      };
    } else if (daysLeft <= 7) {
      return {
        text: `Vyprší za ${daysLeft} dní`,
        color: "text-orange-600",
        bgColor: "bg-orange-100",
      };
    } else {
      return {
        text: `Aktívny (${daysLeft} dní)`,
        color: "text-green-600",
        bgColor: "bg-green-100",
      };
    }
  };

  // Bulk operations
  const renewMultipleAds = async (
    adIds: string[]
  ): Promise<{ success: string[]; failed: string[] }> => {
    const results = { success: [], failed: [] };

    for (const adId of adIds) {
      try {
        await renewAd(adId);
        results.success.push(adId);
      } catch (error) {
        console.error(`Failed to renew ad ${adId}:`, error);
        results.failed.push(adId);
      }
    }

    return results;
  };

  const markMultipleAsSold = async (
    adIds: string[]
  ): Promise<{ success: string[]; failed: string[] }> => {
    const results = { success: [], failed: [] };

    for (const adId of adIds) {
      try {
        await markAsSold(adId);
        results.success.push(adId);
      } catch (error) {
        console.error(`Failed to mark ad ${adId} as sold:`, error);
        results.failed.push(adId);
      }
    }

    return results;
  };

  return {
    // Single ad operations
    renewAd,
    markAsSold,
    reactivateAd,

    // Bulk operations
    renewMultipleAds,
    markMultipleAsSold,

    // Information and statistics
    getAdsExpiringSoon,
    getAdLifecycleStats,
    getDaysUntilExpiry,
    isExpiringSoon,
    isExpired,
    getExpiryStatus,
  };
};
