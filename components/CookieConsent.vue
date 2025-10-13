<template>
  <ClientOnly>
    <Teleport to="body">
      <div
        v-if="showBanner"
        class="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50 transform transition-transform duration-300"
        :class="{ 'translate-y-full': !showBanner }"
      >
        <div class="container mx-auto px-4 py-4">
          <div
            class="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4"
          >
            <!-- Cookie info -->
            <div class="flex-1">
              <div class="flex items-start space-x-3">
                <div class="flex-shrink-0 mt-1">
                  <svg
                    class="w-5 h-5 text-orange-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div class="flex-1">
                  <h3 class="text-sm font-semibold text-gray-900 mb-1">
                    Používame cookies pre lepší zážitok
                  </h3>
                  <p class="text-xs text-gray-600 leading-relaxed">
                    Táto stránka používa cookies na zabezpečenie základnej
                    funkčnosti, analýzu návštevnosti a zlepšenie používateľského
                    zážitku. Kliknutím na "Prijať všetko" súhlasíte s používaním
                    všetkých cookies.
                    <NuxtLink
                      to="/legal/cookies"
                      class="text-orange-600 hover:text-orange-700 underline"
                    >
                      Viac informácií o cookies
                    </NuxtLink>
                  </p>
                </div>
              </div>
            </div>

            <!-- Action buttons -->
            <div class="flex flex-col sm:flex-row gap-2 w-full lg:w-auto">
              <button
                @click="showSettings = true"
                class="px-4 py-2 text-sm border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap"
              >
                Nastavenia
              </button>
              <button
                @click="rejectOptional"
                class="px-4 py-2 text-sm border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap"
              >
                Len nevyhnutné
              </button>
              <button
                @click="acceptAll"
                class="px-4 py-2 text-sm bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors whitespace-nowrap"
              >
                Prijať všetko
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Cookie Settings Modal -->
      <div
        v-if="showSettings"
        class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[60] p-4"
        @click.self="showSettings = false"
      >
        <div
          class="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        >
          <div class="p-6">
            <div class="flex items-center justify-between mb-6">
              <h3 class="text-xl font-semibold text-gray-900">
                Nastavenia súkromia
              </h3>
              <button
                @click="showSettings = false"
                class="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <svg
                  class="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            <p class="text-gray-600 text-sm mb-6">
              Môžete si vybrať, ktoré cookies chcete povoliť. Nevyhnutné cookies
              sú potrebné pre správne fungovanie stránky a nemožno ich vypnúť.
            </p>

            <div class="space-y-4">
              <!-- Essential Cookies -->
              <div class="border border-gray-200 rounded-lg p-4">
                <div class="flex items-center justify-between mb-2">
                  <h4 class="font-medium text-gray-900 flex items-center">
                    <svg
                      class="w-5 h-5 text-green-500 mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    Nevyhnutné cookies
                  </h4>
                  <span
                    class="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded"
                  >
                    Vždy aktívne
                  </span>
                </div>
                <p class="text-gray-600 text-sm mb-3">
                  Tieto cookies sú nevyhnutné pre základné fungovanie stránky a
                  zabezpečenie bezpečnosti. Nemožno ich vypnúť.
                </p>
                <div class="text-xs text-gray-500">
                  <strong>Príklady:</strong> Prihlásenie, bezpečnostné tokeny,
                  jazykové preferencie
                </div>
              </div>

              <!-- Analytics Cookies -->
              <div class="border border-gray-200 rounded-lg p-4">
                <div class="flex items-center justify-between mb-2">
                  <h4 class="font-medium text-gray-900 flex items-center">
                    <svg
                      class="w-5 h-5 text-blue-500 mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                      />
                    </svg>
                    Analytické cookies
                  </h4>
                  <label
                    class="relative inline-flex items-center cursor-pointer"
                  >
                    <input
                      v-model="tempPreferences.analytics"
                      type="checkbox"
                      class="sr-only peer"
                    />
                    <div
                      class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"
                    ></div>
                  </label>
                </div>
                <p class="text-gray-600 text-sm mb-3">
                  Pomáhajú nám pochopiť, ako návštevníci používajú našu stránku,
                  aby sme ju mohli zlepšovať.
                </p>
                <div class="text-xs text-gray-500">
                  <strong>Príklady:</strong> Google Analytics, sledovanie
                  návštevnosti, analýza správania používateľov
                </div>
              </div>

              <!-- Functional Cookies -->
              <div class="border border-gray-200 rounded-lg p-4">
                <div class="flex items-center justify-between mb-2">
                  <h4 class="font-medium text-gray-900 flex items-center">
                    <svg
                      class="w-5 h-5 text-purple-500 mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                      />
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                    Funkčné cookies
                  </h4>
                  <label
                    class="relative inline-flex items-center cursor-pointer"
                  >
                    <input
                      v-model="tempPreferences.functional"
                      type="checkbox"
                      class="sr-only peer"
                    />
                    <div
                      class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"
                    ></div>
                  </label>
                </div>
                <p class="text-gray-600 text-sm mb-3">
                  Umožňujú stránke zapamätať si vaše preferencie a poskytovať
                  rozšírené funkcie.
                </p>
                <div class="text-xs text-gray-500">
                  <strong>Príklady:</strong> Uložené filtre, preferencie
                  zobrazenia, nastavenia témy
                </div>
              </div>

              <!-- Marketing Cookies -->
              <div class="border border-gray-200 rounded-lg p-4">
                <div class="flex items-center justify-between mb-2">
                  <h4 class="font-medium text-gray-900 flex items-center">
                    <svg
                      class="w-5 h-5 text-orange-500 mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"
                      />
                    </svg>
                    Marketingové cookies
                  </h4>
                  <label
                    class="relative inline-flex items-center cursor-pointer"
                  >
                    <input
                      v-model="tempPreferences.marketing"
                      type="checkbox"
                      class="sr-only peer"
                    />
                    <div
                      class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-orange-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-orange-600"
                    ></div>
                  </label>
                </div>
                <p class="text-gray-600 text-sm mb-3">
                  Používajú sa na sledovanie návštevníkov za účelom zobrazovania
                  relevantných a personalizovaných reklám.
                </p>
                <div class="text-xs text-gray-500">
                  <strong>Príklady:</strong> Facebook Pixel, Google Ads,
                  remarketing, cielená reklama
                </div>
              </div>
            </div>

            <div
              class="flex flex-col sm:flex-row justify-end gap-3 mt-6 pt-6 border-t border-gray-200"
            >
              <button
                @click="rejectOptionalFromSettings"
                class="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Len nevyhnutné
              </button>
              <button
                @click="acceptAllFromSettings"
                class="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                Prijať všetko
              </button>
              <button
                @click="saveCustomPreferences"
                class="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
              >
                Uložiť výber
              </button>
            </div>
          </div>
        </div>
      </div>
    </Teleport>
  </ClientOnly>
