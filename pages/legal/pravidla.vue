<template>
  <div class="min-h-screen bg-gray-50">
    <div class="container mx-auto px-4 py-8">
      <div class="max-w-4xl mx-auto bg-white rounded-lg shadow-sm p-8">
        <h1 class="text-3xl font-bold text-gray-900 mb-6">
          Pravidlá platformy
        </h1>

        <div class="prose prose-lg max-w-none">
          <p class="text-gray-600 mb-6">
            Posledná aktualizácia: {{ lastUpdated }}
          </p>

          <section class="mb-8">
            <h2 class="text-2xl font-semibold text-gray-900 mb-4">
              1. Všeobecné pravidlá
            </h2>
            <p class="text-gray-700 leading-relaxed mb-4">
              Tieto pravidlá upravujú používanie platformy Topbyt. Registráciou
              a používaním našich služieb súhlasíte s dodržiavaním týchto
              pravidiel.
            </p>
            <ul class="list-disc pl-6 text-gray-700 space-y-2">
              <li>Používajte platformu len na zákonné účely</li>
              <li>Buďte úctiví k ostatným používateľom</li>
              <li>Poskytujte pravdivé a presné informácie</li>
              <li>Dodržiavajte autorské práva a práva duševného vlastníctva</li>
              <li>Nepoužívajte platformu na podvodné aktivity</li>
            </ul>
          </section>

          <section class="mb-8">
            <h2 class="text-2xl font-semibold text-gray-900 mb-4">
              2. Pravidlá pre inzeráty
            </h2>

            <h3 class="text-xl font-medium text-gray-900 mb-3">
              2.1 Povolené inzeráty
            </h3>
            <ul class="list-disc pl-6 text-gray-700 space-y-2 mb-4">
              <li>Legálne vlastnené predmety a tovary</li>
              <li>Služby poskytované v súlade so zákonom</li>
              <li>Nehnuteľnosti s platným právnym titulom</li>
              <li>Vozidlá s platnými dokladmi</li>
            </ul>

            <h3 class="text-xl font-medium text-gray-900 mb-3">
              2.2 Zakázané inzeráty
            </h3>
            <div class="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
              <p class="text-red-800 font-medium mb-2">Prísne zakázané:</p>
              <ul class="list-disc pl-6 text-red-700 space-y-1">
                <li>Drogy, návykové látky a ich prekurzory</li>
                <li>Zbrane, strelivo a výbušniny</li>
                <li>Ukradnuté alebo nelegálne získané predmety</li>
                <li>Falšované tovary a padělky</li>
                <li>Pornografický obsah</li>
                <li>Živé zvieratá (okrem špecializovaných kategórií)</li>
                <li>Lieky na predpis</li>
                <li>Tabakové výrobky a alkohol</li>
              </ul>
            </div>

            <h3 class="text-xl font-medium text-gray-900 mb-3">
              2.3 Požiadavky na inzeráty
            </h3>
            <ul class="list-disc pl-6 text-gray-700 space-y-2">
              <li>Pravdivý a presný popis tovaru</li>
              <li>Aktuálne fotografie skutočného tovaru</li>
              <li>Správna kategorizácia</li>
              <li>Reálna cena</li>
              <li>Platné kontaktné údaje</li>
            </ul>
          </section>

          <section class="mb-8">
            <h2 class="text-2xl font-semibold text-gray-900 mb-4">
              3. Pravidlá komunikácie
            </h2>
            <ul class="list-disc pl-6 text-gray-700 space-y-2">
              <li>Komunikujte slušne a s rešpektom</li>
              <li>Nepoužívajte vulgárne alebo urážlivé výrazy</li>
              <li>Nezasielajte spam alebo nevyžiadané správy</li>
              <li>Nezdieľajte osobné údaje tretích strán bez súhlasu</li>
              <li>Neobťažujte ostatných používateľov</li>
            </ul>
          </section>

          <section class="mb-8">
            <h2 class="text-2xl font-semibold text-gray-900 mb-4">
              4. Bezpečnostné pravidlá
            </h2>

            <div
              class="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4"
            >
              <h3 class="text-lg font-medium text-yellow-800 mb-2">
                Odporúčania pre bezpečné obchodovanie:
              </h3>
              <ul class="list-disc pl-6 text-yellow-700 space-y-1">
                <li>Stretávajte sa na verejných miestach</li>
                <li>Nikdy neposielajte peniaze vopred</li>
                <li>Dôkladne si prezrite tovar pred kúpou</li>
                <li>Dôverujte svojmu inštinktu</li>
                <li>Pri väčších sumách použite bezpečné platobné metódy</li>
              </ul>
            </div>

            <h3 class="text-xl font-medium text-gray-900 mb-3">
              4.1 Zakázané praktiky
            </h3>
            <ul class="list-disc pl-6 text-gray-700 space-y-2">
              <li>Podvodné schémy a klamlivé inzeráty</li>
              <li>Phishing a krádež identity</li>
              <li>Manipulácia s cenami a falošné aukcie</li>
              <li>Vytváranie falošných účtov</li>
              <li>Obchádzanie bezpečnostných opatrení</li>
            </ul>
          </section>

          <section class="mb-8">
            <h2 class="text-2xl font-semibold text-gray-900 mb-4">
              5. Používateľské účty
            </h2>
            <ul class="list-disc pl-6 text-gray-700 space-y-2">
              <li>Jeden používateľ môže mať len jeden účet</li>
              <li>Účet nie je prenosný na inú osobu</li>
              <li>Ste zodpovední za bezpečnosť svojho účtu</li>
              <li>Okamžite nahláste podozrivé aktivity</li>
              <li>Pravidelne aktualizujte svoje kontaktné údaje</li>
            </ul>
          </section>

          <section class="mb-8">
            <h2 class="text-2xl font-semibold text-gray-900 mb-4">
              6. Nahlasovanie porušení
            </h2>
            <p class="text-gray-700 leading-relaxed mb-4">
              Ak narazíte na porušenie týchto pravidiel, nahláste ho pomocou:
            </p>
            <ul class="list-disc pl-6 text-gray-700 space-y-2">
              <li>Tlačidla "Nahlásiť" pri inzeráte alebo správe</li>
              <li>
                E-mailu na adresu:
                <a
                  href="mailto:report@topbyt.sk"
                  class="text-orange-600 hover:text-orange-700"
                  >report@topbyt.sk</a
                >
              </li>
              <li>
                Kontaktného formulára v sekcii
                <NuxtLink
                  to="/legal/kontakt"
                  class="text-orange-600 hover:text-orange-700"
                  >Kontakt</NuxtLink
                >
              </li>
            </ul>
          </section>

          <section class="mb-8">
            <h2 class="text-2xl font-semibold text-gray-900 mb-4">
              7. Sankcie za porušenie pravidiel
            </h2>

            <div class="space-y-4">
              <div class="border-l-4 border-yellow-400 pl-4">
                <h3 class="font-medium text-gray-900">Prvé porušenie:</h3>
                <p class="text-gray-700">Upozornenie a odstránenie obsahu</p>
              </div>

              <div class="border-l-4 border-orange-400 pl-4">
                <h3 class="font-medium text-gray-900">Opakované porušenie:</h3>
                <p class="text-gray-700">
                  Dočasné pozastavenie účtu (7-30 dní)
                </p>
              </div>

              <div class="border-l-4 border-red-400 pl-4">
                <h3 class="font-medium text-gray-900">Závažné porušenie:</h3>
                <p class="text-gray-700">
                  Trvalé zablokování účtu a právne kroky
                </p>
              </div>
            </div>
          </section>

          <section class="mb-8">
            <h2 class="text-2xl font-semibold text-gray-900 mb-4">
              8. Odvolací proces
            </h2>
            <p class="text-gray-700 leading-relaxed mb-4">
              Ak nesúhlasíte s našim rozhodnutím, môžete sa odvolať:
            </p>
            <ol class="list-decimal pl-6 text-gray-700 space-y-2">
              <li>
                Pošlite odvolanie na
                <a
                  href="mailto:appeal@topbyt.sk"
                  class="text-orange-600 hover:text-orange-700"
                  >appeal@topbyt.sk</a
                >
              </li>
              <li>Uveďte dôvod odvolania a relevantné informácie</li>
              <li>Odpovieme do 7 pracovných dní</li>
              <li>Rozhodnutie odvolacej komisie je konečné</li>
            </ol>
          </section>

          <section class="mb-8">
            <h2 class="text-2xl font-semibold text-gray-900 mb-4">
              9. Zmeny pravidiel
            </h2>
            <p class="text-gray-700 leading-relaxed">
              Vyhradzujeme si právo kedykoľvek upraviť tieto pravidlá. O
              významných zmenách budeme informovať e-mailom a oznámením na
              platforme. Pokračovaním v používaní služby po zmenách vyjadrujete
              súhlas s novými pravidlami.
            </p>
          </section>

          <section class="mb-8">
            <h2 class="text-2xl font-semibold text-gray-900 mb-4">
              10. Kontakt
            </h2>
            <p class="text-gray-700 leading-relaxed mb-4">
              Pre otázky týkajúce sa pravidiel nás kontaktujte:
            </p>
            <div class="bg-gray-50 p-4 rounded-lg">
              <p class="text-gray-700 mb-2">
                <strong>E-mail:</strong>
                <a
                  href="mailto:pravidla@topbyt.sk"
                  class="text-orange-600 hover:text-orange-700"
                  >pravidla@topbyt.sk</a
                >
              </p>
              <p class="text-gray-700 mb-2">
                <strong>Telefón:</strong> +421 XXX XXX XXX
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
  </div>
</template>

<script setup lang="ts">
// Platform rules page
definePageMeta({
  title: "Pravidlá platformy - Topbyt",
  description:
    "Pravidlá používania platformy Topbyt, povolené a zakázané aktivity",
});

const lastUpdated = "1. január 2025";
</script>
