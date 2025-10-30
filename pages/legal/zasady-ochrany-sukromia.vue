<template>
  <div class="min-h-screen bg-gray-50">
    <div class="container mx-auto px-4 py-8">
      <div class="max-w-4xl mx-auto bg-white rounded-lg shadow-sm p-8">
        <h1 class="text-3xl font-bold text-gray-900 mb-6">
          Zásady ochrany súkromia
        </h1>

        <div class="prose prose-lg max-w-none">
          <p class="text-gray-600 mb-6">
            Posledná aktualizácia: {{ lastUpdated }}
          </p>

          <section class="mb-8">
            <h2 class="text-2xl font-semibold text-gray-900 mb-4">
              1. Vaše práva podľa GDPR
            </h2>
            <p class="text-gray-700 leading-relaxed mb-4">
              Ako subjekt údajov máte podľa Všeobecného nariadenia o ochrane
              údajov (GDPR) nasledujúce práva:
            </p>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div class="border border-gray-200 rounded-lg p-4">
                <h3
                  class="text-lg font-semibold text-gray-900 mb-2 flex items-center"
                >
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
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                    />
                  </svg>
                  Právo na prístup
                </h3>
                <p class="text-gray-700 text-sm">
                  Môžete požiadať o kópiu všetkých osobných údajov, ktoré o vás
                  spracovávame.
                </p>
              </div>

              <div class="border border-gray-200 rounded-lg p-4">
                <h3
                  class="text-lg font-semibold text-gray-900 mb-2 flex items-center"
                >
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
                      d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                    />
                  </svg>
                  Právo na opravu
                </h3>
                <p class="text-gray-700 text-sm">
                  Môžete požiadať o opravu nesprávnych alebo neúplných osobných
                  údajov.
                </p>
              </div>

              <div class="border border-gray-200 rounded-lg p-4">
                <h3
                  class="text-lg font-semibold text-gray-900 mb-2 flex items-center"
                >
                  <svg
                    class="w-5 h-5 text-red-500 mr-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                    />
                  </svg>
                  Právo na vymazanie
                </h3>
                <p class="text-gray-700 text-sm">
                  Môžete požiadať o vymazanie svojich osobných údajov ("právo
                  byť zabudnutý").
                </p>
              </div>

              <div class="border border-gray-200 rounded-lg p-4">
                <h3
                  class="text-lg font-semibold text-gray-900 mb-2 flex items-center"
                >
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
                      d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4"
                    />
                  </svg>
                  Právo na prenosnosť
                </h3>
                <p class="text-gray-700 text-sm">
                  Môžete požiadať o prenos svojich údajov k inému
                  poskytovateľovi služieb.
                </p>
              </div>

              <div class="border border-gray-200 rounded-lg p-4">
                <h3
                  class="text-lg font-semibold text-gray-900 mb-2 flex items-center"
                >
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
                      d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728L5.636 5.636m12.728 12.728L18 21l-2.636-2.636M6 6l2.636 2.636"
                    />
                  </svg>
                  Právo na námietku
                </h3>
                <p class="text-gray-700 text-sm">
                  Môžete namietať proti spracovaniu svojich údajov na základe
                  oprávneného záujmu.
                </p>
              </div>

              <div class="border border-gray-200 rounded-lg p-4">
                <h3
                  class="text-lg font-semibold text-gray-900 mb-2 flex items-center"
                >
                  <svg
                    class="w-5 h-5 text-yellow-500 mr-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                    />
                  </svg>
                  Právo na obmedzenie
                </h3>
                <p class="text-gray-700 text-sm">
                  Môžete požiadať o obmedzenie spracovania svojich osobných
                  údajov.
                </p>
              </div>
            </div>
          </section>

          <section class="mb-8">
            <h2 class="text-2xl font-semibold text-gray-900 mb-4">
              2. Ako uplatniť svoje práva
            </h2>

            <div class="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
              <h3 class="text-lg font-semibold text-blue-900 mb-3">
                Postup pre uplatnenie práv:
              </h3>
              <ol class="list-decimal pl-6 text-blue-800 space-y-2">
                <li>
                  Pošlite nám žiadosť na e-mail:
                  <a href="mailto:privacy@topbyt.sk" class="underline"
                    >privacy@topbyt.sk</a
                  >
                </li>
                <li>Uveďte, ktoré právo chcete uplatniť</li>
                <li>Pripojte kópiu dokladu totožnosti</li>
                <li>Odpovieme vám do 30 dní</li>
              </ol>
            </div>

            <h3 class="text-xl font-medium text-gray-900 mb-3">
              2.1 Požadované informácie
            </h3>
            <p class="text-gray-700 leading-relaxed mb-4">
              Pre spracovanie vašej žiadosti potrebujeme:
            </p>
            <ul class="list-disc pl-6 text-gray-700 space-y-2">
              <li>Meno a priezvisko</li>
              <li>E-mailovú adresu spojenú s účtom</li>
              <li>Špecifikáciu požadovaného práva</li>
              <li>Kópiu dokladu totožnosti (pre overenie identity)</li>
              <li>Dôvod žiadosti (pri práve na vymazanie alebo námietku)</li>
            </ul>
          </section>

          <section class="mb-8">
            <h2 class="text-2xl font-semibold text-gray-900 mb-4">
              3. Detailný popis jednotlivých práv
            </h2>

            <div class="space-y-6">
              <div class="border-l-4 border-blue-400 pl-6">
                <h3 class="text-xl font-medium text-gray-900 mb-2">
                  3.1 Právo na prístup k údajom
                </h3>
                <p class="text-gray-700 leading-relaxed mb-2">
                  Máte právo získať od nás potvrdenie, či spracovávame vaše
                  osobné údaje, a ak áno, máte právo na prístup k týmto údajom a
                  k nasledujúcim informáciám:
                </p>
                <ul class="list-disc pl-6 text-gray-700 space-y-1">
                  <li>Účely spracovania</li>
                  <li>Kategórie dotknutých osobných údajov</li>
                  <li>Príjemcovia údajov</li>
                  <li>Doba uchovávania</li>
                  <li>Zdroj údajov</li>
                </ul>
              </div>

              <div class="border-l-4 border-green-400 pl-6">
                <h3 class="text-xl font-medium text-gray-900 mb-2">
                  3.2 Právo na opravu údajov
                </h3>
                <p class="text-gray-700 leading-relaxed">
                  Môžete požiadať o opravu nesprávnych osobných údajov alebo
                  doplnenie neúplných údajov. Opravu vykonáme bez zbytočného
                  odkladu.
                </p>
              </div>

              <div class="border-l-4 border-red-400 pl-6">
                <h3 class="text-xl font-medium text-gray-900 mb-2">
                  3.3 Právo na vymazanie ("právo byť zabudnutý")
                </h3>
                <p class="text-gray-700 leading-relaxed mb-2">
                  Môžete požiadať o vymazanie svojich osobných údajov, ak:
                </p>
                <ul class="list-disc pl-6 text-gray-700 space-y-1">
                  <li>Údaje už nie sú potrebné na pôvodný účel</li>
                  <li>Odvoláte súhlas a neexistuje iný právny základ</li>
                  <li>Údaje boli spracovávané nezákonne</li>
                  <li>Vymazanie je potrebné na splnenie zákonnej povinnosti</li>
                </ul>
              </div>

              <div class="border-l-4 border-purple-400 pl-6">
                <h3 class="text-xl font-medium text-gray-900 mb-2">
                  3.4 Právo na prenosnosť údajov
                </h3>
                <p class="text-gray-700 leading-relaxed">
                  Máte právo získať svoje osobné údaje v štruktúrovanom, bežne
                  používanom a strojovo čitateľnom formáte a právo preniesť
                  tieto údaje inému správcovi.
                </p>
              </div>
            </div>
          </section>

          <section class="mb-8">
            <h2 class="text-2xl font-semibold text-gray-900 mb-4">
              4. Súhlas a jeho odvolanie
            </h2>

            <div
              class="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4"
            >
              <h3 class="text-lg font-medium text-yellow-800 mb-2">
                Dôležité:
              </h3>
              <p class="text-yellow-700">
                Súhlas môžete kedykoľvek odvolať rovnako jednoducho, ako ste ho
                udelili. Odvolanie súhlasu neovplyvní zákonnosť spracovania
                založeného na súhlase pred jeho odvolaním.
              </p>
            </div>

            <h3 class="text-xl font-medium text-gray-900 mb-3">
              4.1 Ako odvolať súhlas
            </h3>
            <ul class="list-disc pl-6 text-gray-700 space-y-2">
              <li>V nastaveniach svojho účtu</li>
              <li>Kliknutím na odkaz v marketingovom e-maile</li>
              <li>E-mailom na adresu privacy@topbyt.sk</li>
              <li>Prostredníctvom kontaktného formulára</li>
            </ul>
          </section>

          <section class="mb-8">
            <h2 class="text-2xl font-semibold text-gray-900 mb-4">
              5. Právo podať sťažnosť
            </h2>
            <p class="text-gray-700 leading-relaxed mb-4">
              Ak sa domnievate, že spracovanie vašich osobných údajov porušuje
              GDPR, máte právo podať sťažnosť dozornému orgánu:
            </p>

            <div class="bg-gray-50 p-4 rounded-lg">
              <h3 class="font-semibold text-gray-900 mb-2">
                Úrad na ochranu osobných údajov SR
              </h3>
              <p class="text-gray-700 mb-1">
                <strong>Adresa:</strong> Hraničná 12, 820 07 Bratislava 27
              </p>
              <p class="text-gray-700 mb-1">
                <strong>Telefón:</strong> +421 2 32 31 32 14
              </p>
              <p class="text-gray-700 mb-1">
                <strong>E-mail:</strong> statny.dozor@pdp.gov.sk
              </p>
              <p class="text-gray-700">
                <strong>Web:</strong>
                <a
                  href="https://www.dataprotection.gov.sk"
                  class="text-orange-600 hover:text-orange-700"
                  >www.dataprotection.gov.sk</a
                >
              </p>
            </div>
          </section>

          <section class="mb-8">
            <h2 class="text-2xl font-semibold text-gray-900 mb-4">
              6. Automatizované rozhodovanie
            </h2>
            <p class="text-gray-700 leading-relaxed mb-4">
              Informujeme vás, že na našej platforme nepoužívame automatizované
              rozhodovanie vrátane profilovania, ktoré by malo právne účinky
              alebo by vás podobne významne ovplyvnilo.
            </p>
          </section>

          <section class="mb-8">
            <h2 class="text-2xl font-semibold text-gray-900 mb-4">
              7. Medzinárodné prenosy údajov
            </h2>
            <p class="text-gray-700 leading-relaxed mb-4">
              Vaše osobné údaje môžu byť prenášané do krajín mimo EÚ len v
              nasledujúcich prípadoch:
            </p>
            <ul class="list-disc pl-6 text-gray-700 space-y-2">
              <li>
                Krajina má rozhodnutie Európskej komisie o primeranej úrovni
                ochrany
              </li>
              <li>
                Sú zavedené vhodné záruky (napr. štandardné zmluvné doložky)
              </li>
              <li>Existuje výnimka pre špecifické situácie</li>
            </ul>
          </section>

          <section class="mb-8">
            <h2 class="text-2xl font-semibold text-gray-900 mb-4">
              8. Kontakt pre otázky o ochrane údajov
            </h2>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div class="bg-gray-50 p-4 rounded-lg">
                <h3 class="font-semibold text-gray-900 mb-2">
                  Správca osobných údajov
                </h3>
                <p class="text-gray-700 mb-1">Topbyt s.r.o.</p>
                <p class="text-gray-700 mb-1">[Adresa spoločnosti]</p>
                <p class="text-gray-700 mb-1">E-mail: privacy@topbyt.sk</p>
                <p class="text-gray-700">Telefón: +421 XXX XXX XXX</p>
              </div>

              <div class="bg-gray-50 p-4 rounded-lg">
                <h3 class="font-semibold text-gray-900 mb-2">
                  Zodpovedná osoba
                </h3>
                <p class="text-gray-700 mb-1">[Meno zodpovednej osoby]</p>
                <p class="text-gray-700 mb-1">
                  Pozícia: Zodpovedná osoba za ochranu údajov
                </p>
                <p class="text-gray-700 mb-1">E-mail: dpo@topbyt.sk</p>
                <p class="text-gray-700">Telefón: +421 XXX XXX XXX</p>
              </div>
            </div>
          </section>

          <section class="mb-8">
            <h2 class="text-2xl font-semibold text-gray-900 mb-4">
              9. Aktualizácie týchto zásad
            </h2>
            <p class="text-gray-700 leading-relaxed">
              Tieto zásady môžeme aktualizovať v súlade s vývojom našich služieb
              alebo zmenami v právnych predpisoch. O významných zmenách vás
              budeme informovať e-mailom alebo oznámením na platforme.
            </p>
          </section>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// Privacy protection policy page
definePageMeta({
  title: "Zásady ochrany súkromia - Topbyt",
  description:
    "Detailné informácie o vašich právach týkajúcich sa ochrany osobných údajov podľa GDPR",
});

const { setLegalPageSEO } = useSEO();
const lastUpdated = "1. január 2025";

// Set SEO for this page
onMounted(() => {
  setLegalPageSEO(
    "Zásady ochrany súkromia",
    "Detailné informácie o vašich právach týkajúcich sa ochrany osobných údajov podľa GDPR na platforme Topbyt",
    "zasady-ochrany-sukromia"
  );
});
</script>