</template>

<script setup lang="ts">
// GDPR Cookie Consent Banner Component
// Compliant with Slovak GDPR implementation and ePrivacy Directive

interface CookiePreferences {
  essential: boolean;
  analytics: boolean;
  functional: boolean;
  marketing: boolean;
  consentDate: string;
  consentVersion: string;
}

const showBanner = ref(true); // Show by default for testing
const showSettings = ref(false);

// Current consent version - increment when cookie policy changes
const CONSENT_VERSION = "1.0";

// Cookie preferences
const preferences = ref<CookiePreferences>({
  essential: true, // Always true, cannot be disabled
  analytics: false,
  functional: false,
  marketing: false,
  consentDate: "",
  consentVersion: CONSENT_VERSION,
});

// Temporary preferences for settings modal
const tempPreferences = ref({
  analytics: false,
  functional: false,
  marketing: false,
});

// Check if consent is needed
const checkConsentNeeded = () => {
  if (process.client) {
    const saved = localStorage.getItem("cookie-consent");
    if (saved) {
      try {
        const savedPreferences = JSON.parse(saved) as CookiePreferences;

        // Check if consent version is current
        if (savedPreferences.consentVersion === CONSENT_VERSION) {
          preferences.value = savedPreferences;
          applyCookieSettings(savedPreferences);
          return false; // No consent needed
        }
      } catch (error) {
        console.error("Error parsing saved cookie consent:", error);
      }
    }
    return true; // Consent needed
  }
  return false;
};

