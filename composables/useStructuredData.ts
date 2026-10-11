// Structured data composable for SEO
// Provides JSON-LD schema markup for better search engine understanding

export const useStructuredData = () => {
  const config = useRuntimeConfig();
  const baseUrl = config.public.siteUrl || "https://www.topbyt.sk";

  // Organization schema for homepage
  const setOrganizationSchema = () => {
    useHead({
      script: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Topbyt",
            description:
              "Bezplatná inzercia na Slovensku. Predaj a kúpa nehnuteľností online. Inzeráty zdarma – Topbyt.sk",
            url: baseUrl,
            logo: `${baseUrl}/logo.png`,
            sameAs: [
              // Add social media links when available
              // 'https://www.facebook.com/topbyt',
              // 'https://www.instagram.com/topbyt'
            ],
            contactPoint: {
              "@type": "ContactPoint",
              contactType: "customer service",
              email: "support@topbyt.sk",
              availableLanguage: "Slovak",
            },
            address: {
              "@type": "PostalAddress",
              addressCountry: "SK",
              addressLocality: "Slovakia",
            },
          }),
        },
      ],
    });
  };

  // Website schema
  const setWebsiteSchema = () => {
    useHead({
      script: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "Topbyt",
            description:
              "Bezplatná inzercia na Slovensku. Predaj a kúpa nehnuteľností online. Inzeráty zdarma – Topbyt.sk",
            url: baseUrl,
            potentialAction: {
              "@type": "SearchAction",
              target: {
                "@type": "EntryPoint",
                urlTemplate: `${baseUrl}/properties?q={search_term_string}`,
              },
              "query-input": "required name=search_term_string",
            },
          }),
        },
      ],
    });
  };

  // Product schema for individual ads
  const setProductSchema = (ad: any) => {
    const schema = {
      "@context": "https://schema.org",
      "@type": "Product",
      name: ad.title,
      description: ad.description,
      image: ad.images || [],
      url: `${baseUrl}/ads/${ad.id}`,
      sku: ad.id,
      category: ad.category?.name,
      brand: ad.brand || "Neznačkové",
      offers: {
        "@type": "Offer",
        price: ad.price || 0,
        priceCurrency: "EUR",
        availability:
          ad.status === "active"
            ? "https://schema.org/InStock"
            : "https://schema.org/OutOfStock",
        seller: {
          "@type": "Person",
          name: ad.user?.name || "Predávajúci",
        },
        priceValidUntil: ad.expires_at,
        itemCondition:
          ad.condition === "new"
            ? "https://schema.org/NewCondition"
            : ad.condition === "used"
            ? "https://schema.org/UsedCondition"
            : "https://schema.org/UnknownCondition",
      },
    };

    // Add location if available
    if (ad.location) {
      schema.offers.availableAtOrFrom = {
        "@type": "Place",
        name: ad.location,
        address: {
          "@type": "PostalAddress",
          addressCountry: "SK",
        },
      };
    }

    useHead({
      script: [
        {
          type: "application/ld+json",
          children: JSON.stringify(schema),
        },
      ],
    });
  };

  // Breadcrumb schema
  const setBreadcrumbSchema = (
    breadcrumbs: Array<{ name: string; url: string }>
  ) => {
    const itemListElement = breadcrumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: crumb.url,
    }));

    useHead({
      script: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement,
          }),
        },
      ],
    });
  };

  // FAQ schema for legal pages
  const setFAQSchema = (faqs: Array<{ question: string; answer: string }>) => {
    const mainEntity = faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    }));

    useHead({
      script: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity,
          }),
        },
      ],
    });
  };

  // Local business schema (if applicable)
  const setLocalBusinessSchema = () => {
    useHead({
      script: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: "Topbyt",
            description:
              "Bezplatná inzercia na Slovensku. Predaj a kúpa nehnuteľností online. Inzeráty zdarma – Topbyt.sk",
            url: baseUrl,
            telephone: "+421-XXX-XXX-XXX", // Replace with actual phone
            email: "support@topbyt.sk",
            address: {
              "@type": "PostalAddress",
              addressCountry: "SK",
            },
            geo: {
              "@type": "GeoCoordinates",
              latitude: 48.1486, // Bratislava coordinates as example
              longitude: 17.1077,
            },
            openingHours: "Mo-Su 00:00-23:59", // Online 24/7
            priceRange: "€",
          }),
        },
      ],
    });
  };

  return {
    setOrganizationSchema,
    setWebsiteSchema,
    setProductSchema,
    setBreadcrumbSchema,
    setFAQSchema,
    setLocalBusinessSchema,
  };
};
