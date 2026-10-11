<template>
  <div :lang="locale" class="space-y-8">
    <div class="grid lg:grid-cols-5 gap-6">
      <!-- Inputs -->
      <form
        class="lg:col-span-3 bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-6"
        @submit.prevent
      >
        <div class="grid sm:grid-cols-2 gap-4">
          <label class="block">
            <span class="block text-sm font-medium text-gray-700 mb-1">{{
              t.price
            }}</span>
            <div class="relative">
              <input
                v-model.number="price"
                type="number"
                inputmode="decimal"
                min="0"
                step="1000"
                class="w-full rounded-lg border border-gray-300 px-4 py-3 pr-10 focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
              <span class="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">€</span>
            </div>
          </label>

          <label class="block">
            <span class="block text-sm font-medium text-gray-700 mb-1">{{
              t.downPayment
            }}</span>
            <div class="relative">
              <input
                v-model.number="downPayment"
                type="number"
                inputmode="decimal"
                min="0"
                step="1000"
                class="w-full rounded-lg border border-gray-300 px-4 py-3 pr-10 focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
              <span class="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">€</span>
            </div>
            <div class="mt-2 flex flex-wrap items-center gap-2 text-xs">
              <span class="text-gray-500">{{ downPaymentPercent }} %</span>
              <button
                v-for="pct in [10, 20, 30]"
                :key="pct"
                type="button"
                class="px-2 py-1 rounded-full border border-gray-200 text-gray-600 hover:border-orange-400 hover:text-orange-600"
                @click="setDownPaymentPercent(pct)"
              >
                {{ pct }} %
              </button>
            </div>
          </label>
        </div>

        <div class="grid sm:grid-cols-2 gap-6">
          <div>
            <div class="flex items-baseline justify-between mb-1">
              <label for="mc-rate" class="text-sm font-medium text-gray-700">{{
                t.rate
              }}</label>
              <div class="flex items-center gap-1">
                <input
                  v-model.number="rate"
                  type="number"
                  inputmode="decimal"
                  min="0"
                  max="20"
                  step="0.05"
                  class="w-20 rounded-lg border border-gray-300 px-2 py-1 text-right focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
                <span class="text-gray-500">%</span>
              </div>
            </div>
            <input
              id="mc-rate"
              v-model.number="rate"
              type="range"
              min="0.5"
              max="10"
              step="0.05"
              class="w-full accent-orange-500"
            />
          </div>

          <div>
            <div class="flex items-baseline justify-between mb-1">
              <label for="mc-years" class="text-sm font-medium text-gray-700">{{
                t.years
              }}</label>
              <div class="flex items-center gap-1">
                <input
                  v-model.number="years"
                  type="number"
                  inputmode="numeric"
                  min="1"
                  max="40"
                  step="1"
                  class="w-20 rounded-lg border border-gray-300 px-2 py-1 text-right focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
                <span class="text-gray-500">{{ t.yearsShort }}</span>
              </div>
            </div>
            <input
              id="mc-years"
              v-model.number="years"
              type="range"
              min="5"
              max="40"
              step="1"
              class="w-full accent-orange-500"
            />
          </div>
        </div>

        <details class="group rounded-xl bg-gray-50 p-4">
          <summary
            class="cursor-pointer select-none text-sm font-semibold text-gray-800"
          >
            {{ t.advanced }}
          </summary>
          <div class="mt-4 grid sm:grid-cols-2 gap-4">
            <label class="block">
              <span class="block text-sm text-gray-700 mb-1">{{ t.extra }}</span>
              <input
                v-model.number="extraMonthly"
                type="number"
                inputmode="decimal"
                min="0"
                step="10"
                class="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </label>
            <label class="block">
              <span class="block text-sm text-gray-700 mb-1">{{ t.fees }}</span>
              <input
                v-model.number="monthlyFees"
                type="number"
                inputmode="decimal"
                min="0"
                step="1"
                class="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </label>
            <label class="block">
              <span class="block text-sm text-gray-700 mb-1">{{ t.upfront }}</span>
              <input
                v-model.number="upfrontFee"
                type="number"
                inputmode="decimal"
                min="0"
                step="10"
                class="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </label>
            <label class="block">
              <span class="block text-sm text-gray-700 mb-1">{{ t.income }}</span>
              <input
                v-model.number="income"
                type="number"
                inputmode="decimal"
                min="0"
                step="50"
                class="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </label>
          </div>
        </details>
      </form>

      <!-- Result -->
      <aside
        class="lg:col-span-2 rounded-2xl bg-primary-teal text-white p-6 flex flex-col"
        aria-live="polite"
      >
        <p class="text-sm text-teal-100">{{ t.monthly }}</p>
        <p class="text-4xl sm:text-5xl font-bold mt-1">
          {{ money(result.monthlyTotal) }}
        </p>
        <p v-if="extra > 0 || fees > 0" class="text-xs text-teal-200 mt-1">
          {{ t.instalment }}: {{ money(result.monthlyPayment) }}
        </p>

        <dl class="mt-6 space-y-3 text-sm">
          <div class="flex justify-between gap-4">
            <dt class="text-teal-100">{{ t.loan }}</dt>
            <dd class="font-semibold">{{ money(result.loan) }}</dd>
          </div>
          <div class="flex justify-between gap-4">
            <dt class="text-teal-100">{{ t.ltv }}</dt>
            <dd class="font-semibold">{{ result.ltv }} %</dd>
          </div>
          <div class="flex justify-between gap-4">
            <dt class="text-teal-100">{{ t.totalInterest }}</dt>
            <dd class="font-semibold">{{ money(result.totalInterest) }}</dd>
          </div>
          <div class="flex justify-between gap-4">
            <dt class="text-teal-100">{{ t.totalPaid }}</dt>
            <dd class="font-semibold">{{ money(result.totalPaid) }}</dd>
          </div>
          <div class="flex justify-between gap-4">
            <dt class="text-teal-100">{{ t.term }}</dt>
            <dd class="font-semibold">{{ termLabel }}</dd>
          </div>
        </dl>

        <!-- Principal vs interest -->
        <div class="mt-6" v-if="result.loan > 0">
          <div class="h-3 rounded-full overflow-hidden bg-white/20 flex">
            <div class="bg-orange-400" :style="{ width: principalShare + '%' }"></div>
            <div class="bg-teal-300" :style="{ width: 100 - principalShare + '%' }"></div>
          </div>
          <div class="flex justify-between text-xs text-teal-100 mt-2">
            <span><span class="inline-block w-2 h-2 rounded-full bg-orange-400 mr-1"></span>{{ t.principal }} {{ principalShare }} %</span>
            <span><span class="inline-block w-2 h-2 rounded-full bg-teal-300 mr-1"></span>{{ t.interest }} {{ 100 - principalShare }} %</span>
          </div>
        </div>

        <p
          v-if="result.monthsSaved > 0"
          class="mt-4 rounded-lg bg-white/10 p-3 text-sm"
        >
          {{ t.savings(money(result.interestSaved), savedLabel) }}
        </p>

        <p
          v-if="dstiPercent !== null"
          class="mt-4 rounded-lg bg-white/10 p-3 text-sm"
        >
          {{ t.dsti(dstiPercent) }}
        </p>

        <button
          type="button"
          class="mt-auto pt-6 text-left text-sm text-teal-100 underline hover:text-white"
          @click="copyLink"
        >
          {{ copied ? t.copied : t.share }}
        </button>
      </aside>
    </div>

    <!-- Warnings -->
    <div
      v-if="result.ltv > 80"
      class="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900"
    >
      {{ t.ltvWarning }}
    </div>

    <!-- Rate sensitivity -->
    <section
      v-if="result.loan > 0"
      class="bg-white rounded-2xl shadow-sm border border-gray-100 p-6"
    >
      <h3 class="text-lg font-semibold text-gray-900 mb-1">{{ t.sensitivity }}</h3>
      <p class="text-sm text-gray-600 mb-4">{{ t.sensitivityHint }}</p>
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div
          v-for="row in sensitivity"
          :key="row.rate"
          class="rounded-xl border p-3 text-center"
          :class="row.delta === 0 ? 'border-orange-300 bg-orange-50' : 'border-gray-200'"
        >
          <p class="text-xs text-gray-500">{{ formatRate(row.rate) }} %</p>
          <p class="text-lg font-semibold text-gray-900">{{ money(row.payment) }}</p>
        </div>
      </div>
    </section>

    <!-- Schedule -->
    <section
      v-if="result.yearly.length"
      class="bg-white rounded-2xl shadow-sm border border-gray-100 p-6"
    >
      <h3 class="text-lg font-semibold text-gray-900 mb-4">{{ t.schedule }}</h3>
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="text-left text-gray-500 border-b border-gray-200">
              <th class="py-2 pr-4 font-medium">{{ t.year }}</th>
              <th class="py-2 pr-4 font-medium text-right">{{ t.paid }}</th>
              <th class="py-2 pr-4 font-medium text-right">{{ t.principal }}</th>
              <th class="py-2 pr-4 font-medium text-right">{{ t.interest }}</th>
              <th class="py-2 font-medium text-right">{{ t.balance }}</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="row in visibleYears"
              :key="row.year"
              class="border-b border-gray-100 last:border-0"
            >
              <td class="py-2 pr-4 text-gray-700">{{ row.year }}.</td>
              <td class="py-2 pr-4 text-right">{{ money(row.payment) }}</td>
              <td class="py-2 pr-4 text-right">{{ money(row.principal) }}</td>
              <td class="py-2 pr-4 text-right text-gray-500">{{ money(row.interest) }}</td>
              <td class="py-2 text-right font-medium">{{ money(row.balance) }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <button
        v-if="result.yearly.length > 10"
        type="button"
        class="mt-4 text-sm font-medium text-orange-600 hover:text-orange-700"
        @click="showAllYears = !showAllYears"
      >
        {{ showAllYears ? t.showLess : t.showAll(result.yearly.length) }}
      </button>
    </section>

    <p class="text-xs text-gray-500 leading-relaxed">{{ t.disclaimer }}</p>
  </div>
</template>

<script setup lang="ts">
import { calculateMortgage, rateSensitivity } from "~/utils/mortgage";

type Locale = "sk" | "uk";

const props = withDefaults(
  defineProps<{
    locale?: Locale;
    /** Keep the inputs in the URL so a result can be shared */
    syncUrl?: boolean;
  }>(),
  { locale: "sk", syncUrl: true }
);

const route = useRoute();
const router = useRouter();

const toNumber = (value: unknown, fallback: number) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
};
const fromQuery = (key: string, fallback: number) =>
  toNumber(Array.isArray(route.query[key]) ? route.query[key]![0] : route.query[key], fallback);

