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
      metaTitle: "Оренда квартири в Словаччині: пошук і шахраї | Topbyt",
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
  {
    id: "30",
    slug: "skilky-koshtuye-orenda-kvartyry-slovachchyna",
    title: "Скільки коштує оренда квартири в Словаччині: з чого складається платіж",
    excerpt:
      "Оренда, комунальні платежі, депозит і комісія агентства: що входить у вартість оренди й як порахувати реальні витрати.",
    lang: "uk",
    content: `Оголошення про оренду показує лише одну суму, але реальні витрати складаються з кількох частин. Ось що враховувати.

## З чого складається платіж

- **Оренда** (nájom) — основна щомісячна сума за користування житлом.
- **Комунальні платежі** (energie, zálohy) — електрика, газ, опалення, вода. Іноді входять в оренду, іноді сплачуються окремо як авансові платежі з подальшим перерахунком.
- **Плата за утримання будинку** (fond opráv, správa), яку іноді включають у платіж.
- **Інтернет і телебачення** — зазвичай окремо.

## Одноразові витрати

- **Депозит** (kaucia) — зазвичай один-два місячні платежі. Його повертають після виїзду, якщо немає претензій до стану житла.
- **Комісія агентства**, якщо квартиру знаходили через нього. Уточніть розмір ще до огляду.
- **Переїзд і облаштування**, якщо квартира без меблів.

## Як порахувати реальні витрати

Запишіть усі щомісячні платежі й додайте одноразові витрати, поділивши їх на строк оренди. Наприклад:

1. Місячна оренда.
2. Комунальні платежі (запитайте у власника суми за попередні місяці).
3. Інтернет і інші послуги.
4. Одноразові витрати, поділені на кількість місяців оренди.

Сума всіх пунктів і є ваша реальна щомісячна вартість. Порівнюйте варіанти саме за нею, а не лише за «ціною оренди».

## Поради

- Попросіть показати рахунки за енергії за останні місяці.
- Домовтеся письмово про розмір, порядок повернення депозиту й перерахунку комунальних платежів, дивіться [що має бути в договорі](/blog/orenda-zhytla-v-slovachchyni-dogovir).
- Перед підписанням перевірте власника: [виписка з кадастру](/blog/yak-perevirity-vlasnyka-kvartyry-slovachchyna).

Квартири в оренду дивіться в [оголошеннях](/properties?transaction_type=rent), а більше корисного для українців на сторінці [нерухомість у Словаччині](/ukrajinci).`,
    author: "Topbyt Team",
    publishedAt: "2026-10-29T08:00:00Z",
    tags: ["українцям", "оренда", "витрати", "словаччина"],
    seo: {
      metaTitle: "Скільки коштує оренда квартири в Словаччині | Topbyt",
      metaDescription:
        "З чого складається вартість оренди квартири в Словаччині: оренда, енергії, депозит, комісія агентства. Як порахувати реальні витрати.",
      keywords: ["оренда квартири Словаччина ціна", "комунальні платежі Словаччина", "депозит оренда Словаччина"],
    },
    status: "published",
  },
  {
    id: "31",
    slug: "podatok-na-neruhomist-slovachchyna",
    title: "Податок на нерухомість у Словаччині: що має знати власник",
    excerpt:
      "Хто платить податок на нерухомість (daň z nehnuteľností), кому подається декларація і де дізнатися ставки у вашій громаді.",
    lang: "uk",
    content: `Після купівлі житла у Словаччині власник щороку сплачує **податок на нерухомість** (daň z nehnuteľností). Це місцевий податок, тож порядок і ставки залежать від громади.

## Хто платить

Платником є власник нерухомості (а в окремих випадках її користувач). Податок стосується квартир, будинків, гаражів і земельних ділянок.

## Кому платити й хто встановлює ставки

Податок адмініструє **місто або громада** (obec), на території якої розташована нерухомість. Саме вона затверджує ставки для різних типів нерухомості в своєму положенні (VZN). Тому вартість у двох містах може сильно відрізнятися.

## Податкова декларація

Після набуття нерухомості власник, як правило, подає декларацію до місцевого органу. Орієнтовний термін для подання декларації зазвичай припадає на **січень наступного року**, але точні дати перевіряйте на сайті своєї громади. Далі громада надсилає рішення (rozhodnutie) із сумою й строком оплати.

## Як дізнатися суму

1. Знайдіть сайт вашої громади й розділ «Daň z nehnuteľností» або «Miestne dane».
2. Подивіться чинне положення про ставки для вашого типу нерухомості та площі.
3. За потреби зверніться до відділу податків громади: вони підкажуть, яку декларацію подавати.

## Корисно знати

- Податок на нерухомість не те саме, що податок із доходів від оренди чи продажу. Ці податки регулюються окремо.
- При купівлі нерухомості у Словаччині податок на перехід права власності не стягується, але є збір за вклад до кадастру.
- Умови та ставки змінюються, тому перевіряйте їх щороку.

Інформація загальна й не є податковою консультацією. Для вашої ситуації звертайтесь до громади або податкового консультанта. Більше про купівлю житла: [гід для українців](/ukrajinci) і [перевірка власника через LV](/blog/yak-perevirity-vlasnyka-kvartyry-slovachchyna).`,
    author: "Topbyt Team",
    publishedAt: "2026-10-29T09:00:00Z",
    tags: ["українцям", "податки", "власність", "словаччина"],
    seo: {
      metaTitle: "Податок на нерухомість у Словаччині | Topbyt",
      metaDescription:
        "Хто платить податок на нерухомість у Словаччині, кому подається декларація та як дізнатися ставки у вашій громаді.",
      keywords: ["податок на нерухомість Словаччина", "daň z nehnuteľností", "декларація податок квартира Словаччина"],
    },
    status: "published",
  },
  {
    id: "32",
    slug: "chek-lyst-ohlyadu-kvartyry-pered-kupivleyu",
    title: "Чек-лист огляду квартири перед купівлею або орендою",
    excerpt:
      "Що перевірити під час огляду житла: стан стін і вікон, комунікації, шум, документи. Практичний чек-лист на 20 пунктів.",
    lang: "uk",
    content: `Під час огляду легко захопитися загальним враженням і пропустити важливі деталі. Використовуйте цей чек-лист, щоб нічого не забути.

## Загальний стан

- Стіни й стеля: плями, тріщини, ознаки вологи чи цвілі.
- Підлога: чи рівна, чи немає прогинів, чи не скрипить.
- Двері й вікна: чи щільно зачиняються, чи немає протягів, у якому стані рами.

## Комунікації

- **Вода:** увімкніть кран, перевірте напір, колір води й температуру.
- **Каналізація:** змийте унітаз, перевірте стоки, чи немає запаху.
- **Електрика:** розетки, вимикачі, щиток; чи не вибиває автомат.
- **Опалення:** радіатори чи підлога, тип котла, а також регуляція тепла.

## Зовні квартири

- Під'їзд, ліфт, стан сходів і спільних зон.
- Парковка й транспортна доступність.
- Шум: вдень і ввечері, сусіди, вулиця, ресторани поруч.
- Інфраструктура: магазини, школа, лікарня, зупинки.

## Документи (особливо при купівлі)

1. **Виписка з кадастру (LV)** і перевірка обтяжень, [як це зробити](/blog/yak-perevirity-vlasnyka-kvartyry-slovachchyna).
2. **Енергетичний сертифікат** будівлі.
3. Довідка від управителя будинку про щомісячні внески та можливі борги.
4. Для оренди: [договір оренди](/blog/orenda-zhytla-v-slovachchyni-dogovir) і акт передачі.

## Додатково

- Сфотографуйте квартиру й недоліки.
- Задайте власнику питання: чому продає чи здає, які витрати щомісяця, чи були аварії.
- Не підписуйте нічого під тиском. Дайте собі час на роздуми.

Квартири для купівлі й оренди дивіться в [оголошеннях](/properties). Для українців у Словаччині підготували окрему [сторінку з гідом і словником](/ukrajinci).`,
    author: "Topbyt Team",
    publishedAt: "2026-10-29T10:00:00Z",
    tags: ["українцям", "огляд", "чек-лист", "купівля"],
    seo: {
      metaTitle: "Чек-лист огляду квартири перед купівлею | Topbyt",
      metaDescription:
        "Що перевірити під час огляду квартири: стан стін і вікон, комунікації, шум, документи. Практичний чек-лист для купівлі та оренди.",
      keywords: ["огляд квартири чек-лист", "що перевірити при купівлі квартири", "огляд житла Словаччина"],
    },
    status: "published",
  },
  {
    id: "33",
    slug: "dan-z-nehnutelnosti-kto-plati-a-kedy",
    title: "Daň z nehnuteľností: kto platí, komu a kedy",
    excerpt:
      "Daň z nehnuteľností je miestna daň. Vysvetľujeme, kto ju platí, kto určuje sadzby a ako zistiť, koľko zaplatíte.",
    content: `Každý vlastník bytu, domu, garáže alebo pozemku na Slovensku platí ročne daň z nehnuteľností. Ide o **miestnu daň**, takže pravidlá sa líšia podľa obce.

## Kto platí

Daňovníkom je vlastník nehnuteľnosti, v niektorých prípadoch jej užívateľ alebo nájomca pozemku. Daň sa týka bytov, domov, garáží, pozemkov a niektorých stavieb.

## Komu sa platí a kto určuje sadzby

Správcom dane je **obec alebo mesto**, na území ktorého sa nehnuteľnosť nachádza. Sadzby a ďalšie podmienky určuje obec vo všeobecne záväznom nariadení (VZN). Preto môže byť daň za rovnaký byt v dvoch mestách rozdielna.

## Daňové priznanie

Po nadobudnutí nehnuteľnosti vlastník spravidla podáva priznanie obci. Termín podania je zvyčajne v januári nasledujúceho roka, presné lehoty vždy overte na stránke svojej obce. Obec potom vydá rozhodnutie s výškou dane a termínom splatnosti.

## Ako zistiť, koľko zaplatíte

1. Na webe obce nájdite sekciu „Daň z nehnuteľností“ alebo „Miestne dane“.
2. Pozrite si platné VZN so sadzbami pre váš typ nehnuteľnosti.
3. V prípade pochybností sa obráťte na oddelenie daní obce.

## Čo s ostatnými daňami

- Daň z nehnuteľností nie je to isté ako daň z príjmu z predaja alebo prenájmu. Tie sa riešia samostatne.
- Pri kúpe nehnuteľnosti sa neplatí daň z prevodu, ale platí sa správny poplatok za vklad do katastra.

Informácie sú všeobecné a nenahrádzajú daňové poradenstvo. Ak nehnuteľnosť kupujete, pozrite si aj článok [Prepis bytu krok za krokom](/blog/prepis-bytu-ako-prebieha-prevod-vlastnictva) a [hypotekárnu kalkulačku](/hypotecna-kalkulacka).`,
    author: "Topbyt Team",
    publishedAt: "2026-10-29T11:00:00Z",
    tags: ["dane", "nehnuteľnosti", "vlastníctvo", "obec"],
    seo: {
      metaTitle: "Daň z nehnuteľností: kto platí a kedy | Topbyt Blog",
      metaDescription:
        "Kto platí daň z nehnuteľností, komu sa platí a ako zistiť sadzby vo vašej obci. Prehľad pre vlastníkov bytov a domov.",
      keywords: ["daň z nehnuteľností", "daňové priznanie nehnuteľnosť", "miestne dane", "VZN sadzby"],
    },
    status: "published",
  },
  {
    id: "34",
    slug: "prehliadka-bytu-kontrolny-zoznam",
    title: "Prehliadka bytu: kontrolný zoznam, na čo sa pozrieť pred kúpou",
    excerpt:
      "Čo skontrolovať pri prehliadke bytu: stav stien a okien, rozvody, hluk a dokumenty. Praktický kontrolný zoznam pre kupujúcich.",
    content: `Pri prehliadke sa ľahko necháte uniesť celkovým dojmom. Tento zoznam vám pomôže nič nezabudnúť.

## Celkový stav

- Steny a strop: škvrny, praskliny, známky vlhkosti alebo plesní.
- Podlaha: rovnosť, preliačiny, vŕzganie.
- Okná a dvere: tesnosť, prievan, stav rámov.

## Rozvody

- **Voda:** otvorte kohútik, skontrolujte tlak, farbu a teplotu vody.
- **Odpad:** spláchnite WC, skontrolujte odtoky a zápach.
- **Elektrina:** zásuvky, vypínače, rozvádzač, výpadky ističov.
- **Kúrenie:** radiátory alebo podlahové vykurovanie, typ kotla a regulácia.

## Okolie

- Vchod, výťah, schodisko a spoločné priestory.
- Parkovanie a dostupnosť dopravy.
- Hluk cez deň aj večer: susedia, ulica, reštaurácie v okolí.
- Občianska vybavenosť: obchody, škola, lekár.

## Dokumenty

1. **List vlastníctva (LV)** a kontrola ťarchy.
2. **Energetický certifikát** budovy.
3. Potvrdenie od správcu o preddavkoch a prípadných nedoplatkoch.
4. Zmluvy a rezervácia: nenechajte sa tlačiť do rýchleho podpisu.

## Ďalšie tipy

- Odfoťte byt a nedostatky.
- Opýtajte sa predávajúceho, prečo predáva, aké sú mesačné náklady a či boli havárie.
- Dohodnite si druhú prehliadku, ideálne v inú dennú dobu.
- Ak ste na pochybách, prizvite odborníka na technický stav.

Plánujete financovanie? Vyskúšajte [hypotekárnu kalkulačku](/hypotecna-kalkulacka). Ponuky bytov nájdete v [katalógu](/properties?property_type=apartment) a postup predaja v článku [Ako predať byt](/blog/ako-predat-byt-krok-za-krokom).`,
    author: "Topbyt Team",
    publishedAt: "2026-10-29T12:00:00Z",
    tags: ["kúpa", "prehliadka", "rady", "byt"],
    seo: {
      metaTitle: "Prehliadka bytu: kontrolný zoznam | Topbyt Blog",
      metaDescription:
        "Na čo sa pozrieť pri prehliadke bytu pred kúpou: stav, rozvody, okolie a dokumenty. Praktický kontrolný zoznam pre kupujúcich.",
      keywords: ["prehliadka bytu", "kontrolný zoznam kúpa bytu", "čo kontrolovať pri kúpe bytu"],
    },
    status: "published",
  },
  {
    id: "35",
    slug: "bezpeka-saitu-uroky-zlamu-binance",
    title: "Безпека сайтів: уроки зламу Binance та що робити власникам онлайн-сервісів",
    excerpt:
      "29–30 жовтня 2026 року біржа Binance повідомила про масштабний злам. Розбираємо, що відомо, і які прості кроки захищають сайт та користувачів.",
    lang: "uk",
    content: `Станом на 30 жовтня 2026 року світові видання повідомляють про найбільшу крадіжку у світі криптовалют: платформа Binance заявила про інцидент безпеки, який вплинув приблизно на **6,3 млрд доларів** активів. Розслідування триває, тому дані нижче попередні й можуть змінитися.

## Що відомо на цей момент

- За повідомленнями [CNBC](https://www.cnbc.com/2026/10/29/circle-tether-freeze-funds-impacted-by-potential-binance-security-issue.html) і [The Hacker News](https://thehackernews.com/2026/10/binance-suffers-security-breach.html), Binance оцінює вплив у близько 6,3 млрд доларів, а приблизно 3 млрд уже заморожено в блокчейні.
- Біржа тимчасово призупинила ввід і виведення коштів і пообіцяла покрити збитки.
- За початковими висновками Binance, зловмисник міг отримати доступ через скомпрометований ноутбук DevOps-інженера та надсилати несанкціоновані запити на виведення коштів. Докази витоку приватних ключів не знайшли.
- Пізніше керівництво біржі заявило, що атака виявилась складнішою, ніж використання прав одного інженера, і пообіцяло детальний звіт.
- Емітенти стейблкоїнів Tether і Circle повідомили про заморожування частини пов'язаних коштів.

Хто саме стоїть за атакою, офіційно не підтверджено. Чекаємо на остаточний звіт розслідування.

## Чому це стосується кожного сайту

Binance має величезні бюджети на безпеку, і все одно одна ланка стала точкою входу. Найчастіше зламують не «непробивний код», а **людей і пристрої**: ноутбук адміністратора, пароль, доступ підрядника. Для малих сайтів і сервісів уроки ті самі.

## 7 практичних кроків безпеки

1. **Захистіть пристрої, з яких керуєте сайтом.** Оновлення системи, шифрування диска, антивірус, блокування екрана. Не працюйте з адмінкою на чужих чи спільних комп'ютерах.
2. **Двофакторна автентифікація всюди.** У пошті, хостингу, домені, базі даних, репозиторії коду. За можливості використовуйте ключі безпеки або застосунок-автентифікатор, а не SMS.
3. **Мінімальні права доступу.** Кожен обліковий запис має мати лише ті права, які потрібні для роботи. Один скомпрометований доступ не повинен давати змогу виконувати критичні дії самостійно.
4. **Розділяйте критичні операції.** Для дій із високим ризиком (видалення даних, виплати, зміна доступів) вимагайте підтвердження другої людини або другого каналу.
5. **Ключі й паролі зберігайте безпечно.** Менеджер паролів, окремі ключі для окремих сервісів, ніколи не зберігайте секрети в коді чи листуванні. Якщо є підозра на витік, змініть їх негайно.
6. **Моніторинг і план дій.** Сповіщення про нові входи й незвичну активність, резервні копії, і заздалегідь визначені дії на випадок інциденту: хто що робить, кого повідомити.
7. **Чесна комунікація.** Binance швидко призупинила операції й повідомила користувачам. Для будь-якого сервісу це правильний підхід: коротко, прямо й без прихованих деталей.

## Що можуть зробити користувачі

- Використовуйте **унікальні паролі** й увімкніть двофакторну автентифікацію в пошті та ключових акаунтах.
- Остерігайтеся **фішингу**: після гучних інцидентів шахраї розсилають фальшиві «листи від служби підтримки». Не переходьте за підозрілими посиланнями.
- Перевіряйте адресу сайту перед введенням даних.

Якщо ви продаєте чи орендуєте нерухомість онлайн, діють ті самі правила: не передавайте гроші наперед, не діліться кодами підтвердження й перевіряйте власника через [виписку з кадастру](/blog/yak-perevirity-vlasnyka-kvartyry-slovachchyna). Більше про безпечну оренду: [як знайти квартиру й не нарватися на шахраїв](/blog/yak-znayty-kvartyru-v-orendu-slovachchyna).

Стаття не є фінансовою консультацією. Дані про інцидент попередні, станом на 30.10.2026.`,
    author: "Topbyt Team",
    publishedAt: "2026-10-30T09:00:00Z",
    tags: ["безпека", "кібербезпека", "binance", "українцям"],
    seo: {
      metaTitle: "Безпека сайтів: уроки зламу Binance | Topbyt",
      metaDescription:
        "Що відомо про злам Binance 29–30 жовтня 2026 та 7 практичних кроків безпеки для власників сайтів і користувачів.",
      keywords: ["безпека сайту", "злам Binance", "кібербезпека", "двофакторна автентифікація"],
    },
    status: "published",
  },
  {
    id: "36",
    slug: "bezpecnost-webu-poucenia-z-hacku-binance",
    title: "Bezpečnosť webu: poučenia z hacku Binance a 7 krokov pre prevádzkovateľov",
    excerpt:
      "Burza Binance 29. – 30. októbra 2026 oznámila rozsiahly bezpečnostný incident. Čo je zatiaľ známe a ako chrániť web a používateľov.",
    content: `K 30. októbru 2026 svetové médiá informujú o najväčšej krádeži v histórii kryptomien: Binance oznámila bezpečnostný incident s dopadom približne **6,3 miliardy dolárov**. Vyšetrovanie pokračuje, preto sú údaje nižšie predbežné a môžu sa zmeniť.

## Čo je zatiaľ známe

- Podľa [CNBC](https://www.cnbc.com/2026/10/29/circle-tether-freeze-funds-impacted-by-potential-binance-security-issue.html) a [The Hacker News](https://thehackernews.com/2026/10/binance-suffers-security-breach.html) Binance odhaduje dopad na približne 6,3 mld. USD, z čoho je zhruba 3 mld. USD zmrazených.
- Burza dočasne pozastavila vklady a výbery a sľúbila pokryť straty.
- Podľa prvých zistení Binance mohol útočník získať prístup cez napadnutý notebook DevOps inžiniera a odosielať neoprávnené výbery. Dôkaz o úniku privátnych kľúčov sa nenašiel.
- Neskôr vedenie uviedlo, že útok bol zložitejší než zneužitie oprávnení jedného inžiniera, a sľúbilo podrobnú správu.
- Emitenti stablecoinov Tether a Circle oznámili zmrazenie časti súvisiacich prostriedkov.

Kto za útokom stojí, nie je oficiálne potvrdené.

## Prečo sa to týka každého webu

Binance má obrovské rozpočty na bezpečnosť a napriek tomu sa vstupným bodom stal jeden článok reťazca. Najčastejšie sa neprelamuje „nepreniknuteľný kód“, ale **ľudia a zariadenia**: notebook správcu, heslo, prístup dodávateľa. Pre menšie weby platia rovnaké poučenia.

## 7 praktických krokov

1. **Zabezpečte zariadenia, z ktorých web spravujete.** Aktualizácie, šifrovanie disku, antivírus, zamykanie obrazovky.
2. **Dvojfaktorové overenie všade.** V e-maile, hostingu, doméne, databáze aj repozitári. Ideálne bezpečnostné kľúče alebo autentifikačná aplikácia namiesto SMS.
3. **Minimálne oprávnenia.** Každý účet má mať iba práva, ktoré potrebuje.
4. **Oddeľte kritické operácie.** Pri rizikových krokoch (mazanie dát, platby, zmena prístupov) vyžadujte potvrdenie druhej osoby.
5. **Bezpečne uchovávajte kľúče a heslá.** Správca hesiel, samostatné kľúče pre každú službu, žiadne tajomstvá v kóde. Pri podozrení ich ihneď zmeňte.
6. **Monitoring a plán reakcie.** Upozornenia na nové prihlásenia, zálohy a vopred určený postup pri incidente.
7. **Otvorená komunikácia.** Rýchle a priame informovanie používateľov je správny prístup.

## Čo môžu urobiť používatelia

- Používajte **unikátne heslá** a zapnite dvojfaktorové overenie.
- Dávajte pozor na **phishing**: po veľkých incidentoch podvodníci rozosielajú falošné správy „podpory“.
- Pred zadaním údajov kontrolujte adresu stránky.

Ak predávate alebo prenajímate nehnuteľnosť online, platia rovnaké pravidlá: neposielajte peniaze vopred a vlastníka si overte cez list vlastníctva. Ako na to, vysvetľuje článok [Prehliadka bytu: kontrolný zoznam](/blog/prehliadka-bytu-kontrolny-zoznam).

Článok nie je finančným poradenstvom. Údaje o incidente sú predbežné, k 30. 10. 2026.`,
    author: "Topbyt Team",
    publishedAt: "2026-10-30T10:00:00Z",
    tags: ["bezpečnosť", "kybernetická bezpečnosť", "binance", "web"],
    seo: {
      metaTitle: "Bezpečnosť webu: poučenia z hacku Binance | Topbyt Blog",
      metaDescription:
        "Čo je známe o hacku Binance z 29. – 30. 10. 2026 a 7 praktických krokov bezpečnosti pre prevádzkovateľov webov a používateľov.",
      keywords: ["bezpečnosť webu", "hack Binance", "kybernetická bezpečnosť", "dvojfaktorové overenie"],
    },
    status: "published",
  },
  {
    id: "37",
    slug: "yak-chytaty-oholoshennya-pro-neruhomist-slovachchyna",
    title: "Як читати оголошення про нерухомість у Словаччині: словник термінів",
    excerpt:
      "Garsónka, 2-izbový, tehla чи panel, novostavba, energie v cene: пояснюємо слова, які трапляються в кожному словацькому оголошенні.",
    lang: "uk",
    content: `Словацькі оголошення про житло мають свою мову. Ось слова, які трапляються найчастіше, і що вони означають на практиці.

## Тип і розмір житла

- **Garsónka** — однокімнатна квартира-студія, зазвичай з кухнею в тій самій кімнаті.
- **1-izbový byt** — однокімнатна квартира з окремою кухнею.
- **2-izbový, 3-izbový byt** — дво- і трикімнатна квартира. У Словаччині рахують кімнати, кухня не входить у це число.
- **Rodinný dom** — приватний будинок.
- **Pozemok** — земельна ділянка.

## Будинок і стан

- **Tehla** — цегляний будинок. **Panel** — панельний. **Novostavba** — новобудова.
- **Pôvodný stav** — оригінальний стан без ремонту.
- **Čiastočná rekonštrukcia** — частковий ремонт. **Kompletná rekonštrukcia** — повний ремонт.
- **Zateplený dom** — утеплений будинок, це впливає на рахунки за опалення.

## Що є в квартирі

- **Balkón**, **lodžia** — балкон і лоджія.
- **Pivnica** — підвальне приміщення для зберігання.
- **Zariadený / nezariadený** — з меблями / без меблів.
- **Výťah** — ліфт. **Parkovanie** — паркування.

## Ціна та платежі

- **Cena dohodou** — ціна за домовленістю.
- **Energie v cene** — комунальні платежі входять у ціну оренди.
- **+ energie** або **zálohy** — комунальні сплачуються окремо як авансові платежі.
- **Kaucia** — депозит при оренді.
- **Bez provízie** — без комісії агентства. **RK** (realitná kancelária) — агентство нерухомості.

## Поради

1. Порівнюйте ціну за квадратний метр (**€/m²**), а не лише загальну суму.
2. Якщо площа не вказана, запитайте **úžitková plocha** (корисна площа).
3. Уточнюйте, що означає «energie v cene»: чи входить туди інтернет, опалення й вода.

Більше термінів про купівлю й іпотеку — у [словнику на сторінці для українців](/ukrajinci#glossary). Свіжі оголошення шукайте в розділі [нерухомість](/properties).`,
    author: "Topbyt Team",
    publishedAt: "2026-11-13T08:00:00Z",
    tags: ["українцям", "оголошення", "словник", "оренда"],
    seo: {
      metaTitle: "Як читати оголошення про нерухомість у Словаччині | Topbyt",
      metaDescription:
        "Garsónka, 2-izbový, tehla, novostavba, energie v cene: словник термінів зі словацьких оголошень про оренду й продаж житла.",
      keywords: ["garsónka що це", "2-izbový byt", "оголошення нерухомість Словаччина", "словацькі терміни житло"],
    },
    status: "published",
  },
  {
    id: "38",
    slug: "kvartyra-v-novobudovi-slovachchyna",
    title: "Квартира в новобудові в Словаччині: кроки купівлі та на що зважати",
    excerpt:
      "Резервація, договір про майбутній договір, колаудація, авансові платежі. Як безпечно купити квартиру в новобудові у Словаччині.",
    lang: "uk",
    content: `Новобудови у Словаччині продають ще до завершення будівництва. Це дає вибір планувань, але має свої ризики. Ось як зазвичай виглядає процес.

## Типові кроки

1. **Резервація** (rezervačná zmluva). Ви обираєте квартиру й сплачуєте резерваційний внесок. Квартира закріплюється за вами на певний строк.
2. **Договір про майбутній договір купівлі** (zmluva o budúcej kúpnej zmluve). Тут фіксують ціну, строки, графік платежів і стан, у якому вам передадуть квартиру.
3. **Авансові платежі** за графіком, якщо їх передбачено договором.
4. **Kolaudácia** — офіційне введення будинку в експлуатацію. Лише після неї квартиру можна зареєструвати в кадастрі як окрему одиницю.
5. **Договір купівлі-продажу та вклад до кадастру.** Право власності виникає після вкладу до кадастру.
6. **Передача квартири** з протоколом і переліком недоліків.

## На що звернути увагу

- **Хто забудовник.** Подивіться його попередні проєкти й відгуки, перевірте компанію в реєстрі.
- **Як захищені ваші гроші.** Запитайте, куди йдуть авансові платежі: на рахунок забудовника, у банківське чи нотаріальне зберігання (úschova). Захищений варіант кращий.
- **Строки та штрафи.** Що буде, якщо будівництво затягнеться? Чи є в договорі штраф для забудовника?
- **Стандарт оздоблення.** «Holobyt» означає квартиру без оздоблення, «na kľúč» — під ключ. Різниця в ціні буває суттєвою.
- **Додаткові витрати:** паркомісце, підвал, меблі, підключення.

## Іпотека на новобудову

Банки фінансують і новобудови, але порядок виплат може залежати від етапу будівництва. Розрахуйте платіж у [калькуляторі іпотеки](/ukrajinci#calculator) та прочитайте про [умови іпотеки для українців](/blog/ipoteka-v-slovachchyni-dlya-ukrayintsiv).

## Перед підписанням

Покажіть договір юристу, який знає словацьке право, і попросіть переклад, якщо щось незрозуміло. Не підписуйте під тиском «останньої квартири за цією ціною».

Більше про перевірку власника й обтяжень читайте в статті [виписка з кадастру (LV)](/blog/yak-perevirity-vlasnyka-kvartyry-slovachchyna).`,
    author: "Topbyt Team",
    publishedAt: "2026-11-13T09:00:00Z",
    tags: ["українцям", "новобудова", "купівля", "словаччина"],
    seo: {
      metaTitle: "Квартира в новобудові в Словаччині: кроки купівлі | Topbyt",
      metaDescription:
        "Як купити квартиру в новобудові в Словаччині: резервація, договір про майбутній договір, колаудація, захист авансів і підводні камені.",
      keywords: ["новобудова Словаччина", "купити квартиру в новобудові Словаччина", "kolaudácia", "holobyt"],
    },
    status: "published",
  },
  {
    id: "39",
    slug: "ahentstvo-neruhomosti-slovachchyna-komisiya",
    title: "Агентство нерухомості в Словаччині: комісія, договір і як працювати з ріелтором",
    excerpt:
      "Хто платить комісію, що має бути в договорі з агентством і як перевірити ріелтора. Практичні поради для українців у Словаччині.",
    lang: "uk",
    content: `Більшість оголошень у Словаччині подають агентства нерухомості (realitná kancelária, RK). Ось що варто знати, щоб співпраця була вигідною.

## Хто платить комісію

Правила не однакові для всіх угод, тому завжди уточнюйте:

- **При продажу** комісію часто сплачує продавець, і вона вже закладена в ціну. Але бувають і інші домовленості.
- **При оренді** комісію часто сплачує орендар, нерідко в розмірі однієї місячної оренди. Буває й так, що платить власник.
- У оголошеннях **«bez provízie»** означає, що комісії для вас немає.

Запитайте про комісію до огляду й попросіть письмове підтвердження.

## Що має бути в договорі з агентством

- Які послуги надає агентство (пошук, огляди, перевірка документів, підготовка договорів).
- Розмір і момент сплати комісії.
- Чи є ексклюзивність (exkluzívna zmluva) і на який строк.
- Як і коли договір можна припинити.

## Як перевірити агентство

1. Подивіться, чи є в нього сайт, офіс і реальні відгуки.
2. Перевірте компанію в Obchodný register (торговий реєстр).
3. Запитайте, чи агентство є членом професійної асоціації.
4. Не переказуйте завдаток на особистий рахунок агента. Платежі мають проходити на рахунок компанії, а за купівлі краще через úschova.

## Чи можна без агентства

Так. Багато власників продають і здають житло самостійно. Без агентства ви економите на комісії, але перевірку власника, договір і передачу коштів робите самі. Тут допоможуть статті про [виписку з кадастру](/blog/yak-perevirity-vlasnyka-kvartyry-slovachchyna) і [договір оренди](/blog/orenda-zhytla-v-slovachchyni-dogovir).

Оголошення від агентств і власників зібрані в [каталозі Topbyt](/properties). Якщо ви власник, можете [додати оголошення безкоштовно](/create-property).`,
    author: "Topbyt Team",
    publishedAt: "2026-11-13T10:00:00Z",
    tags: ["українцям", "агентство", "комісія", "оренда"],
    seo: {
      metaTitle: "Агентство нерухомості в Словаччині: комісія | Topbyt",
      metaDescription:
        "Хто платить комісію агентства нерухомості в Словаччині, що має бути в договорі з ріелтором і як перевірити агентство.",
      keywords: ["агентство нерухомості Словаччина", "комісія ріелтора Словаччина", "realitná kancelária", "оренда без комісії"],
    },
    status: "published",
  },
  {
    id: "40",
    slug: "novobudova-chy-vtorynne-zhytlo-slovachchyna",
    title: "Новобудова чи вторинне житло в Словаччині: що вибрати",
    excerpt:
      "Плюси й мінуси новобудов і квартир у старих будинках: ціна, ремонт, витрати на енергію, строки й ризики.",
    lang: "uk",
    content: `Вибір між новобудовою і квартирою в старому будинку залежить від бюджету, часу та готовності до ремонту.

## Новобудова (novostavba)

**Плюси:**
- Сучасне утеплення й вікна, тож нижчі витрати на опалення.
- Можна вибрати планування й оздоблення.
- Новий ліфт, комунікації, часто паркування.

**Мінуси:**
- Зазвичай вища ціна за квадратний метр.
- Якщо купуєте на етапі будівництва, чекатимете на здачу й несете ризик затримки.
- «Holobyt» потребує додаткових витрат на оздоблення.

## Вторинне житло (staršia zástavba)

**Плюси:**
- Можна заселитися швидко.
- Часто нижча ціна, особливо в панельних будинках.
- Інфраструктура навколо вже є: школи, магазини, транспорт.

**Мінуси:**
- Можливий ремонт: проводка, труби, вікна.
- Вищі витрати на енергію, якщо будинок не утеплений (див. «zateplený dom» в оголошенні).
- Важливо перевірити фонд ремонту будинку та плани управителя.

## Як порівнювати

1. Рахуйте **повну вартість**: ціна + ремонт або оздоблення + меблі.
2. Порівнюйте **щомісячні витрати**: іпотека, енергії, внесок у фонд ремонту.
3. Дивіться на **енергетичний сертифікат** будинку.
4. Під час огляду користуйтеся [чек-листом огляду квартири](/blog/chek-lyst-ohlyadu-kvartyry-pered-kupivleyu).

## Іпотека

Банки фінансують обидва варіанти. Порахуйте платіж у [калькуляторі іпотеки](/ukrajinci#calculator). Про купівлю новобудови детально — у статті [квартира в новобудові в Словаччині](/blog/kvartyra-v-novobudovi-slovachchyna).

Терміни з оголошень (tehla, panel, novostavba) пояснюємо в [словнику оголошень](/blog/yak-chytaty-oholoshennya-pro-neruhomist-slovachchyna).`,
    author: "Topbyt Team",
    publishedAt: "2026-11-13T11:00:00Z",
    tags: ["українцям", "новобудова", "купівля", "порівняння"],
    seo: {
      metaTitle: "Новобудова чи вторинне житло в Словаччині | Topbyt",
      metaDescription:
        "Що вибрати в Словаччині: новобудову чи квартиру в старому будинку. Ціна, ремонт, енергії, строки та ризики.",
      keywords: ["новобудова чи вторинка Словаччина", "квартира в старому будинку Словаччина", "novostavba"],
    },
    status: "published",
  },
];
