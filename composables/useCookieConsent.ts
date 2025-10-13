// Cookie consent management composable
// Provides centralized cookie consent state management

export interface CookiePreferences {
  essential: boolean;
  analytics: boolean;
  functional: boolean;
  marketing: boolean;
  consentDate: string;
  consentVersion: string;
}

export const useCookieConsent = () => {
  const CONSENT_VERSION = "1.0";
  const STORAGE_KEY = "cookie-consent";

  // Reactive state
  const preferences = ref<CookiePreferences>({
    essential: true,
    analytics: false,
    functional: false,
    marketing: false,
    consentDate: "",
    consentVersion: CONSENT_VERSION,
  });

  const hasConsent = ref(false);
  const needsConsent = ref(true);

  // Load saved preferences
  const loadPreferences = (): CookiePreferences | null => {
    if (process.client) {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved) as CookiePreferences;

          // Check if consent version is current
          if (parsed.consentVersion === CONSENT_VERSION) {
            return parsed;
          }
        }
      } catch (error) {
        console.error("Error loading cookie preferences:", error);
      }
    }
    return null;
  };

  // Save preferences
  const savePreferences = (prefs: CookiePreferences) => {
    if (process.client) {
      prefs.consentDate = new Date().toISOString();
      prefs.consentVersion = CONSENT_VERSION;

      localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
      preferences.value = prefs;
      hasConsent.value = true;
      needsConsent.value = false;

      // Apply cookie settings
      applyCookieSettings(prefs);

      // Emit global event
      window.dispatchEvent(
        new CustomEvent("cookie-consent-updated", { detail: prefs })
      );
    }
  };

  // Apply cookie settings to tracking services
  const applyCookieSettings = (prefs: CookiePreferences) => {
    if (process.client) {
      // Google Analytics consent
      if (typeof gtag !== "undefined") {
        gtag("consent", "update", {
          analytics_storage: prefs.analytics ? "granted" : "denied",
          ad_storage: prefs.marketing ? "granted" : "denied",
          functionality_storage: prefs.functional ? "granted" : "denied",
        });
      }

      // Facebook Pixel consent
      if (prefs.marketing && typeof fbq !== "undefined") {
        fbq("consent", "grant");
      } else if (typeof fbq !== "undefined") {
        fbq("consent", "revoke");
      }

      // Other tracking services can be added here
    }
  };

  // Initialize Google Analytics with consent mode
  const initializeGoogleAnalytics = (measurementId: string) => {
    if (process.client && measurementId) {
      // Load gtag script
      const script = document.createElement("script");
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
      document.head.appendChild(script);

      // Initialize gtag
      window.dataLayer = window.dataLayer || [];
      function gtag(...args: any[]) {
        window.dataLayer.push(args);
      }
      window.gtag = gtag;

      gtag("js", new Date());

      // Set default consent state
      gtag("consent", "default", {
        analytics_storage: "denied",
        ad_storage: "denied",
        functionality_storage: "denied",
        wait_for_update: 500,
      });

      gtag("config", measurementId);
    }
  };

  // Initialize Facebook Pixel with consent mode
  const initializeFacebookPixel = (pixelId: string) => {
    if (process.client && pixelId) {
      // Load Facebook Pixel script
      const script = document.createElement("script");
      script.innerHTML = `
        !function(f,b,e,v,n,t,s)
        {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
        n.callMethod.apply(n,arguments):n.queue.push(arguments)};
        if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
        n.queue=[];t=b.createElement(e);t.async=!0;
        t.src=v;s=b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t,s)}(window, document,'script',
        'https://connect.facebook.net/en_US/fbevents.js');
        
        fbq('consent', 'revoke');
        fbq('init', '${pixelId}');
      `;
      document.head.appendChild(script);
    }
  };

  // Check if user has given consent
  const checkConsent = () => {
    const saved = loadPreferences();
    if (saved) {
      preferences.value = saved;
      hasConsent.value = true;
      needsConsent.value = false;
      applyCookieSettings(saved);
    } else {
      hasConsent.value = false;
      needsConsent.value = true;
    }
  };

  // Accept all cookies
  const acceptAll = () => {
    const allAccepted: CookiePreferences = {
      essential: true,
      analytics: true,
      functional: true,
      marketing: true,
      consentDate: "",
      consentVersion: CONSENT_VERSION,
    };
    savePreferences(allAccepted);
  };

  // Reject optional cookies
  const rejectOptional = () => {
    const essentialOnly: CookiePreferences = {
      essential: true,
      analytics: false,
      functional: false,
      marketing: false,
      consentDate: "",
      consentVersion: CONSENT_VERSION,
    };
    savePreferences(essentialOnly);
  };

  // Update specific preference
  const updatePreference = (
    type: keyof Omit<
      CookiePreferences,
      "essential" | "consentDate" | "consentVersion"
    >,
    value: boolean
  ) => {
    const updated = { ...preferences.value };
    updated[type] = value;
    savePreferences(updated);
  };

  // Reset consent (for testing or policy updates)
  const resetConsent = () => {
    if (process.client) {
      localStorage.removeItem(STORAGE_KEY);
      hasConsent.value = false;
      needsConsent.value = true;
      preferences.value = {
        essential: true,
        analytics: false,
        functional: false,
        marketing: false,
        consentDate: "",
        consentVersion: CONSENT_VERSION,
      };
    }
  };

  // Initialize on client side
  if (process.client) {
    onMounted(() => {
      checkConsent();
    });
  }

  return {
    preferences: readonly(preferences),
    hasConsent: readonly(hasConsent),
    needsConsent: readonly(needsConsent),
    savePreferences,
    acceptAll,
    rejectOptional,
    updatePreference,
    resetConsent,
    checkConsent,
    initializeGoogleAnalytics,
    initializeFacebookPixel,
  };
};

// Global type declarations
declare global {
  interface Window {
    dataLayer: any[];
    gtag: (...args: any[]) => void;
    fbq: (...args: any[]) => void;
  }
}
