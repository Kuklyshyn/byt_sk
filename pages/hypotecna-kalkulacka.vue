<template>
  <div class="bg-gray-50">
    <!-- Hero -->
    <section class="bg-gradient-to-br from-orange-500 to-orange-600 text-white">
      <div class="max-w-5xl mx-auto px-4 py-12 sm:py-16 text-center">
        <h1 class="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
          Hypotekárna kalkulačka
        </h1>
        <p class="text-lg sm:text-xl text-orange-100 max-w-3xl mx-auto">
          Vypočítajte si mesačnú splátku hypotéky, preplatok na úrokoch a
          splátkový kalendár. Zadajte cenu nehnuteľnosti, vlastné zdroje, úrok
          a dobu splácania.
        </p>
      </div>
    </section>

    <div class="max-w-6xl mx-auto px-4 py-10 space-y-12">
      <nav aria-label="Omrvinková navigácia" class="text-sm text-gray-600">
        <ol class="flex items-center gap-2">
          <li>
            <NuxtLink to="/" class="hover:text-orange-500">Domov</NuxtLink>
          </li>
          <li aria-hidden="true">›</li>
          <li class="text-gray-900 font-medium">Hypotekárna kalkulačka</li>
        </ol>
      </nav>

      <MortgageCalculator locale="sk" />

      <!-- Ukrainian shortcut -->
      <aside
        class="rounded-2xl bg-white border border-gray-100 p-6 flex flex-col sm:flex-row sm:items-center gap-4 justify-between"
      >
        <div>
          <p class="font-semibold text-gray-900">🇺🇦 Hypotéka pre Ukrajincov na Slovensku</p>
          <p class="text-sm text-gray-600" lang="uk">
            Калькулятор іпотеки українською та поради щодо купівлі житла в
            Словаччині.
          </p>
        </div>
        <NuxtLink
          to="/ukrajinci"
          lang="uk"
          class="shrink-0 inline-flex items-center justify-center px-5 py-3 rounded-xl bg-orange-500 text-white font-semibold hover:bg-orange-600 transition-colors"
        >
          Відкрити сторінку →
        </NuxtLink>
      </aside>

      <!-- Explanation -->
      <article class="bg-white rounded-2xl border border-gray-100 p-6 sm:p-10 space-y-6">
        <h2 class="text-2xl font-bold text-gray-900">
          Ako funguje výpočet hypotéky
        </h2>
        <p class="text-gray-700 leading-relaxed">
          Kalkulačka počíta s <strong>anuitným splácaním</strong>: každý mesiac
          platíte rovnakú splátku. Na začiatku tvoria väčšiu časť úroky, s
          postupným znižovaním dlhu rastie podiel istiny. Splátku určuje výška
          úveru, ročná úroková sadzba a doba splácania.
        </p>
        <div class="rounded-xl bg-gray-50 p-4 font-mono text-sm text-gray-800 overflow-x-auto">
          splátka = úver × r × (1 + r)<sup>n</sup> ÷ ((1 + r)<sup>n</sup> − 1)
          <br />
          r = ročná sadzba ÷ 12, n = počet mesiacov
        </div>

        <h3 class="text-xl font-semibold text-gray-900">Na čo si dať pozor</h3>
        <ul class="list-disc pl-5 space-y-2 text-gray-700">
          <li>
            <strong>Vlastné zdroje.</strong> Banky bežne financujú do 80 %
            hodnoty nehnuteľnosti (LTV), v obmedzenom podiele prípadov aj viac.
            Počítajte teda s vlastnými zdrojmi aspoň 20 % ceny, plus náklady
            na kúpu.
          </li>
          <li>
            <strong>Fixácia sadzby.</strong> Úrok je zvyčajne fixovaný na 1 až
            10 rokov. Po skončení fixácie sa sadzba môže zmeniť, preto si
            pozrite tabuľku „Čo ak sa zmení úrok?“ v kalkulačke.
          </li>
          <li>
            <strong>Mimoriadne splátky.</strong> Aj malá pravidelná
            mimoriadna splátka skráti splácanie a zníži preplatok. Podmienky a
            prípadné poplatky si overte vo svojej banke.
          </li>
          <li>
            <strong>Bonita.</strong> Banka posudzuje príjem, ostatné úvery a
            výdavky domácnosti. Splátka by nemala zaťažiť rozpočet natoľko, aby
            ste nezvládli ani mierny rast úrokov.
          </li>
        </ul>

        <h3 class="text-xl font-semibold text-gray-900">
          Ďalšie náklady pri kúpe nehnuteľnosti
        </h3>
        <p class="text-gray-700 leading-relaxed">
          Okrem ceny a splátok rátajte s poplatkom za návrh na vklad do
          katastra, odhadom hodnoty nehnuteľnosti pre banku, poistením
          nehnuteľnosti, prípadne províziou realitnej kancelárie a právnym
          zastúpením. Na Slovensku sa pri kúpe neplatí daň z prevodu
          nehnuteľností. Aktuálne sadzby poplatkov vždy overte na stránke
          katastra a v banke.
        </p>
      </article>

      <!-- FAQ -->
      <section aria-labelledby="faq-title">
        <h2 id="faq-title" class="text-2xl font-bold text-gray-900 mb-4">
          Často kladené otázky
        </h2>
        <div class="space-y-3">
          <details
            v-for="item in faq"
            :key="item.q"
            class="group bg-white rounded-xl border border-gray-100 p-5"
          >
            <summary
              class="cursor-pointer select-none font-semibold text-gray-900 flex justify-between gap-4"
            >
              {{ item.q }}
              <span class="text-orange-500 group-open:rotate-45 transition-transform">+</span>
            </summary>
            <p class="mt-3 text-gray-700 leading-relaxed">{{ item.a }}</p>
          </details>
        </div>
      </section>

      <!-- Related -->
      <section class="grid sm:grid-cols-2 gap-4">
        <NuxtLink
          to="/properties"
          class="rounded-2xl bg-primary-teal text-white p-6 hover:opacity-95 transition"
        >
          <p class="text-lg font-semibold mb-1">Nájdite nehnuteľnosť</p>
          <p class="text-sm text-teal-100">
            Prehliadajte byty, domy a pozemky z celého Slovenska →
          </p>
        </NuxtLink>
        <NuxtLink
          to="/blog"
          class="rounded-2xl bg-white border border-gray-100 p-6 hover:shadow-lg transition"
        >
          <p class="text-lg font-semibold text-gray-900 mb-1">Blog o bývaní a financovaní</p>
          <p class="text-sm text-gray-600">
            Rady k hypotékam, fixácii a kúpe nehnuteľnosti →
          </p>
        </NuxtLink>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
