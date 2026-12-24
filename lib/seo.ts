import type { Metadata } from "next";
import type { Solution } from "./content";
import { siteUrl } from "./env";
import { locales, tx, type Lang } from "./i18n";
import type { Service } from "./services";

export const SITE_URL = siteUrl();

const trim = (s: string, n: number) => (s.length > n ? s.slice(0, n - 1).trimEnd() + "…" : s);

/** SEO values for one solution in one language, with sensible defaults when the dashboard left them blank. */
export function seoOf(s: Solution, lang: Lang) {
  const f = s.seo?.langs?.[lang] ?? {};
  const title = f.title?.trim();
  return {
    title: title || `${tx(s.name, lang)}: ${tx(s.tagline, lang)}`,
    customTitle: Boolean(title),
    description: f.description?.trim() || trim(tx(s.description, lang), 160),
    keywords: (f.keywords ?? "").split(",").map((k) => k.trim()).filter(Boolean),
    schema: f.schema?.trim() ?? "",
  };
}

/** Next.js metadata for a solution page: title, description, keywords, canonical, hreflang, Open Graph, Twitter. */
export function solutionMetadata(s: Solution, lang: Lang): Metadata {
  const seo = seoOf(s, lang);
  const url = `${SITE_URL}/solutions/${s.slug}`;
  const images = [s.seo?.ogImage || `${SITE_URL}/api/og`];
  return {
    title: seo.customTitle ? { absolute: seo.title } : seo.title,
    description: seo.description,
    keywords: seo.keywords.length ? seo.keywords : undefined,
    alternates: {
      canonical: url,
      types: { "text/markdown": `${SITE_URL}/md/${lang}/solutions/${s.slug}` },
    },
    openGraph: { type: "website", title: seo.title, description: seo.description, url, siteName: "ePortal", locale: lang, images },
    twitter: { card: "summary_large_image", title: seo.title, description: seo.description, images },
  };
}

/** JSON-LD for a solution: the custom schema from the dashboard if it parses, otherwise a generated one. */
export function solutionSchema(s: Solution, lang: Lang, site: string = SITE_URL): unknown {
  const seo = seoOf(s, lang);
  if (seo.schema) {
    try {
      return JSON.parse(seo.schema);
    } catch {
      // fall through to the generated schema
    }
  }
  const name = tx(s.name, lang);
  const url = `${site}/solutions/${s.slug}`;
  const graph: unknown[] = [
    {
      "@type": "SoftwareApplication",
      name,
      description: seo.description,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      url,
      inLanguage: lang,
      publisher: { "@type": "Organization", name: "AXCEL", url: "https://axcelworld.com" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "ePortal", item: `${site}/` },
        { "@type": "ListItem", position: 2, name: "Solutions", item: `${site}/solutions` },
        { "@type": "ListItem", position: 3, name, item: url },
      ],
    },
  ];
  if (s.story?.faqs?.length) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: s.story.faqs.map((f) => ({
        "@type": "Question",
        name: tx(f.q, lang),
        acceptedAnswer: { "@type": "Answer", text: tx(f.a, lang) },
      })),
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}

/** Next.js metadata for a made-to-order service page. */
export function serviceMetadata(s: Service, lang: Lang): Metadata {
  const url = `${SITE_URL}${s.path}`;
  const title = tx(s.seoTitle, lang);
  const description = tx(s.seoDescription, lang);
  return {
    title,
    description,
    keywords: s.keywords,
    alternates: { canonical: url, types: { "text/markdown": `${SITE_URL}/md/${lang}${s.path}` } },
    openGraph: { type: "website", title, description, url, siteName: "ePortal", locale: lang, images: [`${SITE_URL}/api/og`] },
    twitter: { card: "summary_large_image", title, description, images: [`${SITE_URL}/api/og`] },
  };
}

/** JSON-LD for a service page: the service, its breadcrumb and its questions. */
export function serviceGraph(s: Service, lang: Lang) {
  const url = `${SITE_URL}${s.path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: tx(s.title, lang),
        serviceType: s.topic,
        description: tx(s.seoDescription, lang),
        url,
        inLanguage: lang,
        provider: { "@id": `${SITE_URL}/#organization` },
        areaServed: [{ "@type": "Country", name: "Pakistan" }, { "@type": "Place", name: "Worldwide" }],
        offers: { "@type": "Offer", url, description: "Free consultation, then a clear written quote.", availability: "https://schema.org/InStock" },
        potentialAction: { "@type": "ContactAction", name: tx(s.title, lang), target: `${url}#request` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "ePortal", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: tx(s.label, lang), item: url },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: s.faqs.map((f) => ({ "@type": "Question", name: tx(f.q, lang), acceptedAnswer: { "@type": "Answer", text: tx(f.a, lang) } })),
      },
    ],
  };
}

/** Is this string valid JSON that looks like schema.org structured data? Used by the dashboard. */
export function checkSchema(text: string): string | null {
  if (!text.trim()) return null;
  try {
    const v = JSON.parse(text);
    if (typeof v !== "object" || v === null) return "Schema must be a JSON object or array";
    const first = Array.isArray(v) ? v[0] : v;
    if (!first || typeof first !== "object") return "Schema must contain an object";
    if (!("@context" in first) && !("@graph" in first) && !("@type" in first)) return 'Schema needs "@context" and "@type"';
    return null;
  } catch (e) {
    return "Not valid JSON: " + (e instanceof Error ? e.message : "parse error");
  }
}

/** Title, description, canonical and share tags for a plain page, so it does not inherit the home page's. */
export function pageMetadata(lang: string, path: string, title: string, description: string) {
  const images = [`${SITE_URL}/api/og`];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website" as const, siteName: "ePortal", title: `${title} | ePortal`, description, url: path, locale: lang, images },
    twitter: { card: "summary_large_image" as const, title: `${title} | ePortal`, description, images },
  };
}