// --- State -------------------------------------------------------------
const price = ref(fromQuery("price", 150000));
const downPayment = ref(fromQuery("down", 30000));
const rate = ref(fromQuery("rate", 4));
const years = ref(fromQuery("years", 30));
const extraMonthly = ref(fromQuery("extra", 0));
const monthlyFees = ref(fromQuery("fees", 0));
const upfrontFee = ref(fromQuery("upfront", 0));
const income = ref(fromQuery("income", 0));
const showAllYears = ref(false);
const copied = ref(false);

// Inputs cleared by the user become "" → treat as 0
const num = (value: unknown) => Math.max(toNumber(value, 0), 0);
const extra = computed(() => num(extraMonthly.value));
const fees = computed(() => num(monthlyFees.value));

const result = computed(() =>
  calculateMortgage({
    price: num(price.value),
    downPayment: num(downPayment.value),
    annualRate: Math.min(num(rate.value), 30),
    years: Math.min(Math.max(num(years.value), 1), 40),
    extraMonthly: extra.value,
    monthlyFees: fees.value,
    upfrontFee: num(upfrontFee.value),
  })
);

const downPaymentPercent = computed(() =>
  num(price.value) > 0
    ? Math.round((Math.min(num(downPayment.value), num(price.value)) / num(price.value)) * 100)
    : 0
);

