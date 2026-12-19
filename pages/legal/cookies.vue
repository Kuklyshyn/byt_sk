<template>
  <div class="min-h-screen bg-gray-50">
    <div class="container mx-auto px-4 py-8">
      <div class="max-w-4xl mx-auto bg-white rounded-lg shadow-sm p-8">
        <h1 class="text-3xl font-bold text-gray-900 mb-6">
          Zásady používania cookies
        </h1>

        <div class="prose prose-lg max-w-none">
          <p class="text-gray-600 mb-6">
            Posledná aktualizácia: {{ lastUpdated }}
          </p>

          <section class="mb-8">
            <h2 class="text-2xl font-semibold text-gray-900 mb-4">
              1. Čo sú cookies
            </h2>
            <p class="text-gray-700 leading-relaxed mb-4">
              Cookies sú malé textové súbory, ktoré sa ukladajú vo vašom
              prehliadači pri návšteve webových stránok. Pomáhajú nám zabezpečiť
              správne fungovanie stránky, zlepšiť používateľský zážitok a
              analyzovať návštevnosť.
            </p>

            <div class="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 class="text-lg font-medium text-blue-900 mb-2">
                Prečo používame cookies?
              </h3>
              <ul class="list-disc pl-6 text-blue-800 space-y-1">
                <li>Zabezpečenie základnej funkčnosti stránky</li>
                <li>Zapamätanie vašich preferencií</li>
                <li>Analýza návštevnosti a zlepšovanie služieb</li>
                <li>Personalizácia obsahu</li>
              </ul>
            </div>
          </section>

          <section class="mb-8">
            <h2 class="text-2xl font-semibold text-gray-900 mb-4">
              2. Typy cookies, ktoré používame
            </h2>

            <div class="space-y-6">
              <div class="border border-gray-200 rounded-lg p-6">
                <div class="flex items-center justify-between mb-4">
                  <h3
                    class="text-xl font-semibold text-gray-900 flex items-center"
                  >
                    <svg
                      class="w-6 h-6 text-green-500 mr-2"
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
                  </h3>
                  <span
                    class="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded"
                    >Vždy aktívne</span
                  >
                </div>
                <p class="text-gray-700 mb-3">
                  Tieto cookies sú nevyhnutné pre základné fungovanie stránky a
                  nemožno ich vypnúť.
                </p>
                <div class="bg-gray-50 p-3 rounded">
                  <h4 class="font-medium text-gray-900 mb-2">
                    Príklady použitia:
                  </h4>
                  <ul class="list-disc pl-5 text-gray-700 text-sm space-y-1">
                    <li>Udržanie prihlásenia počas relácie</li>
                    <li>Zapamätanie obsahu nákupného košíka</li>
                    <li>Bezpečnostné tokeny</li>
                    <li>Jazykové preferencie</li>
                  </ul>
                </div>
              </div>

              <div class="border border-gray-200 rounded-lg p-6">
                <div class="flex items-center justify-between mb-4">
                  <h3
                    class="text-xl font-semibold text-gray-900 flex items-center"
                  >
                    <svg
                      class="w-6 h-6 text-blue-500 mr-2"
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
                  </h3>
                  <div class="flex items-center">
                    <input
                      id="analytics-cookies"
                      v-model="cookiePreferences.analytics"
                      type="checkbox"
                      class="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                      @change="updateCookiePreferences"
                    />
                    <label
                      for="analytics-cookies"
                      class="ml-2 text-sm text-gray-700"
                      >Povoliť</label
                    >
                  </div>
                </div>
                <p class="text-gray-700 mb-3">
                  Pomáhajú nám pochopiť, ako návštevníci používajú našu stránku,
                  aby sme ju mohli zlepšovať.
                </p>
                <div class="bg-gray-50 p-3 rounded">
                  <h4 class="font-medium text-gray-900 mb-2">
                    Príklady použitia:
                  </h4>
                  <ul class="list-disc pl-5 text-gray-700 text-sm space-y-1">
                    <li>Google Analytics - analýza návštevnosti</li>
                    <li>Sledovanie najpopulárnejších stránok</li>
                    <li>Meranie času stráveného na stránke</li>
                    <li>Analýza zdrojov návštevnosti</li>
                  </ul>
                </div>
              </div>

              <div class="border border-gray-200 rounded-lg p-6">
                <div class="flex items-center justify-between mb-4">
                  <h3
                    class="text-xl font-semibold text-gray-900 flex items-center"
                  >
                    <svg
                      class="w-6 h-6 text-purple-500 mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                      />
                    </svg>
                    Preferenčné cookies
                  </h3>
                  <div class="flex items-center">
                    <input
                      id="preferences-cookies"
                      v-model="cookiePreferences.preferences"
                      type="checkbox"
                      class="w-4 h-4 text-purple-600 bg-gray-100 border-gray-300 rounded focus:ring-purple-500"
                      @change="updateCookiePreferences"
                    />
                    <label
                      for="preferences-cookies"
                      class="ml-2 text-sm text-gray-700"
                      >Povoliť</label
                    >
                  </div>
                </div>
                <p class="text-gray-700 mb-3">
                  Umožňujú stránke zapamätať si informácie, ktoré menia jej
                  vzhľad alebo správanie.
                </p>
                <div class="bg-gray-50 p-3 rounded">
                  <h4 class="font-medium text-gray-900 mb-2">
                    Príklady použitia:
                  </h4>
                  <ul class="list-disc pl-5 text-gray-700 text-sm space-y-1">
                    <li>Zapamätanie jazykových nastavení</li>
                    <li>Uloženie filtrov vyhľadávania</li>
                    <li>Preferencie zobrazenia (zoznam/mriežka)</li>
                    <li>Nastavenia témy (svetlá/tmavá)</li>
                  </ul>
                </div>
              </div>

              <div class="border border-gray-200 rounded-lg p-6">
                <div class="flex items-center justify-between mb-4">
                  <h3
                    class="text-xl font-semibold text-gray-900 flex items-center"
                  >
                    <svg
                      class="w-6 h-6 text-orange-500 mr-2"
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
                  </h3>
                  <div class="flex items-center">
                    <input
                      id="marketing-cookies"
                      v-model="cookiePreferences.marketing"
                      type="checkbox"
                      class="w-4 h-4 text-orange-600 bg-gray-100 border-gray-300 rounded focus:ring-orange-500"
                      @change="updateCookiePreferences"
                    />
                    <label
                      for="marketing-cookies"
                      class="ml-2 text-sm text-gray-700"
                      >Povoliť</label
                    >
                  </div>
                </div>
                <p class="text-gray-700 mb-3">
                  Používajú sa na sledovanie návštevníkov naprieč webovými
                  stránkami za účelom zobrazovania relevantných reklám.
                </p>
                <div class="bg-gray-50 p-3 rounded">
                  <h4 class="font-medium text-gray-900 mb-2">
                    Príklady použitia:
                  </h4>
                  <ul class="list-disc pl-5 text-gray-700 text-sm space-y-1">
                    <li>Facebook Pixel - cielená reklama</li>
                    <li>Google AdSense - zobrazovanie reklám</li>
                    <li>Google Ads - remarketing</li>
                    <li>Sledovanie konverzií</li>
                    <li>Personalizované reklamy</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <section class="mb-8">
            <h2 class="text-2xl font-semibold text-gray-900 mb-4">
              3. Správa cookies
            </h2>

            <div
              class="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6"
            >
              <h3 class="text-lg font-medium text-yellow-800 mb-2">
                Vaše možnosti:
              </h3>
              <p class="text-yellow-700 mb-3">
                Môžete kedykoľvek zmeniť svoje preferencie cookies alebo ich
                úplne zakázať. Upozorňujeme však, že zakázanie niektorých
                cookies môže ovplyvniť funkčnosť stránky.
              </p>
              <button
                @click="showCookieSettings = true"
                class="bg-yellow-600 text-white px-4 py-2 rounded-lg hover:bg-yellow-700 transition-colors"
              >
                Spravovať cookies
              </button>
            </div>

            <h3 class="text-xl font-medium text-gray-900 mb-3">
              3.1 Správa v prehliadači
            </h3>
            <p class="text-gray-700 leading-relaxed mb-4">
              Cookies môžete spravovať aj priamo vo svojom prehliadači:
            </p>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div class="border border-gray-200 rounded-lg p-4">
                <h4 class="font-medium text-gray-900 mb-2">Google Chrome</h4>
                <p class="text-gray-700 text-sm">
                  Nastavenia → Pokročilé → Súkromie a bezpečnosť → Cookies
                </p>
              </div>
              <div class="border border-gray-200 rounded-lg p-4">
                <h4 class="font-medium text-gray-900 mb-2">Mozilla Firefox</h4>
                <p class="text-gray-700 text-sm">
                  Možnosti → Súkromie a bezpečnosť → Cookies a údaje stránok
                </p>
              </div>
              <div class="border border-gray-200 rounded-lg p-4">
                <h4 class="font-medium text-gray-900 mb-2">Safari</h4>
                <p class="text-gray-700 text-sm">
                  Preferencie → Súkromie → Cookies a údaje webových stránok
                </p>
              </div>
              <div class="border border-gray-200 rounded-lg p-4">
                <h4 class="font-medium text-gray-900 mb-2">Microsoft Edge</h4>
                <p class="text-gray-700 text-sm">
                  Nastavenia → Cookies a povolenia stránok → Cookies
                </p>
              </div>
            </div>
          </section>

          <section class="mb-8">
            <h2 class="text-2xl font-semibold text-gray-900 mb-4">
              4. Tretie strany
            </h2>
            <p class="text-gray-700 leading-relaxed mb-4">
              Niektoré cookies pochádzajú od tretích strán. Tieto služby majú
              vlastné zásady ochrany súkromia:
            </p>

            <div class="space-y-3">
              <div
                class="flex items-center justify-between p-3 border border-gray-200 rounded-lg"
              >
                <div>
                  <h4 class="font-medium text-gray-900">Google Analytics</h4>
                  <p class="text-gray-600 text-sm">
                    Analýza návštevnosti a správania používateľov
                  </p>
                </div>
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="text-blue-600 hover:text-blue-700 text-sm underline"
                >
                  Zásady súkromia
                </a>
              </div>

              <div
                class="flex items-center justify-between p-3 border border-gray-200 rounded-lg"
              >
                <div>
                  <h4 class="font-medium text-gray-900">Google AdSense</h4>
                  <p class="text-gray-600 text-sm">
                    Zobrazovanie a meranie reklám
                  </p>
                </div>
                <a
                  href="https://policies.google.com/technologies/partner-sites?hl=sk"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="text-blue-600 hover:text-blue-700 text-sm underline"
                >
                  Zásady súkromia
                </a>
              </div>

              <div
                class="flex items-center justify-between p-3 border border-gray-200 rounded-lg"
              >
                <div>
                  <h4 class="font-medium text-gray-900">Facebook Pixel</h4>
                  <p class="text-gray-600 text-sm">
                    Sledovanie konverzií a cielená reklama
                  </p>
                </div>
                <a
                  href="https://www.facebook.com/privacy/policy/"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="text-blue-600 hover:text-blue-700 text-sm underline"
                >
                  Zásady súkromia
                </a>
              </div>
            </div>
          </section>

          <section class="mb-8">
            <h2 class="text-2xl font-semibold text-gray-900 mb-4">
              5. Doba uchovávania cookies
            </h2>

            <div class="overflow-x-auto">
              <table class="min-w-full divide-y divide-gray-200">
                <thead class="bg-gray-50">
                  <tr>
                    <th
                      class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                    >
                      Typ cookie
                    </th>
                    <th
                      class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                    >
                      Doba uchovávania
                    </th>
                    <th
                      class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                    >
                      Popis
                    </th>
                  </tr>
                </thead>
                <tbody class="bg-white divide-y divide-gray-200">
                  <tr>
                    <td
                      class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900"
                    >
                      Relácia
                    </td>
                    <td
                      class="px-6 py-4 whitespace-nowrap text-sm text-gray-500"
                    >
                      Do zatvorenia prehliadača
                    </td>
                    <td class="px-6 py-4 text-sm text-gray-500">
                      Dočasné cookies pre aktuálnu reláciu
                    </td>
                  </tr>
                  <tr>
                    <td
                      class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900"
                    >
                      Trvalé
                    </td>
                    <td
                      class="px-6 py-4 whitespace-nowrap text-sm text-gray-500"
                    >
                      1-24 mesiacov
                    </td>
                    <td class="px-6 py-4 text-sm text-gray-500">
                      Uložené na zariadení do vypršania
                    </td>
                  </tr>
                  <tr>
                    <td
                      class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900"
                    >
                      Analytické
                    </td>
                    <td
                      class="px-6 py-4 whitespace-nowrap text-sm text-gray-500"
                    >
                      2 roky
                    </td>
                    <td class="px-6 py-4 text-sm text-gray-500">
                      Google Analytics a podobné služby
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section class="mb-8">
            <h2 class="text-2xl font-semibold text-gray-900 mb-4">
              6. Kontakt
            </h2>
            <p class="text-gray-700 leading-relaxed mb-4">
              Pre otázky týkajúce sa cookies nás kontaktujte:
            </p>
            <div class="bg-gray-50 p-4 rounded-lg">
              <p class="text-gray-700 mb-2">
                <strong>E-mail:</strong>
                <a
                  href="mailto:support@topbyt.sk"
                  class="text-orange-600 hover:text-orange-700"
                  >support@topbyt.sk</a
                >
              </p>

              <p class="text-gray-700">
                <strong>Kontaktný formulár:</strong>
                <NuxtLink
                  to="/legal/kontakt"
                  class="text-orange-600 hover:text-orange-700"
                  >topbyt.sk/legal/kontakt</NuxtLink
                >
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>

    <!-- Cookie Settings Modal -->
    <div
      v-if="showCookieSettings"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
    >
      <div
        class="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto"
      >
        <div class="p-6">
          <div class="flex items-center justify-between mb-4">
            <h3 class="text-xl font-semibold text-gray-900">
              Nastavenia cookies
            </h3>
            <button
              @click="showCookieSettings = false"
              class="text-gray-400 hover:text-gray-600"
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

          <div class="space-y-4">
            <div
              class="flex items-center justify-between p-4 border border-gray-200 rounded-lg"
            >
              <div>
                <h4 class="font-medium text-gray-900">Nevyhnutné cookies</h4>
                <p class="text-gray-600 text-sm">
                  Potrebné pre základné fungovanie stránky
                </p>
              </div>
              <span
                class="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded"
                >Vždy aktívne</span
              >
            </div>

            <div
              class="flex items-center justify-between p-4 border border-gray-200 rounded-lg"
            >
              <div>
                <h4 class="font-medium text-gray-900">Analytické cookies</h4>
                <p class="text-gray-600 text-sm">
                  Pomáhajú nám zlepšovať stránku
                </p>
              </div>
              <input
                v-model="cookiePreferences.analytics"
                type="checkbox"
                class="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
              />
            </div>

            <div
              class="flex items-center justify-between p-4 border border-gray-200 rounded-lg"
            >
              <div>
                <h4 class="font-medium text-gray-900">Preferenčné cookies</h4>
                <p class="text-gray-600 text-sm">
                  Zapamätávajú si vaše preferencie
                </p>
              </div>
              <input
                v-model="cookiePreferences.preferences"
                type="checkbox"
                class="w-4 h-4 text-purple-600 bg-gray-100 border-gray-300 rounded focus:ring-purple-500"
              />
            </div>

            <div
              class="flex items-center justify-between p-4 border border-gray-200 rounded-lg"
            >
              <div>
                <h4 class="font-medium text-gray-900">Marketingové cookies</h4>
                <p class="text-gray-600 text-sm">
                  Používané pre cielenú reklamu
                </p>
              </div>
              <input
                v-model="cookiePreferences.marketing"
                type="checkbox"
                class="w-4 h-4 text-orange-600 bg-gray-100 border-gray-300 rounded focus:ring-orange-500"
              />
            </div>
          </div>

          <div class="flex justify-end space-x-3 mt-6">
            <button
              @click="rejectAllCookies"
              class="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Odmietnuť všetko
            </button>
            <button
              @click="acceptAllCookies"
              class="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              Prijať všetko
            </button>
            <button
              @click="saveCookiePreferences"
              class="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
            >
              Uložiť nastavenia
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// Cookie policy page
definePageMeta({
  title: "Zásady cookies - Topbyt",
  description:
    "Informácie o používaní cookies na platforme Topbyt a správa vašich preferencií",
});