// Apply cookie settings to actual cookies/tracking
const applyCookieSettings = (prefs: CookiePreferences) => {
  if (process.client) {
    // Apply analytics cookies
    if (prefs.analytics) {
      // Enable Google Analytics or other analytics
      // gtag('consent', 'update', { analytics_storage: 'granted' })
    } else {
      // gtag('consent', 'update', { analytics_storage: 'denied' })
    }

    // Apply functional cookies
    if (prefs.functional) {
      // Enable functional cookies
    }

    // Apply marketing cookies
    if (prefs.marketing) {
      // gtag('consent', 'update', { ad_storage: 'granted' })
    } else {
      // gtag('consent', 'update', { ad_storage: 'denied' })
    }
  }
};

// Save consent preferences
const saveConsent = (prefs: CookiePreferences) => {
  if (process.client) {
    prefs.consentDate = new Date().toISOString();
    prefs.consentVersion = CONSENT_VERSION;

    localStorage.setItem("cookie-consent", JSON.stringify(prefs));
    preferences.value = prefs;
    applyCookieSettings(prefs);

    showBanner.value = false;
    showSettings.value = false;

    // Emit event for other components
    window.dispatchEvent(
      new CustomEvent("cookie-consent-updated", { detail: prefs })
    );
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
  saveConsent(allAccepted);
};

// Reject optional cookies (keep only essential)
const rejectOptional = () => {
  const essentialOnly: CookiePreferences = {
    essential: true,
    analytics: false,
    functional: false,
    marketing: false,
    consentDate: "",
    consentVersion: CONSENT_VERSION,
  };
  saveConsent(essentialOnly);
};

// Accept all from settings modal
const acceptAllFromSettings = () => {
  tempPreferences.value = {
    analytics: true,
    functional: true,
    marketing: true,
  };
  saveCustomPreferences();
};

// Reject optional from settings modal
const rejectOptionalFromSettings = () => {
  tempPreferences.value = {
    analytics: false,
    functional: false,
    marketing: false,
  };
  saveCustomPreferences();
};

// Save custom preferences from settings modal
const saveCustomPreferences = () => {
  const customPrefs: CookiePreferences = {
    essential: true,
    analytics: tempPreferences.value.analytics,
    functional: tempPreferences.value.functional,
    marketing: tempPreferences.value.marketing,
    consentDate: "",
    consentVersion: CONSENT_VERSION,
  };
  saveConsent(customPrefs);
};

// Initialize temp preferences when opening settings
watch(showSettings, (newValue) => {
  if (newValue) {
    tempPreferences.value = {
      analytics: preferences.value.analytics,
      functional: preferences.value.functional,
      marketing: preferences.value.marketing,
    };
  }
});

// Initialize on mount
onMounted(() => {
  // Check if consent is needed
  const needsConsent = checkConsentNeeded();
  showBanner.value = needsConsent;

  // Listen for show cookie settings event
  window.addEventListener("show-cookie-settings", () => {
    showSettings.value = true;
  });
});

// Expose methods for external use
defineExpose({
  showBanner: () => {
    showBanner.value = true;
  },
  showSettings: () => {
    showSettings.value = true;
  },
  getPreferences: () => preferences.value,
});
</script>

<style scoped>
/* Custom styles for cookie consent banner */
.peer:checked ~ .peer-checked\:bg-blue-600 {
  background-color: #2563eb;
}

.peer:checked ~ .peer-checked\:bg-purple-600 {
  background-color: #7c3aed;
}

.peer:checked ~ .peer-checked\:bg-orange-600 {
  background-color: #ea580c;
}
</style>
