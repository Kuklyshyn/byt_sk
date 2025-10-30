<template>
  <div class="min-h-screen bg-gray-50">
    <div class="container mx-auto px-4 py-8">
      <div class="max-w-4xl mx-auto bg-white rounded-lg shadow-sm p-8">
        <h1 class="text-3xl font-bold text-gray-900 mb-6">
          Pomoc a často kladené otázky
        </h1>

        <div class="mb-8">
          <div class="relative">
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Hľadajte v nápovede..."
              class="w-full pl-4 pr-10 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            />
            <svg
              class="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div class="bg-orange-50 p-6 rounded-lg text-center">
            <div
              class="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center mx-auto mb-4"
            >
              <svg
                class="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                />
              </svg>
            </div>
            <h3 class="text-lg font-semibold text-gray-900 mb-2">
              Pridanie inzerátu
            </h3>
            <p class="text-gray-600 text-sm">
              Naučte sa, ako pridať a spravovať vaše inzeráty
            </p>
          </div>

          <div class="bg-blue-50 p-6 rounded-lg text-center">
            <div
              class="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mx-auto mb-4"
            >
              <svg
                class="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-3.582 8-8 8a8.959 8.959 0 01-4.906-1.471L3 21l2.471-5.094A8.959 8.959 0 013 12c0-4.418 3.582-8 8-8s8 3.582 8 8z"
                />
              </svg>
            </div>
            <h3 class="text-lg font-semibold text-gray-900 mb-2">
              Komunikácia
            </h3>
            <p class="text-gray-600 text-sm">
              Ako komunikovať s kupujúcimi a predávajúcimi
            </p>
          </div>

          <div class="bg-green-50 p-6 rounded-lg text-center">
            <div
              class="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center mx-auto mb-4"
            >
              <svg
                class="w-6 h-6 text-white"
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
            </div>
            <h3 class="text-lg font-semibold text-gray-900 mb-2">Bezpečnosť</h3>
            <p class="text-gray-600 text-sm">
              Tipy pre bezpečné nakupovanie a predávanie
            </p>
          </div>
        </div>

        <div class="space-y-6">
          <div
            v-for="category in filteredFaqCategories"
            :key="category.title"
            class="border border-gray-200 rounded-lg"
          >
            <button
              @click="toggleCategory(category.title)"
              class="w-full px-6 py-4 text-left bg-gray-50 hover:bg-gray-100 transition-colors flex items-center justify-between"
            >
              <h2 class="text-xl font-semibold text-gray-900">
                {{ category.title }}
              </h2>
              <svg
                class="w-5 h-5 text-gray-500 transition-transform"
                :class="{
                  'rotate-180': openCategories.includes(category.title),
                }"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>

            <div
              v-if="openCategories.includes(category.title)"
              class="px-6 py-4 space-y-4"
            >
              <div
                v-for="faq in category.faqs"
                :key="faq.question"
                class="border-b border-gray-100 last:border-b-0 pb-4 last:pb-0"
              >
                <h3 class="font-medium text-gray-900 mb-2">
                  {{ faq.question }}
                </h3>
                <div
                  class="text-gray-700 leading-relaxed"
                  v-html="faq.answer"
                ></div>
              </div>
            </div>
          </div>
        </div>

        <div class="mt-12 bg-gray-50 p-6 rounded-lg">
          <h2 class="text-xl font-semibold text-gray-900 mb-4">
            Nenašli ste odpoveď?
          </h2>
          <p class="text-gray-700 mb-4">Kontaktujte nás a radi vám pomôžeme:</p>
          <div class="flex flex-col sm:flex-row gap-4">
            <NuxtLink
              to="/legal/kontakt"
              class="inline-flex items-center px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
            >
              <svg
                class="w-4 h-4 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
              Kontaktovať podporu
            </NuxtLink>
            <a
              href="mailto:podpora@topbyt.sk"
              class="inline-flex items-center px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <svg
                class="w-4 h-4 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207"
                />
              </svg>
              podpora@topbyt.sk
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// Help and FAQ page
definePageMeta({
  title: "Pomoc - Bezplatná inzercia na Slovensku | Topbyt",
  description:
    "Často kladené otázky a nápoveda pre bezplatnú inzerciu na Slovensku. Predaj a kúpa nehnuteľností online - Topbyt.sk",
});

useHead({
  title: "Pomoc - Bezplatná inzercia na Slovensku | Topbyt",
  meta: [
    {
      name: "description",
      content:
        "Často kladené otázky a nápoveda pre bezplatnú inzerciu na Slovensku. Predaj a kúpa nehnuteľností online - Topbyt.sk",
    },
    {
      name: "keywords",
      content:
        "pomoc Topbyt, bezplatná inzercia na Slovensku, predaj a kúpa nehnuteľností online, inzeráty zdarma Topbyt.sk, FAQ",
    },
  ],
});

const searchQuery = ref("");
const openCategories = ref(["Začíname"]);

