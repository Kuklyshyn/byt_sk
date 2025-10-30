<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <AppHeader />

    <!-- Main content -->
    <main class="max-w-4xl mx-auto mobile-px py-8">
      <div class="bg-white rounded-lg shadow-sm p-6 sm:p-8">
        <h1 class="text-3xl font-bold text-gray-900 mb-8">Ochrana súkromia</h1>

        <div class="prose max-w-none space-y-6">
          <p class="text-gray-600 text-lg">
            Posledná aktualizácia: {{ new Date().toLocaleDateString("sk-SK") }}
          </p>

          <section>
            <h2 class="text-2xl font-semibold text-gray-900 mb-4">1. Úvod</h2>
            <p class="text-gray-700 leading-relaxed">
              Topbyt ("my", "naša spoločnosť", "platforma") si váži vaše
              súkromie a zaväzuje sa chrániť vaše osobné údaje. Tieto zásady
              ochrany súkromia vysvetľujú, ako zhromažďujeme, používame,
              uchovávame a chránime vaše informácie v súlade s Nariadením GDPR
              (EU) 2016/679 a zákonom č. 18/2018 Z. z. o ochrane osobných
              údajov.
            </p>
          </section>

          <section>
            <h2 class="text-2xl font-semibold text-gray-900 mb-4">
              2. Správca osobných údajov
            </h2>
            <div class="bg-gray-50 p-4 rounded-lg">
              <p class="text-gray-700">
                <strong>Správca:</strong> Topbyt<br />
                <strong>Sídlo:</strong> [Vaša adresa]<br />
                <strong>IČO:</strong> [Vaše IČO]<br />
                <strong>E-mail:</strong> privacy@topbyt.sk<br />
                <strong>Telefón:</strong> [Váš telefón]
              </p>
            </div>
          </section>

          <section>
            <h2 class="text-2xl font-semibold text-gray-900 mb-4">
              3. Aké osobné údaje zhromažďujeme
            </h2>

            <h3 class="text-xl font-medium text-gray-800 mb-3">
              3.1 Údaje poskytnuté priamo vami:
            </h3>
            <ul class="list-disc pl-6 space-y-2 text-gray-700">
              <li>Meno a priezvisko (z Google účtu)</li>
              <li>E-mailová adresa (z Google účtu)</li>
              <li>Profilová fotografia (z Google účtu)</li>
              <li>Telefónne číslo (dobrovoľne)</li>
              <li>Lokalita/adresa (dobrovoľne)</li>
              <li>Obsah inzerátov (názov, popis, fotografie, cena)</li>
              <li>Správy medzi používateľmi</li>
            </ul>

            <h3 class="text-xl font-medium text-gray-800 mb-3 mt-6">
              3.2 Automaticky zhromažďované údaje:
            </h3>
            <ul class="list-disc pl-6 space-y-2 text-gray-700">
              <li>IP adresa</li>
              <li>Informácie o prehliadači a zariadení</li>
              <li>Cookies a podobné technológie</li>
              <li>Údaje o používaní platformy</li>
              <li>Čas a dátum návštev</li>
            </ul>
          </section>

          <section>
            <h2 class="text-2xl font-semibold text-gray-900 mb-4">
              4. Účel spracovania osobných údajov
            </h2>
            <ul class="list-disc pl-6 space-y-2 text-gray-700">
              <li>
                <strong>Poskytovanie služieb:</strong> Umožnenie vytvárania a
                prezerania inzerátov
              </li>
              <li>
                <strong>Komunikácia:</strong> Sprostredkovanie kontaktu medzi
                používateľmi
              </li>
              <li>
                <strong>Bezpečnosť:</strong> Prevencia podvodov a zneužitia
              </li>
              <li>
                <strong>Zlepšovanie služieb:</strong> Analýza používania a
                optimalizácia
              </li>
              <li>
                <strong>Právne povinnosti:</strong> Plnenie zákonných
                požiadaviek
              </li>
              <li>
                <strong>Marketingové účely:</strong> Len so súhlasom používateľa
              </li>
            </ul>
          </section>

          <section>
            <h2 class="text-2xl font-semibold text-gray-900 mb-4">
              5. Právny základ spracovania
            </h2>
            <ul class="list-disc pl-6 space-y-2 text-gray-700">
              <li><strong>Súhlas:</strong> Pre marketingové komunikácie</li>
              <li>
                <strong>Plnenie zmluvy:</strong> Pre poskytovanie služieb
                platformy
              </li>
              <li>
                <strong>Oprávnený záujem:</strong> Pre bezpečnosť a zlepšovanie
                služieb
              </li>
              <li>
                <strong>Právna povinnosť:</strong> Pre plnenie zákonných
                požiadaviek
              </li>
            </ul>
          </section>

          <section>
            <h2 class="text-2xl font-semibold text-gray-900 mb-4">
              6. Zdieľanie údajov s tretími stranami
            </h2>
            <p class="text-gray-700 mb-4">
              Vaše osobné údaje môžeme zdieľať len v týchto prípadoch:
            </p>
            <ul class="list-disc pl-6 space-y-2 text-gray-700">
              <li>
                <strong>Poskytovatelia služieb:</strong> Google
                (autentifikácia), Supabase (hosting dát)
              </li>
              <li>
                <strong>Právne požiadavky:</strong> Na základe súdneho príkazu
                alebo zákona
              </li>
              <li>
                <strong>Ochrana práv:</strong> Pri podozrení na podvod alebo
                zneužitie
              </li>
              <li><strong>Súhlas:</strong> Keď nám dáte výslovný súhlas</li>
            </ul>
          </section>

          <section>
            <h2 class="text-2xl font-semibold text-gray-900 mb-4">
              7. Doba uchovávania údajov
            </h2>
            <ul class="list-disc pl-6 space-y-2 text-gray-700">
              <li>
                <strong>Účty používateľov:</strong> Do vymazania účtu + 30 dní
              </li>
              <li><strong>Inzeráty:</strong> 90 dní po vypršaní</li>
              <li><strong>Správy:</strong> 2 roky od poslednej aktivity</li>
              <li><strong>Logy a analytika:</strong> 12 mesiacov</li>
              <li>
                <strong>Právne spory:</strong> Do ukončenia sporu + 3 roky
              </li>
            </ul>
          </section>

          <section>
            <h2 class="text-2xl font-semibold text-gray-900 mb-4">
              8. Vaše práva (GDPR)
            </h2>
            <p class="text-gray-700 mb-4">Máte právo na:</p>
            <ul class="list-disc pl-6 space-y-2 text-gray-700">
              <li>
                <strong>Prístup:</strong> Získať kópiu svojich osobných údajov
              </li>
              <li>
                <strong>Opravu:</strong> Opraviť nesprávne alebo neúplné údaje
              </li>
              <li>
                <strong>Vymazanie:</strong> Vymazať svoje údaje ("právo byť
                zabudnutý")
              </li>
              <li>
                <strong>Obmedzenie:</strong> Obmedziť spracovanie svojich údajov
              </li>
              <li>
                <strong>Prenosnosť:</strong> Získať údaje v štruktúrovanom
                formáte
              </li>
              <li><strong>Námietku:</strong> Namietať proti spracovaniu</li>
              <li>
                <strong>Sťažnosť:</strong> Podať sťažnosť na Úrad na ochranu
                osobných údajov SR
              </li>
            </ul>
          </section>

          <section>
            <h2 class="text-2xl font-semibold text-gray-900 mb-4">
              9. Bezpečnosť údajov
            </h2>
            <p class="text-gray-700 mb-4">
              Implementujeme tieto bezpečnostné opatrenia:
            </p>
            <ul class="list-disc pl-6 space-y-2 text-gray-700">
              <li>SSL/TLS šifrovanie pre všetky prenosy dát</li>
              <li>Bezpečné uloženie v databáze s prístupovými kontrolami</li>
              <li>Pravidelné bezpečnostné audity</li>
              <li>
                Obmedzený prístup k údajom len pre oprávnených zamestnancov
              </li>
              <li>Zálohovanie a obnova dát</li>
            </ul>
          </section>

          <section>
            <h2 class="text-2xl font-semibold text-gray-900 mb-4">
              10. Cookies a sledovacie technológie
            </h2>
            <p class="text-gray-700 mb-4">Používame tieto typy cookies:</p>
            <ul class="list-disc pl-6 space-y-2 text-gray-700">
              <li>
                <strong>Nevyhnutné cookies:</strong> Pre základnú funkcionalitu
              </li>
              <li>
                <strong>Funkčné cookies:</strong> Pre zapamätanie preferencií
              </li>
              <li>
                <strong>Analytické cookies:</strong> Pre zlepšovanie služieb
                (len so súhlasom)
              </li>
              <li>
                <strong>Marketingové cookies:</strong> Pre personalizovanú
                reklamu (len so súhlasom)
              </li>
            </ul>
          </section>

          <section>
            <h2 class="text-2xl font-semibold text-gray-900 mb-4">
              11. Maloletí používatelia
            </h2>
            <p class="text-gray-700">
              Naše služby nie sú určené pre osoby mladšie ako 16 rokov. Ak sa
              dozviete, že dieťa mladšie ako 16 rokov nám poskytlo osobné údaje,
              kontaktujte nás na privacy@topbyt.sk.
            </p>
          </section>

          <section>
            <h2 class="text-2xl font-semibold text-gray-900 mb-4">
              12. Zmeny týchto zásad
            </h2>
            <p class="text-gray-700">
              Tieto zásady môžeme aktualizovať. O významných zmenách vás budeme
              informovať e-mailom alebo oznámením na platforme minimálne 30 dní
              vopred.
            </p>
          </section>

          <section>
            <h2 class="text-2xl font-semibold text-gray-900 mb-4">
              13. Kontakt
            </h2>
            <div class="bg-orange-50 p-4 rounded-lg">
              <p class="text-gray-700">
                Pre otázky týkajúce sa ochrany súkromia nás kontaktujte:<br />
                <strong>E-mail:</strong> privacy@topbyt.sk<br />
                <strong>Poštová adresa:</strong> [Vaša adresa]<br />
                <strong>Telefón:</strong> [Váš telefón]
              </p>
            </div>
          </section>
        </div>
      </div>
    </main>

    <!-- Footer -->
    <AppFooter class="hidden md:block" />

    <!-- Mobile Navigation -->
    <MobileNavigation />
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: false,
  ssr: true,
});

useHead({
  title: "Ochrana súkromia - Bezplatná inzercia na Slovensku | Topbyt",
  meta: [
    {
      name: "description",
      content:
        "Zásady ochrany súkromia Topbyt v súlade s GDPR a slovenským zákonodárstvom.",
    },
  ],
});
</script>
