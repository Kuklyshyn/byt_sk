import type { BlogPost } from "~/types/blog";

// Enhanced blog post data validation with error recovery
const validateBlogPostData = (posts: BlogPost[]): BlogPost[] => {
  const validPosts: BlogPost[] = [];

  posts.forEach((post, index) => {
    try {
      const errors: string[] = [];
      const warnings: string[] = [];

      // Required field validation
      if (
        !post.id ||
        typeof post.id !== "string" ||
        post.id.trim().length === 0
      ) {
        errors.push("Missing or invalid ID");
      }

      if (
        !post.slug ||
        typeof post.slug !== "string" ||
        post.slug.trim().length === 0
      ) {
        errors.push("Missing or invalid slug");
      } else if (!/^[a-z0-9-]+$/.test(post.slug)) {
        errors.push(
          "Slug must contain only lowercase letters, numbers, and hyphens"
        );
      }

      if (
        !post.title ||
        typeof post.title !== "string" ||
        post.title.trim().length === 0
      ) {
        errors.push("Missing or invalid title");
      }

      if (
        !post.excerpt ||
        typeof post.excerpt !== "string" ||
        post.excerpt.trim().length === 0
      ) {
        errors.push("Missing or invalid excerpt");
      }

      if (
        !post.content ||
        typeof post.content !== "string" ||
        post.content.trim().length === 0
      ) {
        errors.push("Missing or invalid content");
      }

      if (
        !post.author ||
        typeof post.author !== "string" ||
        post.author.trim().length === 0
      ) {
        errors.push("Missing or invalid author");
      }

      if (!post.publishedAt || typeof post.publishedAt !== "string") {
        errors.push("Missing publishedAt date");
      } else {
        const publishedDate = new Date(post.publishedAt);
        if (isNaN(publishedDate.getTime())) {
          errors.push("Invalid publishedAt date format");
        }
      }

      // Validate updatedAt if present
      if (post.updatedAt) {
        if (typeof post.updatedAt !== "string") {
          warnings.push("updatedAt should be a string");
        } else {
          const updatedDate = new Date(post.updatedAt);
          if (isNaN(updatedDate.getTime())) {
            warnings.push("Invalid updatedAt date format");
          }
        }
      }

      if (!post.tags || !Array.isArray(post.tags) || post.tags.length === 0) {
        errors.push("Missing or invalid tags array");
      } else {
        const invalidTags = post.tags.filter(
          (tag) => typeof tag !== "string" || tag.trim().length === 0
        );
        if (invalidTags.length > 0) {
          errors.push("All tags must be non-empty strings");
        }
      }

      if (!post.status || !["published", "draft"].includes(post.status)) {
        errors.push("Status must be 'published' or 'draft'");
      }

      if (!post.seo || typeof post.seo !== "object") {
        errors.push("Missing or invalid SEO object");
      } else {
        // Validate SEO fields
        if (post.seo.metaTitle && typeof post.seo.metaTitle !== "string") {
          warnings.push("SEO metaTitle should be a string");
        }
        if (
          post.seo.metaDescription &&
          typeof post.seo.metaDescription !== "string"
        ) {
          warnings.push("SEO metaDescription should be a string");
        }
        if (post.seo.keywords && !Array.isArray(post.seo.keywords)) {
          warnings.push("SEO keywords should be an array");
        }
      }

      // Validate featuredImage if present
      if (post.featuredImage) {
        if (
          typeof post.featuredImage !== "string" ||
          post.featuredImage.trim().length === 0
        ) {
          warnings.push("featuredImage should be a non-empty string");
        } else {
          const validExtensions = [
            ".jpg",
            ".jpeg",
            ".png",
            ".webp",
            ".gif",
            ".svg",
          ];
          const hasValidExtension = validExtensions.some((ext) =>
            post.featuredImage!.toLowerCase().endsWith(ext)
          );
          if (!hasValidExtension) {
            warnings.push("featuredImage should have a valid image extension");
          }
        }
      }

      // Log warnings
      if (warnings.length > 0) {
        console.warn(
          `Blog post warnings at index ${index} (ID: ${post.id}):`,
          warnings
        );
      }

      // If there are errors, log them and skip this post
      if (errors.length > 0) {
        console.error(
          `Invalid blog post at index ${index} (ID: ${post.id || "unknown"}):`,
          errors
        );
        console.error("Post data:", post);
        return; // Skip this post
      }

      // Post is valid, add it to the valid posts array
      validPosts.push(post);
    } catch (error) {
      console.error(`Error validating blog post at index ${index}:`, error);
      console.error("Post data:", post);
      // Skip this post due to validation error
    }
  });

  console.info(
    `Blog post validation complete: ${validPosts.length}/${posts.length} posts are valid`
  );

  return validPosts;
};

