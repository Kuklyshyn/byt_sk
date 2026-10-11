// SEO composable for Topbyt marketplace
// Provides centralized SEO management for all pages

export const useSEO = () => {
  const config = useRuntimeConfig();
  const baseUrl = config.public.siteUrl || "https://www.topbyt.sk";

  // Set homepage SEO
  const setHomepageSEO = () => {
    useHead({
      title:
        "Topbyt – Nehnuteľnosti na Slovensku | Predaj a prenájom bytov a domov",
      meta: [
        {
          name: "description",
          content:
            "Topbyt.sk – predaj a prenájom bytov, domov a pozemkov na Slovensku. Inzercia zdarma, hypotekárna kalkulačka a rady pre kupujúcich.",
        },
        {
          name: "keywords",
          content:
            "nehnuteľnosti na Slovensku, predaj a prenájom nehnuteľností online, byty, domy, pozemky, komerčné nehnuteľnosti, garáže, Topbyt.sk, slovenský realitný portál, nehnuteľnosti zdarma",
        },
        {
          property: "og:title",
          content:
            "Topbyt – Nehnuteľnosti na Slovensku | Predaj a prenájom bytov a domov",
        },
        {
          property: "og:description",
          content:
            "Predaj a prenájom bytov, domov a pozemkov na Slovensku. Inzercia zdarma na Topbyt.sk.",
        },
        {
          property: "og:image",
          content: `${baseUrl}/og-image.jpg`,
        },
        {
          property: "og:url",
          content: baseUrl,
        },
        {
          property: "og:type",
          content: "website",
        },
        {
          property: "og:site_name",
          content: "Topbyt",
        },
        {
          name: "twitter:card",
          content: "summary_large_image",
        },
        {
          name: "twitter:title",
          content:
            "Topbyt – Nehnuteľnosti na Slovensku | Predaj a prenájom bytov a domov",
        },
        {
          name: "twitter:description",
          content:
            "Predaj a prenájom bytov, domov a pozemkov na Slovensku. Inzercia zdarma na Topbyt.sk.",
        },
        {
          name: "twitter:image",
          content: `${baseUrl}/og-image.jpg`,
        },
      ],
      link: [
        {
          rel: "canonical",
          href: baseUrl,
        },
      ],
    });
  };

  // Set ads listing SEO
  const setAdsListingSEO = (category?: string, region?: string) => {
    let title = "Všetky inzeráty - Topbyt";
    let description =
      "Prehliadajte všetky inzeráty na Topbyt. Nájdite to, čo hľadáte.";
    let url = `${baseUrl}/ads`;

    if (category && region) {
      title = `${category} v ${region} - Inzeráty - Topbyt`;
      description = `Nájdite ${category} v ${region}. Aktuálne inzeráty na Topbyt.`;
      url = `${baseUrl}/ads?category=${category}&region=${region}`;
    } else if (category) {
      title = `${category} - Inzeráty - Topbyt`;
      description = `Všetky inzeráty v kategórii ${category}. Nájdite to, čo hľadáte.`;
      url = `${baseUrl}/ads?category=${category}`;
    } else if (region) {
      title = `Inzeráty v ${region} - Topbyt`;
      description = `Všetky inzeráty v regióne ${region}. Miestne ponuky a služby.`;
      url = `${baseUrl}/ads?region=${region}`;
    }

    useHead({
      title,
      meta: [
        {
          name: "description",
          content: description,
        },
        {
          property: "og:title",
          content: title,
        },
        {
          property: "og:description",
          content: description,
        },
        {
          property: "og:url",
          content: url,
        },
      ],
      link: [
        {
          rel: "canonical",
          href: url,
        },
      ],
    });
  };

  // Set individual ad SEO
  const setAdSEO = (ad: any) => {
    const title = `${ad.title} - ${
      ad.price ? `${ad.price}€` : "Cena dohodou"
    } - Topbyt`;
    const description = ad.description
      ? ad.description.substring(0, 160) +
        (ad.description.length > 160 ? "..." : "")
      : `${ad.title} - Pozrite si tento inzerát na Topbyt.`;
    const url = `${baseUrl}/ads/${ad.id}`;
    const image = ad.images?.[0] || `${baseUrl}/og-image.jpg`;

    useHead({
      title,
      meta: [
        {
          name: "description",
          content: description,
        },
        {
          property: "og:title",
          content: title,
        },
        {
          property: "og:description",
          content: description,
        },
        {
          property: "og:image",
          content: image,
        },
        {
          property: "og:url",
          content: url,
        },
        {
          property: "og:type",
          content: "article",
        },
      ],
      link: [
        {
          rel: "canonical",
          href: url,
        },
      ],
    });
  };

  // Set legal page SEO
  const setLegalPageSEO = (
    pageTitle: string,
    pageDescription: string,
    slug: string
  ) => {
    const title = `${pageTitle} - Topbyt`;
    const url = `${baseUrl}/legal/${slug}`;

    useHead({
      title,
      meta: [
        {
          name: "description",
          content: pageDescription,
        },
        {
          name: "robots",
          content: "index, follow",
        },
        {
          property: "og:title",
          content: title,
        },
        {
          property: "og:description",
          content: pageDescription,
        },
        {
          property: "og:url",
          content: url,
        },
      ],
      link: [
        {
          rel: "canonical",
          href: url,
        },
      ],
    });
  };

  // Set category page SEO
  const setCategorySEO = (category: any) => {
    const title = `${category.name} - Kategórie - Topbyt`;
    const description = `Všetky inzeráty v kategórii ${category.name}. Nájdite ${category.name} na Topbyt.`;
    const url = `${baseUrl}/categories/${category.slug}`;

    useHead({
      title,
      meta: [
        {
          name: "description",
          content: description,
        },
        {
          property: "og:title",
          content: title,
        },
        {
          property: "og:description",
          content: description,
        },
        {
          property: "og:url",
          content: url,
        },
      ],
      link: [
        {
          rel: "canonical",
          href: url,
        },
      ],
    });
  };

  // Set individual ad page SEO with enhanced metadata and structured data
  const setAdPageSEO = (
    ad: any,
    breadcrumbs?: Array<{ name: string; url: string }>
  ) => {
    const title = `${ad.title} - ${
      ad.price ? `${ad.price}€` : "Cena dohodou"
    } - Topbyt`;
    const description = ad.description
      ? ad.description.substring(0, 160) +
        (ad.description.length > 160 ? "..." : "")
      : `${ad.title} - Pozrite si tento inzerát na Topbyt.`;
    const url = `${baseUrl}/ads/${ad.id}`;
    const image = ad.images?.[0] || `${baseUrl}/og-image.jpg`;

    // Generate structured data for the ad
    const structuredData = {
      "@context": "https://schema.org",
      "@type": "Product",
      name: ad.title,
      description: ad.description,
      image: ad.images || [],
      offers: {
        "@type": "Offer",
        price: ad.price,
        priceCurrency: "EUR",
        availability:
          ad.status === "ACTIVE"
            ? "https://schema.org/InStock"
            : "https://schema.org/OutOfStock",
        seller: {
          "@type": "Person",
          name: ad.profiles?.name || "Predávajúci",
        },
      },
      category: ad.category,
      location: {
        "@type": "Place",
        name: ad.location,
      },
    };

    // Generate breadcrumb structured data
    const breadcrumbStructuredData = breadcrumbs
      ? {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: breadcrumbs.map((crumb, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: crumb.name,
            item: `${baseUrl}${crumb.url}`,
          })),
        }
      : null;

    useHead({
      title,
      meta: [
        {
          name: "description",
          content: description,
        },
        {
          name: "keywords",
          content: `${ad.category}, ${ad.location}, ${ad.title}, predaj, kúpa, inzerát, Topbyt`,
        },
        {
          property: "og:title",
          content: title,
        },
        {
          property: "og:description",
          content: description,
        },
        {
          property: "og:image",
          content: image,
        },
        {
          property: "og:url",
          content: url,
        },
        {
          property: "og:type",
          content: "product",
        },
        {
          property: "og:site_name",
          content: "Topbyt",
        },
        {
          property: "product:price:amount",
          content: ad.price?.toString() || "0",
        },
        {
          property: "product:price:currency",
          content: "EUR",
        },
        {
          name: "twitter:card",
          content: "summary_large_image",
        },
        {
          name: "twitter:title",
          content: title,
        },
        {
          name: "twitter:description",
          content: description,
        },
        {
          name: "twitter:image",
          content: image,
        },
      ],
      link: [
        {
          rel: "canonical",
          href: url,
        },
      ],
      script: [
        {
          type: "application/ld+json",
          innerHTML: JSON.stringify(structuredData),
        },
        ...(breadcrumbStructuredData
          ? [
              {
                type: "application/ld+json",
                innerHTML: JSON.stringify(breadcrumbStructuredData),
              },
            ]
          : []),
      ],
    });
  };

  // Property listing SEO
  const setPropertyListingSEO = () => {
    useHead({
      title: "Nehnuteľnosti na Slovensku - Predaj a prenájom | Topbyt.sk",
      meta: [
        {
          name: "description",
          content:
            "Nájdite si ideálnu nehnuteľnosť na Slovensku. Byty, domy, pozemky a komerčné nehnuteľnosti na predaj a prenájom. Bezplatné inzeráty na Topbyt.sk.",
        },
        {
          name: "keywords",
          content:
            "nehnuteľnosti slovensko, byty na predaj, domy na predaj, prenájom bytov, pozemky, komerčné nehnuteľnosti, realitný portál",
        },
      ],
    });
  };

  // Property detail SEO
  const setPropertyDetailSEO = (property: any) => {
    const title = `${property.title} - ${property.price}€ | Topbyt.sk`;
    const description = `${property.title} v lokalite ${
      property.city || property.location || "neznáma lokalita"
    }. Plocha: ${property.area_total || "N/A"}m². ${(
      property.description || ""
    ).substring(0, 150)}...`;

    useHead({
      title,
      meta: [
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        {
          property: "og:image",
          content: property.images?.[0] || "/default-property.jpg",
        },
      ],
    });
  };

  // Create property SEO
  const setCreatePropertySEO = () => {
    useHead({
      title: "Pridať nehnuteľnosť - Bezplatne | Topbyt.sk",
      meta: [
        {
          name: "description",
          content:
            "Pridajte svoju nehnuteľnosť na predaj alebo prenájom zadarmo. Jednoduché pridanie inzerátu na najväčšom realitnom portáli na Slovensku.",
        },
      ],
    });
  };

  return {
    setHomepageSEO,
    setAdsListingSEO,
    setAdSEO,
    setAdPageSEO,
    setLegalPageSEO,
    setCategorySEO,
    setPropertyListingSEO,
    setPropertyDetailSEO,
    setCreatePropertySEO,
  };
};
