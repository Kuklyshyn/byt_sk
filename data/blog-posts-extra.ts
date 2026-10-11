import type { BlogPost } from "~/types/blog";

// Newer articles live here to keep the original data file readable.
export const extraBlogPosts: BlogPost[] = [
  {
    id: "16",
    slug: "ako-vypocitat-splatku-hypoteky",
    title: "Ako vypočítať splátku hypotéky: vzorec, príklad a tipy",
    excerpt:
      "Mesačná splátka hypotéky závisí od sumy úveru, úroku a doby splácania. Ukážeme vám vzorec, konkrétny príklad a ako ušetriť mimoriadnymi splátkami.",
    content: `Pred návštevou banky sa oplatí vedieť, s akou splátkou môžete približne rátať. Výpočet je jednoduchší, než sa zdá.

## Z čoho sa splátka skladá

Väčšina hypoték sa spláca **anuitne**: každý mesiac platíte rovnakú sumu, ktorá obsahuje úrok a časť istiny. Na začiatku tvoria väčšinu splátky úroky, postupne rastie podiel istiny.

## Vzorec

Mesačná splátka = úver × r × (1 + r)^n ÷ ((1 + r)^n − 1), kde r je ročná sadzba delená 12 a n je počet mesiacov.

## Príklad

Kupujete byt za 150 000 €, vlastné zdroje máte 30 000 €, takže úver je 120 000 € na 30 rokov. Pri rôznych úrokových sadzbách vychádza splátka približne takto:

- 3 % – 506 € mesačne, preplatok na úrokoch asi 62 100 €
- 4 % – 573 € mesačne, preplatok asi 86 200 €
- 5 % – 644 € mesačne, preplatok asi 111 900 €
- 6 % – 719 € mesačne, preplatok asi 139 000 €

Rozdiel jedného percentuálneho bodu je teda na mesačnej splátke desiatky eur a na celkovom preplatku desiatky tisíc.

## Vplyv doby splácania

Pri rovnakom úvere 120 000 € a sadzbe 4 % je splátka na 20 rokov približne 727 €, na 25 rokov 633 € a na 30 rokov 573 €. Dlhšia doba znamená nižšiu splátku, ale vyšší preplatok.

## Mimoriadne splátky

Ak k splátke z príkladu (4 %, 30 rokov) pridáte mimoriadnych 100 € mesačne, úver splatíte približne o 7 rokov skôr a ušetríte na úrokoch zhruba 23 000 €. Podmienky mimoriadnych splátok si vždy overte vo svojej banke.

## Vyskúšajte sami

Do [hypotekárnej kalkulačky](/hypotecna-kalkulacka) zadajte vlastné čísla a uvidíte splátku, preplatok aj splátkový kalendár. Údaje sú orientačné; záväznú ponuku vám dá vždy banka.`,
    author: "Topbyt Team",
    publishedAt: "2026-10-10T08:00:00Z",
    tags: ["hypotéka", "kalkulačka", "splátka", "financovanie"],
    seo: {
      metaTitle: "Ako vypočítať splátku hypotéky | Topbyt Blog",
      metaDescription:
        "Vzorec na výpočet splátky hypotéky, konkrétny príklad pre úver 120 000 € a tipy, ako ušetriť mimoriadnymi splátkami.",
      keywords: [
        "splátka hypotéky",
        "hypotekárna kalkulačka",
        "výpočet hypotéky",
        "mimoriadna splátka",
      ],
    },
    status: "published",
  },
  {
    id: "17",
    slug: "fixacia-urokovej-sadzby-hypoteka",
    title: "Fixácia úrokovej sadzby: ako ju vybrať a čo sa stane po jej skončení",
    excerpt:
      "Fixácia určuje, ako dlho banka garantuje úrok. Prinášame prehľad, kedy sa oplatí kratšia a kedy dlhšia fixácia a na čo si dať pozor.",
    content: `Pri hypotéke nestačí porovnávať len výšku úroku. Rovnako dôležité je, na ako dlho je tento úrok garantovaný.

## Čo je fixácia

Fixácia je obdobie, počas ktorého sa vám úroková sadzba nemení. Najčastejšie sa volí 1, 3, 5 alebo 10 rokov. Po skončení fixácie banka ponúkne novú sadzbu, ktorá závisí od situácie na trhu.

## Kratšia fixácia

- Obvykle nižší úrok pri vhodnej situácii na trhu
- Možnosť rýchlejšie využiť pokles sadzieb
- Vyššie riziko, že splátka po skončení fixácie vzrastie

## Dlhšia fixácia

- Istota stabilnej splátky na dlhšie obdobie
- Ľahšie plánovanie rodinného rozpočtu
- Pri poklese sadzieb nemusíte zmenu využiť, kým fixácia neskončí

## Ako sa rozhodnúť

Opýtajte sa sami seba, ako by ste zvládli splátku o 1 až 2 percentuálne body vyššiu. Ak by to znamenalo problém, je rozumnejšie zvoliť dlhšiu fixáciu. Ak máte rezervu a možnosť mimoriadne splácať, môžete zvážiť kratšiu.

## Čo sa deje po skončení fixácie

Banka vám pred koncom ponúkne novú fixáciu. Môžete ju prijať, vyjednať lepšie podmienky, alebo refinancovať úver v inej banke. Termín konca fixácie nájdete v zmluve, preto si ho zapíšte do kalendára.

## Rozdiel v splátke

Aby ste videli rozdiel, použite našu [hypotekárnu kalkulačku](/hypotecna-kalkulacka): v tabuľke „Čo ak sa zmení úrok?“ uvidíte, ako sa pohne mesačná splátka pri vyššej alebo nižšej sadzbe.

Pozrite sa aj na naše ďalšie rady k [výpočtu splátky](/blog/ako-vypocitat-splatku-hypoteky).`,
    author: "Topbyt Team",
    publishedAt: "2026-10-09T08:00:00Z",
    tags: ["hypotéka", "fixácia", "úrok", "financovanie"],
    seo: {
      metaTitle: "Fixácia úrokovej sadzby hypotéky | Topbyt Blog",
      metaDescription:
        "Čo je fixácia hypotéky, aká dlhá fixácia sa oplatí a čo sa stane po jej skončení. Praktický prehľad pre kupujúcich.",
      keywords: [
        "fixácia hypotéky",
        "úroková sadzba",
        "hypotéka",
        "refinancovanie",
      ],
    },
    status: "published",
  },
  {
    id: "18",
    slug: "jak-kupyty-kvartyru-v-slovachchyni",
    title: "Як купити квартиру в Словаччині українцю: короткий посібник",
    excerpt:
      "Основні кроки купівлі житла в Словаччині: перевірка власника, договір, кадастр, фінансування та іпотека для іноземців.",
    lang: "uk",
    content: `Багато українців, які оселилися у Словаччині, думають про власне житло. Ось стислий огляд процесу. Детальніше читайте на нашій сторінці [для українців](/ukrajinci).

## 1. Підготуйтеся фінансово

Визначте бюджет і розрахуйте щомісячний платіж у [калькуляторі іпотеки](/ukrajinci#calculator). Банки зазвичай фінансують до 80 % вартості житла, тож потрібен власний внесок від 20 % плюс витрати на купівлю.

## 2. Знайдіть житло

Переглядайте квартири й будинки в [оголошеннях](/properties). Огляньте об'єкт особисто та запросіть виписку з кадастру (LV) із даними власника та обтяжень.

## 3. Резервація та договір

Часто спочатку підписують попередній договір із завдатком, а потім договір купівлі-продажу. Його складає адвокат, нотар або агентство. Просіть переклад і не підписуйте незрозумілих документів.

## 4. Безпечна оплата

Гроші краще передавати через адвокатське або нотаріальне зберігання (úschova), щоб кошти потрапили продавцю лише після реєстрації права власності.

## 5. Кадастр

Право власності виникає після вкладу до кадастру (vklad do katastra), а не після підписання договору. Рішення зазвичай ухвалюють близько 30 днів. Актуальні збори перевіряйте на офіційних сайтах.

## 6. Іпотека для іноземців

Банк оцінює статус перебування, стаж роботи, дохід і нерухомість. Умови різняться, тому звертайтеся до кількох банків заздалегідь. Інформація не є гарантією схвалення.

## Корисно знати

- Купівля нерухомості сама по собі зазвичай не дає права на проживання.
- Для сільськогосподарської та лісової землі діють окремі правила.
- Усі угоди краще консультувати з адвокатом.

Вивчайте також словник словацьких термінів і відповіді на часті запитання на сторінці [Нерухомість у Словаччині для українців](/ukrajinci).`,
    author: "Topbyt Team",
    publishedAt: "2026-10-08T08:00:00Z",
    tags: ["українцям", "купівля", "іпотека", "словаччина"],
    seo: {
      metaTitle: "Як купити квартиру в Словаччині українцю | Topbyt Blog",
      metaDescription:
        "Покроковий посібник для українців: перевірка власника, договір, кадастр, безпечна оплата та іпотека для іноземців у Словаччині.",
      keywords: [
        "купити квартиру в Словаччині",
        "іпотека для українців Словаччина",
        "нерухомість Словаччина",
      ],
    },
    status: "published",
  },
];
