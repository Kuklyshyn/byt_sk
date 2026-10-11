<template>
  <div class="bg-gray-50" lang="uk">
    <!-- Hero -->
    <section class="bg-gradient-to-br from-primary-teal to-teal-700 text-white">
      <div class="max-w-5xl mx-auto px-4 py-12 sm:py-16">
        <p class="inline-block mb-4 rounded-full bg-white/10 px-3 py-1 text-sm">
          🇺🇦 Українською · Topbyt.sk
        </p>
        <h1 class="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 leading-tight">
          Нерухомість у Словаччині для українців
        </h1>
        <p class="text-lg sm:text-xl text-teal-100 max-w-3xl">
          Як орендувати чи купити житло, що потрібно для іпотеки та скільки
          вона коштуватиме. Розрахуйте щомісячний платіж у калькуляторі нижче.
        </p>
        <div class="mt-8 flex flex-wrap gap-3">
          <a
            href="#calculator"
            class="px-6 py-3 rounded-xl bg-orange-500 font-semibold hover:bg-orange-600 transition-colors"
          >
            Калькулятор іпотеки
          </a>
          <NuxtLink
            to="/properties"
            class="px-6 py-3 rounded-xl bg-white/10 font-semibold hover:bg-white/20 transition-colors"
          >
            Переглянути оголошення
          </NuxtLink>
        </div>
      </div>
    </section>

    <div class="max-w-5xl mx-auto px-4 py-10 space-y-12">
      <nav aria-label="Навігація" class="text-sm text-gray-600">
        <ol class="flex items-center gap-2">
          <li>
            <NuxtLink to="/" hreflang="sk" class="hover:text-orange-500">Головна</NuxtLink>
          </li>
          <li aria-hidden="true">›</li>
          <li class="text-gray-900 font-medium">Для українців</li>
        </ol>
      </nav>

      <!-- Table of contents -->
      <nav
        aria-label="Зміст"
        class="rounded-2xl bg-white border border-gray-100 p-5 text-sm"
      >
        <p class="font-semibold text-gray-900 mb-2">На цій сторінці</p>
        <ul class="grid sm:grid-cols-2 gap-x-6 gap-y-1">
          <li v-for="item in toc" :key="item.id">
            <a :href="`#${item.id}`" class="text-orange-600 hover:underline">{{ item.label }}</a>
          </li>
        </ul>
      </nav>

      <!-- Quick answers -->
      <section id="short" class="grid md:grid-cols-3 gap-4">
        <div v-for="card in quick" :key="card.title" class="rounded-2xl bg-white border border-gray-100 p-6">
          <div class="text-3xl mb-3">{{ card.icon }}</div>
          <h2 class="font-semibold text-gray-900 mb-2">{{ card.title }}</h2>
          <p class="text-sm text-gray-700 leading-relaxed">{{ card.text }}</p>
        </div>
      </section>

      <!-- Rent -->
      <section id="rent" class="bg-white rounded-2xl border border-gray-100 p-6 sm:p-10 space-y-4">
        <h2 class="text-2xl font-bold text-gray-900">Оренда житла</h2>
        <p class="text-gray-700 leading-relaxed">
          Більшість українців, які переїхали до Словаччини, починають з оренди.
          Шукайте варіанти в розділі
          <NuxtLink to="/properties?transaction_type=rent" class="text-orange-600 hover:underline">оренда на Topbyt</NuxtLink>
          та уточнюйте умови ще до огляду.
        </p>
        <ul class="list-disc pl-5 space-y-2 text-gray-700">
          <li>Укладайте письмовий <strong>договір оренди</strong> (<em>nájomná zmluva</em>) і просіть переклад або допомогу перекладача, якщо чогось не розумієте.</li>
          <li>З'ясуйте, що входить до платежу: оренда окремо, <strong>комунальні послуги та енергії</strong> (<em>energie, zálohy</em>) окремо чи разом.</li>
          <li>Часто вимагають <strong>депозит</strong> (<em>kaucia</em>), зазвичай у розмірі одного-двох місячних платежів. Домовтеся письмово про умови його повернення.</li>
          <li>Під час заселення складіть <strong>акт передачі</strong> з показниками лічильників та описом стану житла (краще з фото).</li>
          <li>Не переказуйте гроші, поки не побачили квартиру й не перевірили, що особа, яка здає житло, справді має на це право.</li>
        </ul>
      </section>

      <!-- Buy -->
      <section id="buy" class="bg-white rounded-2xl border border-gray-100 p-6 sm:p-10 space-y-6">
        <h2 class="text-2xl font-bold text-gray-900">Купівля нерухомості: покроково</h2>
        <p class="text-gray-700 leading-relaxed">
          Словаччина не має загальної заборони на купівлю квартир і будинків
          іноземцями. Для сільськогосподарської та лісової землі діють окремі,
          суворіші правила, тож такі угоди обов'язково перевіряйте з юристом.
          Саме по собі володіння нерухомістю, як правило, не дає права на
          проживання в країні.
        </p>
        <ol class="space-y-4">
          <li v-for="(step, index) in steps" :key="step.title" class="flex gap-4">
            <span
              class="flex-none w-8 h-8 rounded-full bg-orange-500 text-white font-semibold flex items-center justify-center"
              >{{ index + 1 }}</span
            >
            <div>
              <h3 class="font-semibold text-gray-900">{{ step.title }}</h3>
              <p class="text-gray-700 text-sm leading-relaxed mt-1">{{ step.text }}</p>
            </div>
          </li>
        </ol>
        <div class="rounded-xl bg-amber-50 border border-amber-200 p-4 text-sm text-amber-900">
          <strong>Перед оплатою завжди перевіряйте виписку з кадастру (LV).</strong>
          Вона показує справжнього власника та обтяження (іпотека, арешт, право
          першочергового викупу). Виписку можна переглянути безкоштовно на
          <a
            href="https://www.katasterportal.sk"
            target="_blank"
            rel="noopener"
            class="underline"
            >katasterportal.sk</a
          >.
        </div>
      </section>

      <!-- Mortgage -->
      <section id="mortgage" class="bg-white rounded-2xl border border-gray-100 p-6 sm:p-10 space-y-4">
        <h2 class="text-2xl font-bold text-gray-900">Іпотека для іноземців і українців</h2>
        <p class="text-gray-700 leading-relaxed">
          Іпотеку у Словаччині видає банк, і забезпеченням завжди є нерухомість
          на території Словаччини. Чіткого «українського» стандарту немає:
          кожен банк оцінює статус перебування, історію доходу та валюту
          доходу по-своєму. Тому перед тим як шукати житло, зверніться
          принаймні у 2–3 банки й запитайте напряму.
        </p>
        <ul class="list-disc pl-5 space-y-2 text-gray-700">
          <li><strong>Статус перебування.</strong> Банки по-різному ставляться до тимчасового захисту (<em>dočasné útočisko</em>), тимчасового й постійного побуту. За повідомленням МВС Словаччини, тимчасовий захист для осіб, які залишили Україну, продовжено до 4 березня 2027 року; актуальну інформацію дивіться на <a href="https://www.minv.sk" target="_blank" rel="noopener" class="text-orange-600 hover:underline">minv.sk</a>.</li>
          <li><strong>Трудова історія й дохід.</strong> Вимоги до стажу на поточному місці роботи різняться залежно від банку (зазвичай від кількох місяців). Дохід у інших валютах приймають лише деякі банки, і не завжди в повному обсязі.</li>
          <li><strong>Власні кошти.</strong> Банки зазвичай фінансують до 80 % вартості житла (LTV), тобто потрібен внесок від 20 % плюс витрати на купівлю. У виняткових випадках частка може бути вищою, але такі кредити видають обмежено.</li>
          <li><strong>Можливі додаткові документи.</strong> Іноді просять довідку про кредитну історію з країни, де ви раніше працювали.</li>
        </ul>

        <h3 class="text-lg font-semibold text-gray-900 pt-2">Які документи зазвичай потрібні</h3>
        <ul class="grid sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-gray-700 list-disc pl-5">
          <li>Паспорт і документ, що підтверджує ваш статус/побут у Словаччині</li>
          <li>Трудовий договір і довідка роботодавця про дохід</li>
          <li>Виписки з рахунку за останні 3–6 місяців</li>
          <li>Інформація про наявні кредити та зобов'язання</li>
          <li>Попередній договір (<em>rezervačná zmluva</em>) або проєкт договору купівлі-продажу</li>
          <li>Виписка з кадастру (LV) та оцінка нерухомості (<em>odhad</em>)</li>
        </ul>
        <p class="text-sm text-gray-500">
          Остаточний перелік залежить від банку. Не існує гарантії схвалення,
          доки банк не розглянув вашу заявку.
        </p>
      </section>

      <!-- Calculator -->
      <section id="calculator" class="space-y-4 scroll-mt-20">
        <h2 class="text-2xl font-bold text-gray-900">Калькулятор іпотеки</h2>
        <p class="text-gray-700">
          Введіть ціну житла, власний внесок, відсоткову ставку та строк, щоб
          побачити орієнтовний щомісячний платіж, переплату та графік платежів.
          Ставки уточнюйте в банках: вони залежать від фіксації та вашого
          профілю.
        </p>
        <MortgageCalculator locale="uk" />
      </section>

      <!-- Glossary -->
      <section id="glossary" class="bg-white rounded-2xl border border-gray-100 p-6 sm:p-10">
        <h2 class="text-2xl font-bold text-gray-900 mb-4">Словник: словацькі терміни</h2>
        <div class="overflow-x-auto">
          <table class="w-full text-sm">
            <thead>
              <tr class="text-left text-gray-500 border-b border-gray-200">
                <th class="py-2 pr-4 font-medium">Словацькою</th>
                <th class="py-2 font-medium">Українською</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in glossary" :key="row[0]" class="border-b border-gray-100 last:border-0">
                <td class="py-2 pr-4 font-medium text-gray-900" lang="sk">{{ row[0] }}</td>
                <td class="py-2 text-gray-700">{{ row[1] }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- FAQ -->
      <section id="faq" aria-labelledby="faq-title">
        <h2 id="faq-title" class="text-2xl font-bold text-gray-900 mb-4">Часті запитання</h2>
        <div class="space-y-3">
          <details
            v-for="item in faq"
            :key="item.q"
            class="group bg-white rounded-xl border border-gray-100 p-5"
          >
            <summary class="cursor-pointer select-none font-semibold text-gray-900 flex justify-between gap-4">
              {{ item.q }}
              <span class="text-orange-500 group-open:rotate-45 transition-transform">+</span>
            </summary>
            <p class="mt-3 text-gray-700 leading-relaxed">{{ item.a }}</p>
          </details>
        </div>
      </section>

      <!-- Official resources -->
      <section id="links" class="bg-white rounded-2xl border border-gray-100 p-6 sm:p-10">
        <h2 class="text-2xl font-bold text-gray-900 mb-4">Корисні офіційні ресурси</h2>
        <ul class="space-y-2 text-gray-700">
          <li>
            <a href="https://www.minv.sk" target="_blank" rel="noopener" class="text-orange-600 hover:underline">Міністерство внутрішніх справ СР (minv.sk)</a>
            — статус тимчасового захисту та побут.
          </li>
          <li>
            <a href="https://www.slovensko.sk" target="_blank" rel="noopener" class="text-orange-600 hover:underline">Slovensko.sk</a>
            — державні послуги та інформація про вклад до кадастру.
          </li>
          <li>
            <a href="https://www.katasterportal.sk" target="_blank" rel="noopener" class="text-orange-600 hover:underline">Katasterportal.sk</a>
            — перевірка власників і виписки LV.
          </li>
        </ul>
        <p class="mt-6 text-sm text-gray-500 leading-relaxed">
          Інформація на цій сторінці має ознайомчий характер, не є юридичною чи
          фінансовою консультацією й актуальна станом на жовтень 2026 року.
          Правила, ставки та збори змінюються, тому перед підписанням договорів
          зверніться до адвоката або нотаря та до банку.
        </p>
      </section>

      <!-- CTA -->
      <section class="rounded-2xl bg-primary-teal text-white p-8 text-center">
        <h2 class="text-2xl font-bold mb-2">Готові шукати житло?</h2>
        <p class="text-teal-100 mb-5">Переглядайте квартири, будинки та ділянки по всій Словаччині.</p>
        <NuxtLink
          to="/properties"
          class="inline-block px-6 py-3 rounded-xl bg-orange-500 font-semibold hover:bg-orange-600 transition-colors"
        >
          Перейти до оголошень
        </NuxtLink>
        <p class="mt-4 text-sm text-teal-200" lang="sk">
          <NuxtLink to="/hypotecna-kalkulacka" class="underline">Hypotekárna kalkulačka (po slovensky)</NuxtLink>
          ·
          <NuxtLink to="/blog" class="underline">Blog</NuxtLink>
        </p>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
const config = useRuntimeConfig();
const siteUrl = config.public.siteUrl;
const pageUrl = `${siteUrl}/ukrajinci`;

const toc = [
  { id: "short", label: "Коротко" },
  { id: "rent", label: "Оренда" },
  { id: "buy", label: "Купівля покроково" },
  { id: "mortgage", label: "Іпотека" },
  { id: "calculator", label: "Калькулятор іпотеки" },
  { id: "glossary", label: "Словник" },
  { id: "faq", label: "Часті запитання" },
  { id: "links", label: "Офіційні ресурси" },
];

const quick = [
  {
    icon: "🏠",
    title: "Чи можна купити житло?",
    text: "Так, іноземці можуть купувати квартири й будинки. Для сільськогосподарської та лісової землі діють окремі обмеження.",
  },
  {
    icon: "🏦",
    title: "Чи дадуть іпотеку?",
    text: "Залежить від банку: враховують статус перебування, стаж і дохід. Найкраще поговорити з кількома банками наперед.",
  },
  {
    icon: "📑",
    title: "Коли ви стаєте власником?",
    text: "Право власності виникає після внесення (вкладу) до кадастру, а не в момент підписання договору.",
  },
];

const steps = [
  {
    title: "Оберіть житло та перевірте його",
    text: "Знайдіть варіанти в оголошеннях, огляньте об'єкт і запросіть виписку з кадастру (LV), щоб переконатися, хто власник і чи немає обтяжень.",
  },
  {
    title: "Попередній договір та завдаток",
    text: "Часто укладають резерваційний або попередній договір (rezervačná zmluva) із завдатком. Уважно прочитайте умови повернення коштів.",
  },
  {
    title: "Фінансування",
    text: "Якщо береться іпотека, банк оцінює вашу платоспроможність і нерухомість (odhad). На цьому етапі потрібні документи про дохід і статус.",
  },
  {
    title: "Договір купівлі-продажу",
    text: "Його готують адвокат, нотар або агентство. Просіть переклад і не підписуйте те, чого не розумієте. Розрахунки краще робити через адвокатське чи нотаріальне зберігання (úschova).",
  },
  {
    title: "Вклад до кадастру",
    text: "Подається заява на вклад до кадастру. Ви стаєте власником з моменту дозволу вкладу, зазвичай протягом близько 30 днів. Державний збір варто перевірити на офіційному сайті кадастру.",
  },
  {
    title: "Передача та реєстрація",
    text: "Підпишіть протокол передачі з показниками лічильників, перепишіть договори на енергії та оформіть страхування нерухомості (банк зазвичай його вимагає).",
  },
];

const glossary = [
  ["hypotéka", "іпотека, іпотечний кредит"],
  ["splátka", "щомісячний платіж"],
  ["úroková sadzba", "відсоткова ставка"],
  ["fixácia", "період фіксованої ставки"],
  ["vlastné zdroje", "власний внесок"],
  ["kúpna zmluva", "договір купівлі-продажу"],
  ["rezervačná zmluva", "договір резервування (попередній)"],
  ["nájomná zmluva", "договір оренди"],
  ["kaucia / zábezpeka", "депозит (застава) за оренду"],
  ["kataster", "кадастр (реєстр нерухомості)"],
  ["list vlastníctva (LV)", "виписка з кадастру про власність"],
  ["vklad do katastra", "внесення до кадастру (реєстрація власності)"],
  ["ťarcha", "обтяження (іпотека, арешт тощо)"],
  ["predkupné právo", "право першочергового викупу"],
  ["znalecký posudok / odhad", "оцінка нерухомості"],
  ["úschova", "зберігання коштів у адвоката/нотаря до завершення угоди"],
  ["realitná kancelária", "агентство нерухомості"],
  ["dočasné útočisko", "тимчасовий захист"],
];

const faq = [
  {
    q: "Чи може українець купити квартиру в Словаччині?",
    a: "Так. Для купівлі квартир і будинків іноземцями немає загальної заборони. Окремі, суворіші правила діють для сільськогосподарської та лісової землі, тож такі угоди перевіряйте з юристом.",
  },
  {
    q: "Чи дає купівля нерухомості право на проживання?",
    a: "Саме по собі володіння нерухомістю, як правило, не дає права на побут. Умови перебування визначає МВС Словаччини (minv.sk).",
  },
  {
    q: "Чи можна отримати іпотеку з тимчасовим захистом?",
    a: "Єдиного правила немає: це рішення банку. Він оцінює статус, стаж і дохід. Запитайте в кількох банках, які документи й умови вони вимагають саме для вашого статусу.",
  },
  {
    q: "Який потрібен власний внесок?",
    a: "Банки зазвичай фінансують до 80 % вартості житла, тобто потрібно мати щонайменше 20 % власних коштів плюс запас на витрати: збір за кадастр, оцінку, страхування, послуги юриста чи агентства.",
  },
  {
    q: "Коли я стаю власником?",
    a: "У момент дозволу вкладу до кадастру, а не після підписання договору. Тому гроші краще передавати через адвокатське або нотаріальне зберігання.",
  },
  {
    q: "Чи є податок при купівлі?",
    a: "У Словаччині не стягується податок на перехід права власності на нерухомість. Після купівлі власник сплачує щорічний податок на нерухомість до місцевої громади; ставки встановлює громада.",
  },
];

const title = "Нерухомість у Словаччині для українців: оренда, купівля, іпотека | Topbyt";
const description =
  "Гід для українців: як орендувати та купити житло у Словаччині, що потрібно для іпотеки, словник термінів і калькулятор іпотеки українською мовою.";

useHead({
  htmlAttrs: { lang: "uk" },
  link: [{ key: "canonical", rel: "canonical", href: pageUrl }],
  script: [
    {
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebPage",
            name: title,
            url: pageUrl,
            inLanguage: "uk",
            description,
          },
          {
            "@type": "FAQPage",
            inLanguage: "uk",
            mainEntity: faq.map((item) => ({
              "@type": "Question",
              name: item.q,
              acceptedAnswer: { "@type": "Answer", text: item.a },
            })),
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Головна", item: siteUrl },
              { "@type": "ListItem", position: 2, name: "Для українців", item: pageUrl },
            ],
          },
        ],
      }),
    },
  ],
});

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogUrl: pageUrl,
  ogLocale: "uk_UA",
  twitterTitle: title,
  twitterDescription: description,
});
</script>