const lastUpdated = "1. január 2025";
const showCookieSettings = ref(false);

// Cookie preferences
const cookiePreferences = ref({
  essential: true, // Always true, cannot be disabled
  analytics: false,
  preferences: false,
  marketing: false,
});

// Load saved preferences
onMounted(() => {
  const saved = localStorage.getItem("cookie-preferences");
  if (saved) {
    const preferences = JSON.parse(saved);
    cookiePreferences.value = { ...cookiePreferences.value, ...preferences };
  }
});

// Update cookie preferences
const updateCookiePreferences = () => {
  localStorage.setItem(
    "cookie-preferences",
    JSON.stringify(cookiePreferences.value)
  );
  // Here you would typically update actual cookie settings
};

// Accept all cookies
const acceptAllCookies = () => {
  cookiePreferences.value = {
    essential: true,
    analytics: true,
    preferences: true,
    marketing: true,
  };
  updateCookiePreferences();
  showCookieSettings.value = false;
};

// Reject all optional cookies
const rejectAllCookies = () => {
  cookiePreferences.value = {
    essential: true,
    analytics: false,
    preferences: false,
    marketing: false,
  };
  updateCookiePreferences();
  showCookieSettings.value = false;
};

// Save current preferences
const saveCookiePreferences = () => {
  updateCookiePreferences();
  showCookieSettings.value = false;
};
</script>