const rawBlogPosts: BlogPost[] = [
  {
    id: "1",
    slug: "ako-vybrat-nehnutelnost",
    title: "Ako vybrať správnu nehnuteľnosť na Slovensku",
    excerpt:
      "Komplexný sprievodca výberom nehnuteľnosti s praktickými radami pre úspešnú kúpu domu alebo bytu na slovenskom trhu.",
    content: `# Ako vybrať správnu nehnuteľnosť na Slovensku

Výber nehnuteľnosti je jedným z najdôležitejších finančných rozhodnutí v živote. Na slovenskom trhu nehnuteľností je potrebné zvážiť množstvo faktorov.

## Kľúčové faktory pri výbere

### 1. Lokalita
Lokalita je často najdôležitejším faktorom ovplyvňujúcim hodnotu nehnuteľnosti. Zvážte:
- Dostupnosť verejnej dopravy
- Blízkosť škôl a zdravotníckych zariadení
- Rozvojové plány oblasti
- Bezpečnosť okolia

### 2. Technický stav
Dôkladne preskúmajte technický stav nehnuteľnosti:
- Stav strechy a fasády
- Kvalita okien a dverí
- Stav inštalácií (elektrika, voda, plyn)
- Energetická náročnosť budovy

### 3. Právne aspekty
Nezabudnite na právnu stránku:
- Overenie vlastníckych práv
- Kontrola záložných práv
- Stavebné povolenia a kolaudácie
- Územný plán a možné obmedzenia

## Záver

Výber nehnuteľnosti vyžaduje čas a dôkladnú prípravu. Neváhajte konzultovať s odborníkmi a využiť služby realitných maklérov.`,
    author: "Topbyt Team",
    publishedAt: "2024-01-15T10:00:00Z",
    updatedAt: "2024-01-20T14:30:00Z",
    tags: ["nehnuteľnosti", "rady", "kúpa", "slovensko"],
    featuredImage: "https://lenkakuk.sirv.com/byt/1.jpg?w=900&q=85",
    seo: {
      metaTitle: "Ako vybrať správnu nehnuteľnosť na Slovensku | Topbyt Blog",
      metaDescription:
        "Praktické rady pre výber nehnuteľnosti na Slovensku. Všetko o lokalite, technickom stave a právnych aspektoch kúpy.",
      keywords: ["nehnuteľnosti", "výber", "slovensko", "kúpa", "dom", "byt"],
    },
    status: "published",
  },
  {
    id: "2",
    slug: "investicie-do-nehnutelnosti",
    title: "Investície do nehnuteľností: Príležitosti a riziká",
    excerpt:
      "Prečo investovať do nehnuteľností a ako minimalizovať riziká. Analýza slovenského trhu a najlepšie stratégie pre začiatočníkov.",
    content: `# Investície do nehnuteľností: Príležitosti a riziká

Investície do nehnuteľností patria medzi najobľúbenejšie formy investovania na Slovensku. Ponúkajú stabilný príjem a potenciál rastu hodnoty.

## Výhody investícií do nehnuteľností

### Stabilný príjem
- Pravidelný mesačný príjem z nájmu
- Možnosť zvyšovania nájomného v čase
- Relatívna stabilita oproti akciám

### Ochrana pred infláciou
- Nehnuteľnosti si zachovávajú reálnu hodnotu
- Nájomné rastie s infláciou
- Dlhodobý rast hodnoty majetku

## Riziká a ako ich minimalizovať

### Trhové riziká
- Pokles cien nehnuteľností
- Zmeny v dopyte po nájme
- Ekonomické krízy

### Operačné riziká
- Prázdne obdobia bez nájomníkov
- Náklady na údržbu a opravy
- Problematickí nájomníci

## Stratégie pre začiatočníkov

1. **Začnite malým projektom** - Jeden byt alebo menší dom
2. **Dôkladne preskúmajte lokalitu** - Dopyt po nájme, rozvojové plány
3. **Kalkulujte všetky náklady** - Nie len kúpnu cenu, ale aj údržbu, dane, poistenie
4. **Vytvorte si rezervy** - Na neočakávané výdavky a prázdne obdobia

## Záver

Investície do nehnuteľností môžu byť výnosné, ale vyžadujú si dôkladnú prípravu a pochopenie trhu.`,
    author: "Topbyt Team",
    publishedAt: "2024-01-10T09:00:00Z",
    tags: ["investície", "nehnuteľnosti", "financie", "nájom"],
    featuredImage: "https://lenkakuk.sirv.com/byt/2.jpg?w=900&q=85",
    seo: {
      metaTitle: "Investície do nehnuteľností na Slovensku | Topbyt Blog",
      metaDescription:
        "Kompletný sprievodca investovaním do nehnuteľností. Výhody, riziká a stratégie pre úspešné investície na slovenskom trhu.",
      keywords: [
        "investície",
        "nehnuteľnosti",
        "nájom",
        "výnosnosť",
        "slovensko",
      ],
    },
    status: "published",
  },
  {
    id: "3",
    slug: "trendy-na-trhu-nehnutelnosti-2025",
    title: "Trendy na trhu nehnuteľností v roku 2025",
    excerpt:
      "Aké sú aktuálne trendy na slovenskom trhu nehnuteľností? Analýza cien, dopytu a prognózy pre rok 2025.",
    content: `# Trendy na trhu nehnuteľností v roku 2025

Rok 2025 prináša nové výzvy a príležitosti na slovenskom trhu nehnuteľností. Pozrime sa na kľúčové trendy.

## Vývoj cien nehnuteľností

### Bratislava a okolie
- Pokračujúci rast cien v centre mesta
- Zvýšený dopyt po nehnuteľnostiach v satelitných mestách
- Nové rezidenčné projekty v okrajových častiach

### Regionálne mestá
- Stabilizácia cien v Košiciach a Žiline
- Rastúci záujem o nehnuteľnosti v Nitre a Trnave
- Oživenie trhu v menších mestách

## Nové technológie v realitách

### Virtuálne prehliadky
- 360° fotografie a videá
- VR technológie pre lepší zážitok
- Online podpisovanie zmlúv

### Smart home technológie
- Inteligentné systémy riadenia
- Energetická efektívnosť
- Bezpečnostné systémy

## Zmeny v preferenciách kupujúcich

### Post-pandémické trendy
- Väčší dôraz na domáce kancelárie
- Potreba vonkajších priestorov (balkóny, terasy)
- Preferencia menej hustej zástavby

### Udržateľnosť
- Ekologické materiály
- Obnoviteľné zdroje energie
- Nízka energetická náročnosť

## Prognózy na rok 2025

Experti očakávajú:
- Mierny rast cien v Bratislave (3-5%)
- Stabilizáciu v regionálnych mestách
- Zvýšený dopyt po energeticky efektívnych nehnuteľnostiach

## Záver

Trh nehnuteľností sa neustále vyvíja. Kľúčom k úspechu je sledovanie trendov a prispôsobenie sa meniacim sa potrebám.`,
    author: "Topbyt Team",
    publishedAt: "2024-01-05T11:00:00Z",
    tags: ["trendy", "trh", "2025", "analýza", "ceny"],
    featuredImage: "https://lenkakuk.sirv.com/byt/3.jpg?w=900&q=85",
    seo: {
      metaTitle: "Trendy na trhu nehnuteľností 2025 | Topbyt Blog",
      metaDescription:
        "Aktuálne trendy a prognózy na slovenskom trhu nehnuteľností pre rok 2025. Analýza cien, technológií a preferencií kupujúcich.",
      keywords: [
        "trendy",
        "nehnuteľnosti",
        "2025",
        "slovensko",
        "ceny",
        "prognózy",
      ],
    },
    status: "published",
  },
  {
    id: "4",
    slug: "hypoteka-vs-hotovost",
    title: "Hypotéka vs. hotovosť: Čo je lepšie pri kúpe nehnuteľnosti?",
    excerpt:
      "Porovnanie výhod a nevýhod financovania nehnuteľnosti hypotékou oproti platbe v hotovosti. Ktorá možnosť je pre vás vhodnejšia?",
    content: `# Hypotéka vs. hotovosť: Čo je lepšie pri kúpe nehnuteľnosti?

Pri kúpe nehnuteľnosti stojíte pred dôležitým rozhodnutím: financovať kúpu hypotékou alebo zaplatiť v hotovosti?

## Platba v hotovosti

### Výhody
- **Žiadne úroky** - Ušetríte na úrokových nákladoch
- **Rýchlejší proces** - Bez čakania na schválenie úveru
- **Silnejšia pozícia** - Predávajúci preferujú hotovostných kupujúcich
- **Žiadne mesačné splátky** - Nehnuteľnosť je vaša bez záväzkov

### Nevýhody
- **Vysoké počiatočné náklady** - Potrebujete celú sumu naraz
- **Strata likvidity** - Väčšina úspor je viazaná v nehnuteľnosti
- **Ušlé investičné príležitosti** - Peniaze nemôžete investovať inak

## Hypotekárny úver

### Výhody
- **Nižšie počiatočné náklady** - Stačí vlastný vklad (zvyčajne 10-20%)
- **Zachovanie likvidity** - Časť peňazí môžete investovať inak
- **Daňové výhody** - Úroky z hypotéky sú daňovo uznateľné
- **Páka** - Môžete kúpiť drahšiu nehnuteľnosť

### Nevýhody
- **Úrokové náklady** - Celkovo zaplatíte viac
- **Mesačné záväzky** - Pravidelné splátky na 15-30 rokov
- **Riziko** - Pri neschopnosti splácať môžete prísť o nehnuteľnosť
- **Administratíva** - Zdĺhavý proces schvaľovania

## Ako sa rozhodnúť?

### Zvoľte hotovosť, ak:
- Máte dostatok úspor bez ohrozenia finančnej stability
- Chcete sa vyhnúť dlhodobým záväzkom
- Úrokové sadzby sú vysoké
- Potrebujete rýchlo uzavrieť obchod

### Zvoľte hypotéku, ak:
- Nemáte dostatok hotovosti
- Môžete investovať zvyšné peniaze s vyšším výnosom ako sú úroky
- Úrokové sadzby sú nízke
- Chcete zachovať finančnú flexibilitu

## Záver

Rozhodnutie závisí od vašej finančnej situácie, cieľov a rizikového profilu. Konzultujte s finančným poradcom.`,
    author: "Topbyt Team",
    publishedAt: "2023-12-28T08:00:00Z",
    tags: ["hypotéka", "financovanie", "hotovosť", "úver"],
    featuredImage: "https://lenkakuk.sirv.com/byt/5.jpg?w=900&q=85",
    seo: {
      metaTitle: "Hypotéka vs. hotovosť pri kúpe nehnuteľnosti | Topbyt Blog",
      metaDescription:
        "Porovnanie výhod a nevýhod financovania nehnuteľnosti hypotékou oproti platbe v hotovosti. Praktické rady pre rozhodovanie.",
      keywords: [
        "hypotéka",
        "hotovosť",
        "financovanie",
        "nehnuteľnosť",
        "úver",
      ],
    },
    status: "draft",
  },
];

// Export validated blog posts
export const blogPosts: BlogPost[] = validateBlogPostData(rawBlogPosts);