const faqCategories = [
  {
    title: "Začíname",
    faqs: [
      {
        question: "Ako sa zaregistrovať na Topbyt?",
        answer:
          'Registrácia je jednoduchá - kliknite na "Prihlásiť sa" a vyberte si registráciu cez Google účet alebo e-mail. Registrácia je bezplatná.',
      },
      {
        question: "Je používanie Topbyt bezplatné?",
        answer:
          "Áno, základné používanie Topbyt je úplne bezplatné. Môžete pridávať inzeráty, prezerať ponuky a komunikovať s ostatnými používateľmi bez poplatkov.",
      },
      {
        question: "Ako funguje Topbyt?",
        answer:
          "Topbyt je online trhové miesto, kde môžete predávať a kupovať rôzny tovar. Jednoducho pridajte inzerát s fotografiami a popisom, alebo prezerajte ponuky ostatných používateľov.",
      },
    ],
  },
  {
    title: "Pridávanie inzerátov",
    faqs: [
      {
        question: "Ako pridám inzerát?",
        answer:
          'Po prihlásení kliknite na "Pridať inzerát", vyplňte všetky potrebné informácie, pridajte fotografie a publikujte inzerát. Inzerát bude aktívny okamžite.',
      },
      {
        question: "Koľko fotografií môžem pridať?",
        answer:
          "K jednému inzerátu môžete pridať až 10 fotografií. Odporúčame pridať kvalitné fotografie z rôznych uhlov pre lepšiu prezentáciu tovaru.",
      },
      {
        question: "Môžem upraviť už publikovaný inzerát?",
        answer:
          'Áno, svoje inzeráty môžete kedykoľvek upraviť v sekcii "Moje inzeráty". Môžete zmeniť cenu, popis, pridať alebo odobrať fotografie.',
      },
      {
        question: "Ako dlho je inzerát aktívny?",
        answer:
          "Inzeráty sú aktívne 30 dní od publikovania. Po uplynutí tejto doby môžete inzerát obnoviť jedným klikom.",
      },
    ],
  },
  {
    title: "Nakupovanie",
    faqs: [
      {
        question: "Ako kontaktujem predávajúceho?",
        answer:
          'Kliknite na tlačidlo "Kontaktovať" v inzeráte. Môžete poslať správu cez našu platformu alebo použiť uvedené kontaktné údaje.',
      },
      {
        question: "Ako si môžem byť istý, že je predávajúci dôveryhodný?",
        answer:
          "Pozrite si profil predávajúceho, jeho hodnotenia a recenzie. Vždy sa stretávajte na verejnom mieste a dôkladne si tovar prezrite pred kúpou.",
      },
      {
        question: "Môžem vrátiť tovar?",
        answer:
          "Podmienky vrátenia sa dohodnite priamo s predávajúcim pred kúpou. Topbyt nezaručuje vrátenie tovaru, keďže sprostredkováva kontakt medzi súkromnými osobami.",
      },
    ],
  },
  {
    title: "Bezpečnosť",
    faqs: [
      {
        question: "Ako sa chrániť pred podvodníkmi?",
        answer:
          "Nikdy neposielajte peniaze vopred, stretávajte sa osobne na verejných miestach, dôkladne si prezrite tovar pred kúpou a dôverujte svojmu inštinktu.",
      },
      {
        question: "Čo robiť, ak narazím na podozrivý inzerát?",
        answer:
          'Nahláste podozrivý inzerát pomocou tlačidla "Nahlásiť" v inzeráte. Náš tím inzerát preverí a v prípade potreby ho odstráni.',
      },
      {
        question: "Kde sa bezpečne stretnúť s predávajúcim?",
        answer:
          "Odporúčame stretnutie na verejných miestach ako nákupné centrá, kaviarne alebo pred políciou. Nikdy sa nestretávajte v súkromných priestoroch.",
      },
    ],
  },
  {
    title: "Účet a nastavenia",
    faqs: [
      {
        question: "Ako zmením svoje kontaktné údaje?",
        answer:
          'Prejdite do "Môj profil" a upravte si kontaktné informácie. Nezabudnite zmeny uložiť.',
      },
      {
        question: "Ako si môžem zmazať účet?",
        answer:
          "Kontaktujte našu podporu na podpora@topbyt.sk s požiadavkou o zmazanie účtu. Účet zmažeme do 7 pracovných dní.",
      },
      {
        question: "Prečo nedostávam notifikácie?",
        answer:
          "Skontrolujte nastavenia notifikácií vo svojom profile a uistite sa, že máte správnu e-mailovú adresu. Skontrolujte aj spam priečinok.",
      },
    ],
  },
];

const toggleCategory = (categoryTitle: string) => {
  const index = openCategories.value.indexOf(categoryTitle);
  if (index > -1) {
    openCategories.value.splice(index, 1);
  } else {
    openCategories.value.push(categoryTitle);
  }
};

const filteredFaqCategories = computed(() => {
  if (!searchQuery.value) return faqCategories;

  return faqCategories
    .map((category) => ({
      ...category,
      faqs: category.faqs.filter(
        (faq) =>
          faq.question
            .toLowerCase()
            .includes(searchQuery.value.toLowerCase()) ||
          faq.answer.toLowerCase().includes(searchQuery.value.toLowerCase())
      ),
    }))
    .filter((category) => category.faqs.length > 0);
});
</script>