const setDownPaymentPercent = (pct: number) => {
  downPayment.value = Math.round((num(price.value) * pct) / 100);
};

const sensitivity = computed(() =>
  rateSensitivity(
    result.value.loan,
    Math.min(num(rate.value), 30),
    Math.min(Math.max(num(years.value), 1), 40)
  )
);

const principalShare = computed(() => {
  const total = result.value.loan + result.value.totalInterest;
  return total > 0 ? Math.round((result.value.loan / total) * 100) : 100;
});

const dstiPercent = computed(() => {
  const net = num(income.value);
  if (net <= 0 || result.value.loan <= 0) return null;
  return Math.round((result.value.monthlyTotal / net) * 100);
});

const visibleYears = computed(() =>
  showAllYears.value ? result.value.yearly : result.value.yearly.slice(0, 10)
);

// --- Localisation --------------------------------------------------------
const dictionaries = {
  sk: {
    price: "Cena nehnuteľnosti",
    downPayment: "Vlastné zdroje",
    rate: "Úroková sadzba p. a.",
    years: "Doba splácania",
    yearsShort: "r.",
    advanced: "Rozšírené nastavenia (mimoriadne splátky, poplatky, príjem)",
    extra: "Mimoriadna splátka mesačne (€)",
    fees: "Mesačné poplatky a poistenie (€)",
    upfront: "Jednorazový poplatok za úver (€)",
    income: "Čistý mesačný príjem domácnosti (€)",
    monthly: "Mesačná splátka",
    instalment: "Samotná splátka úveru",
    loan: "Výška úveru",
    ltv: "LTV (úver / hodnota nehnuteľnosti)",
    totalInterest: "Preplatok na úrokoch",
    totalPaid: "Celkovo zaplatíte",
    term: "Splatíte za",
    principal: "Istina",
    interest: "Úroky",
    balance: "Zostatok",
    paid: "Zaplatené",
    year: "Rok",
    schedule: "Splátkový kalendár po rokoch",
    sensitivity: "Čo ak sa zmení úrok?",
    sensitivityHint:
      "Mesačná splátka pri rovnakej sume úveru a dobe splácania, ale inej úrokovej sadzbe (napr. po skončení fixácie).",
    ltvWarning:
      "Úver prevyšuje 80 % hodnoty nehnuteľnosti. Banky bežne financujú do 80 % a len v obmedzenom podiele prípadov viac, preto si pripravte vyššie vlastné zdroje.",
    showAll: (n: number) => `Zobraziť všetkých ${n} rokov`,
    showLess: "Zobraziť menej",
    share: "Skopírovať odkaz na tento výpočet",
    copied: "Odkaz skopírovaný ✓",
    disclaimer:
      "Výpočet je orientačný (anuitné splácanie, konštantná úroková sadzba počas celej doby). Skutočná ponuka banky závisí od fixácie, bonity, poplatkov a aktuálnych podmienok. Nejde o záväznú ponuku ani finančné poradenstvo.",
    savings: (saved: string, time: string) =>
      `Mimoriadnymi splátkami ušetríte na úrokoch ${saved} a úver splatíte o ${time} skôr.`,
    dsti: (pct: number) =>
      `Splátka tvorí približne ${pct} % vášho čistého príjmu. Banky pri posudzovaní zohľadňujú všetky záväzky domácnosti a rezervu na zvýšenie úrokov.`,
    months: (n: number) => `${n} mes.`,
    yearsMonths: (y: number, m: number) =>
      m ? `${y} r. ${m} mes.` : `${y} r.`,
  },
  uk: {
    price: "Ціна нерухомості",
    downPayment: "Власний внесок",
    rate: "Річна відсоткова ставка",
    years: "Строк кредиту",
    yearsShort: "р.",
    advanced: "Додаткові параметри (дострокові платежі, комісії, дохід)",
    extra: "Додатковий платіж щомісяця (€)",
    fees: "Щомісячні комісії та страхування (€)",
    upfront: "Одноразова комісія за кредит (€)",
    income: "Чистий щомісячний дохід сім'ї (€)",
    monthly: "Щомісячний платіж",
    instalment: "Власне платіж за кредитом",
    loan: "Сума кредиту",
    ltv: "LTV (кредит / вартість житла)",
    totalInterest: "Переплата за відсотками",
    totalPaid: "Усього ви виплатите",
    term: "Кредит буде погашено за",
    principal: "Тіло кредиту",
    interest: "Відсотки",
    balance: "Залишок",
    paid: "Виплачено",
    year: "Рік",
    schedule: "Графік платежів по роках",
    sensitivity: "А якщо ставка зміниться?",
    sensitivityHint:
      "Щомісячний платіж за тієї самої суми й строку, але за іншої ставки (наприклад, після завершення фіксації).",
    ltvWarning:
      "Кредит перевищує 80 % вартості житла. Банки зазвичай фінансують до 80 % і лише в обмеженій частці випадків більше, тож підготуйте більший власний внесок.",
    showAll: (n: number) => `Показати всі ${n} років`,
    showLess: "Показати менше",
    share: "Скопіювати посилання на цей розрахунок",
    copied: "Посилання скопійовано ✓",
    disclaimer:
      "Розрахунок орієнтовний (ануїтетні платежі, незмінна ставка протягом усього строку). Реальна пропозиція банку залежить від фіксації, платоспроможності, комісій та чинних умов. Це не є офіційною пропозицією чи фінансовою консультацією.",
    savings: (saved: string, time: string) =>
      `Завдяки додатковим платежам ви заощадите на відсотках ${saved} і погасите кредит на ${time} раніше.`,
    dsti: (pct: number) =>
      `Платіж становить приблизно ${pct} % вашого чистого доходу. Банки враховують усі зобов'язання сім'ї та запас на можливе зростання ставки.`,
    months: (n: number) => `${n} міс.`,
    yearsMonths: (y: number, m: number) =>
      m ? `${y} р. ${m} міс.` : `${y} р.`,
  },
} as const;

