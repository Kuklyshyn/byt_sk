// Localization composable for Slovak-specific formatting
// Handles currency, dates, and regional data

export const useLocalization = () => {
  // Removed i18n dependency - using direct Slovak text

  // Format price in EUR with Slovak formatting
  const formatPrice = (price: number): string => {
    if (typeof price !== "number" || isNaN(price)) {
      return "0 €";
    }

    // Slovak number formatting: space as thousands separator
    const formattedNumber = new Intl.NumberFormat("sk-SK", {
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }).format(price);

    return `${formattedNumber} €`;
  };

  // Format date in Slovak format (DD.MM.YYYY)
  const formatDate = (date: string | Date): string => {
    const dateObj = typeof date === "string" ? new Date(date) : date;

    if (isNaN(dateObj.getTime())) {
      return "";
    }

    return new Intl.DateTimeFormat("sk-SK", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    }).format(dateObj);
  };

  // Format date and time in Slovak format
  const formatDateTime = (date: string | Date): string => {
    const dateObj = typeof date === "string" ? new Date(date) : date;

    if (isNaN(dateObj.getTime())) {
      return "";
    }

    return new Intl.DateTimeFormat("sk-SK", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(dateObj);
  };

  // Format relative time (e.g., "pred 2 hodinami")
  const formatRelativeTime = (date: string | Date): string => {
    const dateObj = typeof date === "string" ? new Date(date) : date;
    const now = new Date();
    const diffInSeconds = Math.floor(
      (now.getTime() - dateObj.getTime()) / 1000
    );

    if (diffInSeconds < 60) {
      return "Práve teraz";
    }

    const diffInMinutes = Math.floor(diffInSeconds / 60);
    if (diffInMinutes < 60) {
      return `Pred ${diffInMinutes} minútami`;
    }

    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) {
      return `Pred ${diffInHours} hodinami`;
    }

    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays === 1) {
      return "Včera";
    }

    if (diffInDays < 7) {
      return `Pred ${diffInDays} dňami`;
    }

    const diffInWeeks = Math.floor(diffInDays / 7);
    if (diffInWeeks < 4) {
      return `Pred ${diffInWeeks} týždňami`;
    }

    const diffInMonths = Math.floor(diffInDays / 30);
    if (diffInMonths < 12) {
      return `Pred ${diffInMonths} mesiacmi`;
    }

    const diffInYears = Math.floor(diffInDays / 365);
    return `Pred ${diffInYears} rokmi`;
  };

  // Slovak regions data
  const slovakRegions = [
    { code: "all", name: "Celé Slovensko" },
    { code: "bratislava", name: "Bratislavský kraj" },
    { code: "trnava", name: "Trnavský kraj" },
    { code: "trencin", name: "Trenčiansky kraj" },
    { code: "nitra", name: "Nitriansky kraj" },
    { code: "zilina", name: "Žilinský kraj" },
    { code: "banska_bystrica", name: "Banskobystrický kraj" },
    { code: "presov", name: "Prešovský kraj" },
    { code: "kosice", name: "Košický kraj" },
  ];

  // Slovak property types data
  const slovakPropertyTypes = [
    { code: "all", name: "Všetky typy nehnuteľností" },
    { code: "apartment", name: "Byty" },
    { code: "house", name: "Domy" },
    { code: "land", name: "Pozemky" },
    { code: "commercial", name: "Komerčné nehnuteľnosti" },
    { code: "garage", name: "Garáže" },
  ];

  // Format phone number in Slovak format
  const formatPhoneNumber = (phone: string): string => {
    if (!phone) return "";

    // Remove all non-digit characters
    const digits = phone.replace(/\D/g, "");

    // Slovak mobile format: +421 9XX XXX XXX
    if (digits.startsWith("421") && digits.length === 12) {
      return `+421 ${digits.slice(3, 6)} ${digits.slice(6, 9)} ${digits.slice(
        9
      )}`;
    }

    // Slovak mobile without country code: 09XX XXX XXX
    if (digits.startsWith("09") && digits.length === 10) {
      return `${digits.slice(0, 4)} ${digits.slice(4, 7)} ${digits.slice(7)}`;
    }

    // Return original if doesn't match Slovak format
    return phone;
  };

  // Validate Slovak phone number
  const isValidSlovakPhone = (phone: string): boolean => {
    if (!phone) return false;

    const digits = phone.replace(/\D/g, "");

    // Check for Slovak mobile formats
    return (
      (digits.startsWith("421") && digits.length === 12) ||
      (digits.startsWith("09") && digits.length === 10)
    );
  };

  return {
    formatPrice,
    formatDate,
    formatDateTime,
    formatRelativeTime,
    formatPhoneNumber,
    isValidSlovakPhone,
    slovakRegions,
    slovakPropertyTypes,
  };
};