const config = useRuntimeConfig();
const siteUrl = config.public.siteUrl;

const faq = [
  {
    q: "Ako sa vypočíta mesačná splátka hypotéky?",
    a: "Pri anuitnom splácaní sa splátka vypočíta zo sumy úveru, mesačnej úrokovej sadzby a počtu mesiacov podľa vzorca uvedeného vyššie. Splátka zostáva rovnaká po celú dobu fixácie, mení sa len pomer úrokov a istiny.",
  },
  {
    q: "Koľko vlastných zdrojov potrebujem na hypotéku?",
    a: "Banky bežne požadujú aspoň 20 % z hodnoty nehnuteľnosti ako vlastné zdroje (úver do 80 % LTV). V obmedzenom podiele prípadov je možné financovanie aj vyššie. K tomu si pripravte rezervu na poplatky, poistenie a zariadenie.",
  },
  {
    q: "Čo je fixácia úrokovej sadzby?",
    a: "Je to obdobie, počas ktorého banka garantuje dohodnutú úrokovú sadzbu. Najčastejšie sa fixuje na 1, 3, 5 alebo 10 rokov. Po jej skončení sa sadzba prehodnotí a vaša splátka sa môže zmeniť.",
  },
  {
    q: "Oplatia sa mimoriadne splátky hypotéky?",
    a: "Áno, každá mimoriadna splátka znižuje istinu, z ktorej sa počítajú úroky, takže skracuje splácanie a znižuje preplatok. Vyskúšajte to v rozšírených nastaveniach kalkulačky a overte si podmienky vo svojej banke.",
  },
  {
    q: "Aké ďalšie náklady sú pri kúpe nehnuteľnosti?",
    a: "Najmä poplatok za vklad do katastra, odhad nehnuteľnosti pre banku, poistenie, prípadná provízia realitnej kancelárie a právne služby. Na Slovensku sa neplatí daň z prevodu nehnuteľností.",
  },
  {
    q: "Môže hypotéku získať aj cudzinec?",
    a: "Áno, cudzinci môžu o hypotéku žiadať, no podmienky (druh pobytu, história príjmu, mena príjmu) sa líšia podľa banky. Informácie pre ľudí z Ukrajiny nájdete na samostatnej stránke.",
  },
];

const title = "Hypotekárna kalkulačka – výpočet splátky hypotéky | Topbyt";
const description =
  "Online hypotekárna kalkulačka: vypočítajte mesačnú splátku, preplatok na úrokoch a splátkový kalendár. Zahŕňa mimoriadne splátky a porovnanie podľa úroku.";

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogUrl: `${siteUrl}/hypotecna-kalkulacka`,
  twitterTitle: title,
  twitterDescription: description,
});

useHead({
  link: [{ key: "canonical", rel: "canonical", href: `${siteUrl}/hypotecna-kalkulacka` }],
  script: [
    {
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebApplication",
            name: "Hypotekárna kalkulačka Topbyt",
            url: `${siteUrl}/hypotecna-kalkulacka`,
            applicationCategory: "FinanceApplication",
            operatingSystem: "Web",
            inLanguage: "sk",
            offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
          },
          {
            "@type": "FAQPage",
            mainEntity: faq.map((item) => ({
              "@type": "Question",
              name: item.q,
              acceptedAnswer: { "@type": "Answer", text: item.a },
            })),
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Domov", item: siteUrl },
              {
                "@type": "ListItem",
                position: 2,
                name: "Hypotekárna kalkulačka",
                item: `${siteUrl}/hypotecna-kalkulacka`,
              },
            ],
          },
        ],
      }),
    },
  ],
});
</script>
