type BreadcrumbItem = {
  name: string;
  item: string;
};

type SeoJsonLdProps = {
  breadcrumbs?: BreadcrumbItem[];
};

export default function SeoJsonLd({ breadcrumbs }: SeoJsonLdProps) {
  const siteUrl = "https://www.gsobridalstudio.com";

  const graph: Record<string, unknown>[] = [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "GSO Bridal Studio",
      url: siteUrl,
      description: "Bridal makeup, party makeup, hairstyling, salon services, and professional beauty courses in Balachaur, Punjab.",
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/og-image.jpg`,
        width: 1200,
        height: 630
      },
      telephone: "+919781265400",
      email: "rajjpal33@gmail.com",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Bulewal Morh, Near Kulwinder DJ, Balachaur-Bhaddi Road",
        addressLocality: "Balachaur",
        addressRegion: "Punjab",
        postalCode: "144521",
        addressCountry: "IN"
      }
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "GSO Bridal Studio",
      publisher: {
        "@id": `${siteUrl}/#organization`
      },
      inLanguage: "en-IN"
    }
  ];

  if (breadcrumbs?.length) {
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: breadcrumbs.map((breadcrumb, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: breadcrumb.name,
        item: breadcrumb.item
      }))
    });
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": graph
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c")
      }}
    />
  );
}
