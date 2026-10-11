<template>
  <footer class="bg-primary-teal text-white mt-auto">
    <div class="container mx-auto px-4 py-12">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <!-- Company info -->
        <div class="space-y-4">
          <div class="flex items-center space-x-2">
            <img
              src="~/assets/images/main-logo-white-transparent.svg"
              alt="Topbyt logo"
              class="h-9 w-auto"
            />
            <span class="text-xl font-bold text-white hidden sm:block">
              Topbyt
            </span>
          </div>
          <p class="text-gray-300 text-sm leading-relaxed">
            Nehnuteľnosti na Slovensku – predaj, prenájom a inzercia zdarma.
            Nájdite svoj ďalší domov, alebo predajte či prenajmite svoju
            nehnuteľnosť jednoducho a rýchlo.
          </p>
        </div>

        <!-- Quick links -->
        <div class="space-y-4">
          <h3 class="text-lg font-semibold">Rýchle odkazy</h3>
          <nav class="space-y-2">
            <NuxtLink
              to="/properties"
              class="block text-gray-300 hover:text-white transition-colors text-sm"
            >
              Všetky nehnuteľnosti
            </NuxtLink>
            <NuxtLink
              to="/categories"
              class="block text-gray-300 hover:text-white transition-colors text-sm"
            >
              Kategórie
            </NuxtLink>
            <NuxtLink
              to="/regions"
              class="block text-gray-300 hover:text-white transition-colors text-sm"
            >
              Regióny
            </NuxtLink>
            <NuxtLink
              to="/hypotecna-kalkulacka"
              class="block text-gray-300 hover:text-white transition-colors text-sm"
            >
              Hypotekárna kalkulačka
            </NuxtLink>
            <NuxtLink
              to="/blog"
              class="block text-gray-300 hover:text-white transition-colors text-sm"
            >
              Blog
            </NuxtLink>
            <NuxtLink
              to="/ukrajinci"
              lang="uk"
              class="block text-gray-300 hover:text-white transition-colors text-sm"
            >
              🇺🇦 Для українців
            </NuxtLink>
            <NuxtLink
              v-if="isAuthenticated"
              to="/create-property"
              class="block text-gray-300 hover:text-white transition-colors text-sm"
            >
              Pridať inzerát
            </NuxtLink>
          </nav>
        </div>

        <!-- Account -->
        <div class="space-y-4">
          <h3 class="text-lg font-semibold">Účet</h3>
          <nav class="space-y-2">
            <template v-if="isAuthenticated">
              <NuxtLink
                to="/profile"
                class="block text-gray-300 hover:text-white transition-colors text-sm"
              >
                Môj profil
              </NuxtLink>
              <NuxtLink
                to="/my-ads"
                class="block text-gray-300 hover:text-white transition-colors text-sm"
              >
                Moje inzeráty
              </NuxtLink>
              <button
                type="button"
                class="block text-gray-300 hover:text-white transition-colors text-sm text-left"
                @click="handleSignOut"
              >
                Odhlásiť sa
              </button>
            </template>
            <template v-else>
              <NuxtLink
                to="/auth/login"
                class="block text-gray-300 hover:text-white transition-colors text-sm text-left"
              >
                Prihlásiť sa
              </NuxtLink>
              <NuxtLink
                to="/auth/register"
                class="block text-gray-300 hover:text-white transition-colors text-sm text-left"
              >
                Registrácia
              </NuxtLink>
            </template>
          </nav>
        </div>

        <!-- Support -->
        <div class="space-y-4">
          <h3 class="text-lg font-semibold">Podpora</h3>
          <nav class="space-y-2">
            <NuxtLink
              to="/legal/pomoc"
              class="block text-gray-300 hover:text-white transition-colors text-sm"
            >
              Pomoc
            </NuxtLink>
            <NuxtLink
              to="/legal/kontakt"
              class="block text-gray-300 hover:text-white transition-colors text-sm"
            >
              Kontakt
            </NuxtLink>
            <NuxtLink
              to="/legal/pravidla"
              class="block text-gray-300 hover:text-white transition-colors text-sm"
            >
              Pravidlá
            </NuxtLink>
            <NuxtLink
              to="/legal/ochrana-sukromia"
              class="block text-gray-300 hover:text-white transition-colors text-sm"
            >
              Ochrana súkromia
            </NuxtLink>
          </nav>
        </div>
      </div>

      <!-- Bottom section -->
      <div class="border-t border-gray-600 mt-8 pt-8">
        <div
          class="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0"
        >
          <div class="text-sm text-gray-300">
            © {{ currentYear }} Topbyt. Všetky práva vyhradené.
          </div>
          <div class="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <NuxtLink
              to="/legal/podmienky-pouzivania"
              class="text-gray-300 hover:text-white transition-colors"
            >
              Podmienky používania
            </NuxtLink>
            <NuxtLink
              to="/legal/zasady-ochrany-sukromia"
              class="text-gray-300 hover:text-white transition-colors"
            >
              Zásady ochrany súkromia
            </NuxtLink>
            <NuxtLink
              to="/legal/cookies"
              class="text-gray-300 hover:text-white transition-colors"
            >
              Cookies
            </NuxtLink>
            <button
              @click="showCookieSettings"
              class="text-gray-300 hover:text-white transition-colors text-left"
            >
              Nastavenia cookies
            </button>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
// App footer component matching OLX footer structure

const { isAuthenticated, signOut } = useAuth();

// Current year for copyright
const currentYear = new Date().getFullYear();

// Handle sign out
const handleSignOut = async () => {
  try {
    await signOut();
  } catch (error) {
    console.error("Error signing out:", error);
  }
};

// Show cookie settings
const showCookieSettings = () => {
  // Emit event to show cookie settings
  window.dispatchEvent(new CustomEvent("show-cookie-settings"));
};
</script>