const t = computed(() => dictionaries[props.locale]);
const intlLocale = computed(() => (props.locale === "uk" ? "uk-UA" : "sk-SK"));

const money = (value: number) =>
  new Intl.NumberFormat(intlLocale.value, {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(value);

const formatRate = (value: number) =>
  new Intl.NumberFormat(intlLocale.value, { maximumFractionDigits: 2 }).format(value);

const formatDuration = (totalMonths: number) =>
  t.value.yearsMonths(Math.floor(totalMonths / 12), totalMonths % 12);

const termLabel = computed(() => formatDuration(result.value.months));
const savedLabel = computed(() => formatDuration(result.value.monthsSaved));

// --- Share link ------------------------------------------------------------
const queryFromState = () => ({
  price: String(num(price.value)),
  down: String(num(downPayment.value)),
  rate: String(num(rate.value)),
  years: String(num(years.value)),
  ...(extra.value ? { extra: String(extra.value) } : {}),
  ...(fees.value ? { fees: String(fees.value) } : {}),
  ...(num(upfrontFee.value) ? { upfront: String(num(upfrontFee.value)) } : {}),
  ...(num(income.value) ? { income: String(num(income.value)) } : {}),
});

let syncTimer: ReturnType<typeof setTimeout> | undefined;
if (props.syncUrl) {
  watch(
    [price, downPayment, rate, years, extraMonthly, monthlyFees, upfrontFee, income],
    () => {
      if (!import.meta.client) return;
      clearTimeout(syncTimer);
      syncTimer = setTimeout(() => {
        router.replace({ query: queryFromState() });
      }, 400);
    }
  );
}
onBeforeUnmount(() => clearTimeout(syncTimer));

const copyLink = async () => {
  const url = new URL(window.location.href);
  url.search = new URLSearchParams(queryFromState()).toString();
  try {
    await navigator.clipboard.writeText(url.toString());
    copied.value = true;
    setTimeout(() => (copied.value = false), 2000);
  } catch {
    window.prompt(t.value.share, url.toString());
  }
};
</script>
