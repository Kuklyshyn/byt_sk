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
  {
    id: "19",
    slug: "ako-predat-byt-krok-za-krokom",
    title: "Ako predať byt: postup krok za krokom",
    excerpt:
      "Predaj bytu zvládnete aj bez maklérov, ak viete, čo vás čaká. Prehľad od prípravy dokumentov po vklad do katastra.",
    content: `Predaj nehnuteľnosti je veľké rozhodnutie a pokojne ho zvládnete aj sami. Pomôže, ak poznáte jednotlivé kroky a máte pripravené dokumenty.

## 1. Pripravte dokumenty

Ešte pred zverejnením inzerátu si pripravte:
- list vlastníctva (LV) a overenie, že na byte neviaznu ťarchy,
- energetický certifikát,
- potvrdenie od správcu o výške preddavkov a prípadných nedoplatkoch,
- základné údaje o byte: plocha, poschodie, rok výstavby, stav.

## 2. Nastavte reálnu cenu

Porovnajte podobné byty v okolí, nie len ceny, ktoré si žiadajú iní predajcovia. Príliš vysoká cena predlžuje predaj a nakoniec býva nižšia než pri správnom nacenení. Orientačnú predstavu o tom, aké splátky kupujúci zvládnu, získate v [hypotekárnej kalkulačke](/hypotecna-kalkulacka).

## 3. Pripravte byt a fotky

Upratanie, drobné opravy a kvalitné fotky pri dennom svetle sú najlacnejšia investícia. Odfoťte všetky miestnosti, kúpeľňu, kuchyňu aj výhľad.

## 4. Zverejnite inzerát

Napíšte presný popis, uveďte lokalitu, plochu a cenu. Inzerát môžete na Topbyt.sk [pridať zadarmo](/create-property).

## 5. Prehliadky a vyjednávanie

Dohodnite termíny, odpovedajte rýchlo a buďte pripravení na otázky o stave bytu. Pri vyjednávaní si vopred určte, pod akú cenu nepôjdete.

## 6. Rezervačná a kúpna zmluva

Zvyčajne sa najprv podpíše rezervačná zmluva s rezervačným poplatkom a potom kúpna zmluva. Zmluvu nechajte pripraviť advokátom alebo notárom. Peniaze je bezpečnejšie odovzdávať cez úschovu.

## 7. Vklad do katastra

Vlastnícke právo prechádza na kupujúceho až vkladom do katastra, nie podpisom zmluvy. Až potom byt odovzdáte, spíšete protokol so stavmi meračov a prepíšete zmluvy o energiách.

Vždy si overte aktuálne poplatky a lehoty u katastra a konzultujte zmluvu s odborníkom.`,
    author: "Topbyt Team",
    publishedAt: "2026-10-15T08:00:00Z",
    tags: ["predaj", "byt", "rady", "kataster"],
    seo: {
      metaTitle: "Ako predať byt krok za krokom | Topbyt Blog",
      metaDescription:
        "Praktický postup predaja bytu: dokumenty, cena, fotky, inzerát, zmluvy a vklad do katastra.",
      keywords: ["predaj bytu", "ako predať byt", "vklad do katastra", "inzerát"],
    },
    status: "published",
  },
  {
    id: "20",
    slug: "ako-pripravit-dobry-inzerat",
    title: "Ako pripraviť inzerát, ktorý predá: 7 praktických tipov",
    excerpt:
      "Kvalitné fotky, presný popis a reálna cena rozhodujú o tom, či sa vám ozvú záujemcovia. Prinášame tipy, ako vylepšiť váš inzerát.",
    content: `Inzerát je vaša prvá a často jediná šanca urobiť dojem. Tieto tipy vám pomôžu získať viac kvalitných dopytov.

## 1. Fotky robia 80 % práce

Fotografujte pri dennom svetle, s vyčistenými povrchmi a odkrytými záclonami. Spravte aspoň 8 až 10 záberov: obývačka, kuchyňa, spálňa, kúpeľňa, balkón, vchod a výhľad. Foťte na šírku.

## 2. Zrozumiteľný nadpis

Uveďte typ, dispozíciu a lokalitu, napríklad „3-izbový byt, Bratislava – Ružinov, po rekonštrukcii“. Vyhnite sa veľkým písmenám a vykričníkom.

## 3. Presné údaje

Plocha, poschodie, rok výstavby, stav, vykurovanie, parkovanie. Kto nenájde údaje, zvyčajne neurobí ďalší krok.

## 4. Pravdivý popis

Opíšte výhody (dopravné spojenie, škola, obchody) aj nedostatky. Poctivosť šetrí čas obom stranám.

## 5. Reálna cena

Prehliadnite si podobné ponuky v okolí a nastavte cenu, ktorú viete obhájiť.

## 6. Rýchla odpoveď

Záujemcovia kontaktujú viac ponúk naraz. Kto odpovie do 24 hodín, má náskok.

## 7. Aktualizujte

Ak je byt predaný alebo prenajatý, inzerát odstráňte. Ak sa cena mení, upravte ju.

Svoj inzerát môžete na Topbyt.sk [pridať zadarmo](/create-property). Ak hľadáte inšpiráciu, pozrite si [aktuálne ponuky](/properties).`,
    author: "Topbyt Team",
    publishedAt: "2026-10-14T08:00:00Z",
    tags: ["inzerát", "rady", "predaj", "prenájom"],
    seo: {
      metaTitle: "Ako pripraviť dobrý inzerát nehnuteľnosti | Topbyt Blog",
      metaDescription:
        "7 tipov, ako pripraviť inzerát na byt alebo dom: fotky, nadpis, popis, cena a rýchla komunikácia.",
      keywords: ["inzerát nehnuteľnosti", "ako napísať inzerát", "predaj bytu", "fotky bytu"],
    },
    status: "published",
  },
  {
    id: "21",
    slug: "najomna-zmluva-co-musi-obsahovat",
    title: "Nájomná zmluva: na čo nezabudnúť pri prenájme bytu",
    excerpt:
      "Dobrá nájomná zmluva chráni nájomcu aj prenajímateľa. Prehľad toho, čo by v nej nemalo chýbať.",
    content: `Pri prenájme bytu je písomná zmluva základ. Pomáha vyhnúť sa sporom o peniaze, opravy aj ukončenie nájmu.

## Čo by mala zmluva obsahovať

- **Zmluvné strany** – mená, adresy a doklady prenajímateľa a nájomcu.
- **Predmet nájmu** – presná adresa, číslo bytu a popis vybavenia.
- **Doba nájmu** – určitá alebo neurčitá doba a podmienky ukončenia.
- **Cena nájmu** – výška, termín a spôsob platby.
- **Energie a služby** – či sú v cene, alebo sa platia zvlášť, a ako sa vyúčtujú.
- **Kaucia** – výška a podmienky vrátenia.
- **Opravy a údržba** – kto platí bežné opravy a kto väčšie.
- **Odovzdávací protokol** – stav bytu, stavy meračov a vybavenie.

## Tipy pre nájomcov

- Prečítajte si zmluvu dôkladne a nepodpisujte, čomu nerozumiete. Môžete požiadať o preklad.
- Fotografujte stav bytu pri nasťahovaní.
- Preverte, či je osoba, ktorá byt prenajíma, skutočným vlastníkom (list vlastníctva).

## Tipy pre prenajímateľov

- Odovzdávací protokol podpíšte pri odovzdaní aj pri vrátení bytu.
- Kauciu určte primerane a jasne popíšte, kedy sa nevracia.
- Dohodnite, ako sa zmluva ukončuje a aká je výpovedná lehota.

Ak hľadáte byt na prenájom, pozrite si [ponuky na prenájom](/properties?transaction_type=rent). Pre ľudí z Ukrajiny máme aj [stránku v ukrajinčine](/ukrajinci). Konkrétnu zmluvu vždy nechajte skontrolovať odborníkom.`,
    author: "Topbyt Team",
    publishedAt: "2026-10-13T08:00:00Z",
    tags: ["prenájom", "nájomná zmluva", "rady", "kaucia"],
    seo: {
      metaTitle: "Nájomná zmluva: čo musí obsahovať | Topbyt Blog",
      metaDescription:
        "Čo by nemalo chýbať v nájomnej zmluve na byt: doba, cena, energie, kaucia, opravy a odovzdávací protokol.",
      keywords: ["nájomná zmluva", "prenájom bytu", "kaucia", "odovzdávací protokol"],
    },
    status: "published",
  },
  {
    id: "22",
    slug: "orenda-zhytla-v-slovachchyni-dogovir",
    title: "Оренда житла в Словаччині: що має бути в договорі",
    excerpt:
      "Що перевірити перед підписанням договору оренди в Словаччині: ціна, комунальні платежі, депозит, акт передачі.",
    lang: "uk",
    content: `Письмовий договір оренди (nájomná zmluva) захищає і орендаря, і власника. Ось що в ньому має бути.

## Що вказати в договорі

- **Сторони** – імена, адреси та дані документів власника й орендаря.
- **Об'єкт оренди** – точна адреса, номер квартири та опис меблів і техніки.
- **Строк оренди** – визначений чи невизначений, умови припинення.
- **Вартість** – сума, дата та спосіб оплати.
- **Комунальні платежі** (energie) – входять у платіж чи сплачуються окремо, як розраховуються.
- **Депозит** (kaucia) – сума й умови повернення.
- **Ремонт і утримання** – хто платить за дрібні й великі ремонти.
- **Акт передачі** – стан квартири, показники лічильників, перелік майна.

## Поради орендарям

- Уважно читайте договір і не підписуйте те, чого не розумієте. Попросіть переклад або допомогу перекладача.
- Сфотографуйте стан квартири під час заселення.
- Перевірте, що особа, яка здає житло, справді є власником (виписка з кадастру LV).
- Не переказуйте гроші, доки не побачили квартиру.

## Поради власникам

- Підпишіть акт передачі і під час заселення, і під час виселення.
- Чітко опишіть, у яких випадках депозит не повертається.
- Домовтеся про порядок припинення договору та строк попередження.

Квартири в оренду дивіться в [оголошеннях](/properties?transaction_type=rent). Більше інформації про оренду, купівлю й іпотеку — на сторінці [для українців](/ukrajinci). Конкретний договір краще показати юристу.`,
    author: "Topbyt Team",
    publishedAt: "2026-10-12T08:00:00Z",
    tags: ["українцям", "оренда", "договір", "словаччина"],
    seo: {
      metaTitle: "Оренда житла в Словаччині: договір | Topbyt Blog",
      metaDescription:
        "Що має бути в договорі оренди житла в Словаччині: сторони, строк, ціна, комунальні платежі, депозит, акт передачі.",
      keywords: [
        "оренда житла Словаччина",
        "договір оренди Словаччина",
        "депозит оренда",
        "українцям Словаччина",
      ],
    },
    status: "published",
  },
  {
    id: "23",
    slug: "ipoteka-v-slovachchyni-dlya-ukrayintsiv",
    title: "Іпотека в Словаччині для українців: умови та як оформити",
    excerpt:
      "Що потрібно, щоб отримати іпотеку в словацькому банку: вимоги до статусу, доходу та власного внеску, документи й кроки оформлення.",
    lang: "uk",
    content: `Іпотека в Словаччині (hypotéka) доступна й іноземцям, але єдиних правил для українців немає: кожен банк оцінює заявника за власними критеріями. Ось на що варто зважати.

## Основні вимоги банків

- **Нерухомість у Словаччині.** Іпотека завжди забезпечена житлом на території Словаччини.
- **Статус перебування.** Банки по-різному ставляться до тимчасового захисту, тимчасового й постійного побуту. Це треба уточнювати в кожному банку окремо.
- **Стабільний дохід.** Зазвичай враховують трудовий договір і досвід роботи на поточному місці. Вимоги до стажу різняться від банку до банку.
- **Власний внесок.** Банки зазвичай фінансують до 80 % вартості житла (LTV), тобто потрібно мати щонайменше 20 % власних коштів плюс запас на витрати.
- **Кредитна історія.** Іноді просять довідку з країни, де ви раніше працювали.

## Як оформити іпотеку: покроково

1. Визначте бюджет і порахуйте платіж у [калькуляторі іпотеки](/ukrajinci#calculator).
2. Зверніться у 2–3 банки й запитайте, які умови діють саме для вашого статусу.
3. Підготуйте документи: паспорт і документ про статус, трудовий договір, довідку про дохід, виписки з рахунку за 3–6 місяців.
4. Оберіть житло й підпишіть попередній договір (rezervačná zmluva).
5. Банк оцінює нерухомість (odhad) і ухвалює рішення.
6. Підписується кредитний і купівельний договір, а право власності виникає після вкладу до кадастру.

## Фіксація ставки

Ставка зазвичай фіксується на 1–10 років. Після завершення фіксації банк пропонує нову ставку. Щоб побачити, як змінюється платіж, використайте таблицю «А якщо ставка зміниться?» в калькуляторі.

## Важливо

Це загальна інформація, а не гарантія схвалення. Рішення завжди ухвалює банк. Перед підписанням порадьтеся з юристом або іпотечним радником. Більше про купівлю й оренду житла дивіться на сторінці [для українців](/ukrajinci).`,
    author: "Topbyt Team",
    publishedAt: "2026-10-27T08:00:00Z",
    tags: ["українцям", "іпотека", "банки", "словаччина"],
    seo: {
      metaTitle: "Іпотека в Словаччині для українців: умови | Topbyt Blog",
      metaDescription:
        "Умови іпотеки в Словаччині для українців: вимоги банків, власний внесок, документи та кроки оформлення.",
      keywords: [
        "іпотека в Словаччині",
        "іпотека для українців Словаччина",
        "умови іпотеки Словаччина",
        "оформлення іпотеки Словаччина",
      ],
    },
    status: "published",
  },
  {
    id: "24",
    slug: "ipoteka-z-tymchasovym-zahystom-slovachchyna",
    title: "Чи можна отримати іпотеку в Словаччині з тимчасовим захистом?",
    excerpt:
      "Відповідь залежить від банку. Розбираємо, на що дивляться банки, і що робити, щоб збільшити шанси на схвалення.",
    lang: "uk",
    content: `Це одне з найчастіших запитань українців, які планують купити житло в Словаччині. Короткої відповіді «так» або «ні» немає: рішення ухвалює кожен банк окремо.

## На що дивляться банки

- **Тип дозволу на перебування** і строк, на який він виданий. Для тимчасового захисту строк визначається рішеннями МВС Словаччини; актуальну інформацію дивіться на [minv.sk](https://www.minv.sk).
- **Дохід і стаж.** Трудовий договір, стабільність роботи, чи отримуєте ви зарплату в євро.
- **Заборгованості та кредитна історія.** Банк перевіряє кредитні реєстри.
- **Власний внесок.** Чим більший власний внесок, тим легше домовитися.

## Як збільшити шанси

1. **Попередньо поговоріть з банком.** Запитайте, чи розглядають вони заявників із вашим статусом, які документи потрібні й чи є мінімальний строк дії дозволу.
2. **Накопичте більше власних коштів.** Внесок від 20 % плюс резерв на витрати.
3. **Підтвердьте дохід.** Трудовий договір, довідки роботодавця, виписки з рахунку.
4. **Розгляньте співпозичальника.** Якщо працює ще хтось із членів сім'ї, платоспроможність зростає.
5. **Порівняйте кілька банків і консультантів.** Умови суттєво різняться.

## Чи варто чекати

Іноді банки вимагають мінімальний строк роботи на поточному місці або довший строк дії дозволу. Якщо вам відмовили в одному банку, це не означає відмову в іншому.

## Порахуйте платіж

У [калькуляторі іпотеки українською](/ukrajinci#calculator) введіть суму, внесок і строк, щоб побачити орієнтовний щомісячний платіж. Загальна інформація про купівлю житла також є на сторінці [для українців](/ukrajinci).

Ця стаття не є юридичною або фінансовою консультацією. Умови змінюються, тому перед підписанням договорів зверніться до банку та юриста.`,
    author: "Topbyt Team",
    publishedAt: "2026-10-26T08:00:00Z",
    tags: ["українцям", "іпотека", "тимчасовий захист", "словаччина"],
    seo: {
      metaTitle: "Іпотека в Словаччині з тимчасовим захистом | Topbyt Blog",
      metaDescription:
        "Чи дають іпотеку в Словаччині українцям із тимчасовим захистом: що перевіряють банки та як підвищити шанси на схвалення.",
      keywords: [
        "іпотека тимчасовий захист Словаччина",
        "іпотека для біженців Словаччина",
        "банки Словаччини іпотека українцям",
      ],
    },
    status: "published",
  },
  {
    id: "25",
    slug: "yak-perevirity-vlasnyka-kvartyry-slovachchyna",
    title: "Як перевірити власника квартири в Словаччині: виписка з кадастру (LV)",
    excerpt:
      "Виписка з кадастру показує власника й обтяження. Пояснюємо, як її отримати безкоштовно й на що дивитися перед покупкою чи орендою.",
    lang: "uk",
    content: `Перед купівлею чи орендою житла обов'язково перевірте, хто його справжній власник. У Словаччині це робиться за допомогою виписки з кадастру, яка називається **list vlastníctva (LV)**.

## Що показує виписка LV

- **Частина A** – опис об'єкта: адреса, площа, кадастрова ділянка.
- **Частина B** – власники та їхні частки.
- **Частина C** – обтяження: іпотека, арешт, право першочергового викупу, сервітути.

## Як отримати виписку

Безкоштовно переглянути дані можна на сайті [katasterportal.sk](https://www.katasterportal.sk): знайдіть об'єкт за адресою або кадастровою ділянкою й відкрийте інформативну виписку. Для офіційної виписки з печаткою звертайтеся в кадастровий відділ або на [slovensko.sk](https://www.slovensko.sk).

## На що дивитися

1. **Чи збігається власник** із тим, хто пропонує вам угоду. Якщо власників кілька, потрібна згода всіх.
2. **Частина C.** Іпотека чи арешт не означають, що купувати не можна, але вони потребують окремого погодження з банком чи органом, який наклав обтяження.
3. **Чи точна площа й адреса**, які вказані в оголошенні.

## Ознаки шахрайства

- Просять передоплату, поки ви не побачили житло й не отримали виписку.
- Господар «за кордоном» і не може показати квартиру.
- Ціна помітно нижча за ринкову.

## Безпечна оплата

Купівельні кошти краще передавати через адвокатське чи нотаріальне зберігання (úschova): продавець отримує їх лише після реєстрації права власності у кадастрі.

Слова на кшталт kataster, ťarcha, vklad пояснюємо в [словнику на сторінці для українців](/ukrajinci#glossary). Квартири для оренди та продажу дивіться в [оголошеннях](/properties).`,
    author: "Topbyt Team",
    publishedAt: "2026-10-25T08:00:00Z",
    tags: ["українцям", "кадастр", "купівля", "словаччина"],
    seo: {
      metaTitle: "Як перевірити власника квартири в Словаччині | Topbyt Blog",
      metaDescription:
        "Як отримати виписку з кадастру (LV) у Словаччині, що в ній перевіряти та як уникнути шахраїв при купівлі й оренді житла.",
      keywords: [
        "виписка з кадастру Словаччина",
        "list vlastníctva українською",
        "перевірити власника квартири Словаччина",
        "кадастр Словаччина",
      ],
    },
    status: "published",
  },
  {
    id: "26",
    slug: "yak-znayty-kvartyru-v-orendu-slovachchyna",
    title: "Як знайти квартиру в оренду в Словаччині: пошук, ціна, шахраї",
    excerpt:
      "Де шукати житло, як оцінити ціну та які ознаки шахрайства варто знати українцям, що орендують квартиру в Словаччині.",
    lang: "uk",
    content: `Оренда в Словаччині може бути швидким і зручним способом облаштуватися, якщо ви знаєте, де шукати й на що звертати увагу.

## Де шукати

- **Портали оголошень**, зокрема розділ [оренди на Topbyt](/properties?transaction_type=rent).
- **Групи у Facebook і канали в Telegram** для українців у вашому місті.
- **Агентства нерухомості** (realitná kancelária). Вони беруть комісію, але допомагають із договором.
- **Знайомі та громади.** Рекомендації власників часто найнадійніші.

## Як оцінити ціну

Порівняйте 5–10 схожих пропозицій у вашому районі за площею, станом і поверхом. Уточніть, що входить у плату: оренда окремо, енергії (energie) окремо чи разом. Враховуйте також депозит (kaucia), зазвичай це один-два місячні платежі.

## Що перевірити перед підписанням

1. Особисто огляньте квартиру.
2. Переконайтеся, що власник справжній: попросіть виписку з кадастру ([як її читати](/blog/yak-perevirity-vlasnyka-kvartyry-slovachchyna)).
3. Прочитайте договір оренди (nájomná zmluva) і попросіть переклад, якщо щось незрозуміло: [що має бути в договорі](/blog/orenda-zhytla-v-slovachchyni-dogovir).
4. Складіть акт передачі з показниками лічильників і фото.

## Ознаки шахрайства

- Просять гроші наперед, поки ви не бачили житла.
- Господар не може показати квартиру й пише, що живе за кордоном.
- Ціна значно нижча за ринкову, а оголошення має тільки зображення з інтернету.
- Тиснуть: «сьогодні останній день, ще є інші охочі».

Якщо щось викликає сумніви, зупиніться й проконсультуйтеся з людьми з вашої громади чи юристом. Більше корисного для українців на сторінці [нерухомість у Словаччині для українців](/ukrajinci).`,
    author: "Topbyt Team",
    publishedAt: "2026-10-24T08:00:00Z",
    tags: ["українцям", "оренда", "шахрайство", "словаччина"],
    seo: {
      metaTitle: "Оренда квартири в Словаччині: як знайти й не нарватися на шахраїв | Topbyt Blog",
      metaDescription:
        "Де шукати квартиру в оренду в Словаччині, як оцінити ціну, що перевірити перед підписанням і які ознаки шахрайства.",
      keywords: [
        "оренда квартири Словаччина",
        "орендувати житло в Словаччині",
        "шахраї оренда Словаччина",
        "оренда українцям Словаччина",
      ],
    },
    status: "published",
  },
  {
    id: "27",
    slug: "prepis-bytu-ako-prebieha-prevod-vlastnictva",
    title: "Prepis bytu: ako prebieha prevod vlastníctva krok za krokom",
    excerpt:
      "Prepis bytu na nového majiteľa sa robí vkladom do katastra. Prehľad krokov, dokumentov a lehôt, ktoré by ste mali poznať.",
    content: `Pod pojmom „prepis bytu“ sa myslí prevod vlastníctva na nového majiteľa. Na Slovensku vlastnícke právo vzniká až **vkladom do katastra nehnuteľností**, nie podpisom zmluvy. Takto celý proces zvyčajne prebieha.

## 1. Dohoda a rezervácia

Kupujúci a predávajúci sa dohodnú na cene a podmienkach. Často sa podpíše rezervačná zmluva a zloží rezervačný poplatok, ktorý sa neskôr započíta do kúpnej ceny.

## 2. Overenie stavu nehnuteľnosti

Pred podpisom si skontrolujte **list vlastníctva (LV)**: kto je vlastník a či na byte neviaznu ťarchy (záložné právo, exekúcia, predkupné právo). LV si môžete pozrieť na katasterportal.sk.

## 3. Kúpna zmluva

Kúpnu zmluvu pripravuje advokát, notár alebo realitná kancelária. Podpisy je vhodné úradne osvedčiť. Zmluva musí obsahovať presnú identifikáciu bytu, cenu a podmienky odovzdania.

## 4. Úschova peňazí

Kúpnu cenu je bezpečnejšie uložiť do advokátskej alebo notárskej úschovy. Predávajúci peniaze dostane až po povolení vkladu.

## 5. Návrh na vklad do katastra

Podáva sa návrh na vklad na príslušný okresný úrad, katastrálny odbor. Za návrh sa platí správny poplatok. Aktuálnu výšku vždy overte na stránke katastra. Správa katastra o návrhu rozhoduje v zákonnej lehote, spravidla do 30 dní, pri zmluve s overením advokátom alebo notárom aj skôr.

## 6. Povolenie vkladu a odovzdanie bytu

Vlastníkom sa kupujúci stáva dňom povolenia vkladu. Potom sa byt odovzdá, spíše sa preberací protokol so stavmi meračov a prepíšu sa zmluvy o energiách a službách.

## Na čo nezabudnúť

- Pri hypotéke vstupuje do procesu aj banka a zakladá záložné právo.
- Správcovi bytového domu oznámte zmenu vlastníka.
- Daňové povinnosti (napríklad daň z nehnuteľností) sa riešia po zmene vlastníka.

Uvedené kroky sú informatívne. Konkrétny prípad vždy konzultujte s advokátom alebo notárom. Ako predať byt si prečítajte aj v článku [Ako predať byt krok za krokom](/blog/ako-predat-byt-krok-za-krokom).`,
    author: "Topbyt Team",
    publishedAt: "2026-10-27T09:00:00Z",
    tags: ["prepis bytu", "kataster", "kúpa", "predaj"],
    seo: {
      metaTitle: "Prepis bytu: prevod vlastníctva krok za krokom | Topbyt Blog",
      metaDescription:
        "Ako prebieha prepis bytu na nového majiteľa: kúpna zmluva, úschova, vklad do katastra a odovzdanie bytu.",
      keywords: ["prepis bytu", "prevod vlastníctva", "vklad do katastra", "kúpna zmluva"],
    },
    status: "published",
  },
  {
    id: "28",
    slug: "byt-na-splatky-ako-kupit-byt-na-splatky",
    title: "Byt na splátky: aké sú možnosti, ako kúpiť byt bez hotovosti naraz",
    excerpt:
      "Byt na splátky je možné kúpiť cez hypotéku, splátkový kalendár developera alebo dohodu s predávajúcim. Porovnanie možností a rizík.",
    content: `Väčšina ľudí nemá na byt dostatok hotovosti naraz. Preto hľadajú „byt na splátky“. Prinášame prehľad bežných možností a na čo si dať pozor.

## 1. Hypotekárny úver

Najbežnejšia cesta. Banka financuje zvyčajne do 80 % hodnoty nehnuteľnosti a vy splácate úver mesačne. Splátku si môžete vyskúšať v [hypotekárnej kalkulačke](/hypotecna-kalkulacka). Potrebujete vlastné zdroje, stabilný príjem a prijateľnú bonitu.

## 2. Platby developerovi podľa postupu výstavby

Pri novostavbách developeri často dohodnú splátkový kalendár: časť ceny sa platí pri podpise zmluvy a ďalšie splátky podľa postupu výstavby. Skontrolujte, ako je zabezpečená vaša záloha, aké sú sankcie pri meškaní a čo sa stane, ak sa stavba oneskorí.

## 3. Splátky priamo predávajúcemu

Niektorí majitelia ponúkajú predaj na splátky. Je to rizikové pre obe strany, preto musí byť dohoda písomná. Zmluva by mala určiť splátkový kalendár, zabezpečenie (napríklad záložné právo na byte) a to, kedy sa vlastníctvo prevádza. Vždy ju nechajte pripraviť advokátom.

## 4. Kombinácia: vlastné zdroje a hypotéka

Mnohí kupujúci kombinujú úspory, príspevok od rodiny a hypotéku. Čím viac vlastných zdrojov, tým lepšie podmienky.

## Na čo si dať pozor

- Preverte list vlastníctva (LV) a ťarchy.
- Nepodpisujte zmluvu, ktorej nerozumiete.
- Počítajte aj s ďalšími nákladmi: poplatok za vklad do katastra, poistenie, odhad, prípadná provízia.
- Platby riešte cez advokátsku alebo notársku úschovu.

Postup prevodu vysvetľuje článok [Prepis bytu krok za krokom](/blog/prepis-bytu-ako-prebieha-prevod-vlastnictva). Ponuky bytov nájdete na [Topbyt.sk](/properties?property_type=apartment).`,
    author: "Topbyt Team",
    publishedAt: "2026-10-27T10:00:00Z",
    tags: ["byt na splátky", "hypotéka", "kúpa", "financovanie"],
    seo: {
      metaTitle: "Byt na splátky: možnosti financovania | Topbyt Blog",
      metaDescription:
        "Ako kúpiť byt na splátky: hypotéka, splátkový kalendár developera alebo dohoda s predávajúcim. Možnosti a riziká.",
      keywords: ["byt na splátky", "kúpa bytu na splátky", "hypotéka", "financovanie bytu"],
    },
    status: "published",
  },
  {
    id: "29",
    slug: "ipoteka-v-slovakii-usloviya-i-oformlenie",
    title: "Ипотека в Словакии: условия и оформление для иностранцев",
    excerpt:
      "Что нужно для получения ипотеки в Словакии: требования банков, первый взнос, документы и порядок оформления.",
    lang: "ru",
    content: `Ипотека в Словакии (hypotéka) доступна и иностранцам, но единых правил нет: каждый банк оценивает заявителя по своим критериям.

## Основные условия

- **Недвижимость в Словакии.** Ипотека всегда обеспечена жильём на территории Словакии.
- **Статус пребывания.** Банки по-разному относятся к временной защите, временному и постоянному виду на жительство. Уточняйте в каждом банке отдельно.
- **Стабильный доход.** Обычно требуют трудовой договор и стаж на текущем месте. Требования различаются.
- **Первый взнос.** Банки обычно финансируют до 80 % стоимости жилья (LTV), то есть нужно минимум 20 % собственных средств и запас на расходы.
- **Кредитная история.** Иногда запрашивают справку из страны, где вы работали раньше.

## Порядок оформления

1. Определите бюджет и рассчитайте платёж в [калькуляторе ипотеки](/ukrajinci#calculator).
2. Обратитесь в 2–3 банка и уточните условия для вашего статуса.
3. Подготовьте документы: паспорт, документ о статусе, трудовой договор, справку о доходе, выписки со счёта за 3–6 месяцев.
4. Выберите жильё и подпишите предварительный договор (rezervačná zmluva).
5. Банк оценивает недвижимость (odhad) и принимает решение.
6. Подписываются кредитный договор и договор купли-продажи, а право собственности возникает после вклада в кадастр.

## Фиксация ставки

Ставка обычно фиксируется на срок от 1 до 10 лет. После окончания фиксации банк предлагает новую ставку.

## Важно

Это общая информация, а не гарантия одобрения: решение всегда принимает банк. Перед подписанием проконсультируйтесь с юристом или ипотечным советником. Больше о покупке и аренде жилья — на странице [для украинцев](/ukrajinci).`,
    author: "Topbyt Team",
    publishedAt: "2026-10-27T11:00:00Z",
    tags: ["ипотека", "словакия", "иностранцам", "банки"],
    seo: {
      metaTitle: "Ипотека в Словакии: условия и оформление | Topbyt Blog",
      metaDescription:
        "Условия ипотеки в Словакии для иностранцев: требования банков, первый взнос, документы и порядок оформления.",
      keywords: [
        "ипотека в Словакии",
        "ипотека Словакия условия",
        "оформление ипотеки в Словакии",
        "ипотека для иностранцев Словакия",
      ],
    },
    status: "published",
  },
];
