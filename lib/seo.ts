import type { Metadata } from "next";
import { absoluteUrl, siteConfig } from "./site";

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
  tags?: string[];
};

/**
 * Builds consistent per-page metadata: title, description, canonical URL,
 * Open Graph and Twitter cards. Pages only pass what is unique to them.
 */
export function pageMetadata({
  title,
  description,
  path,
  image,
  type = "website",
  publishedTime,
  tags,
}: PageMetaInput): Metadata {
  // A page-level openGraph object replaces the root one, so fall back to the
  // generated app/opengraph-image explicitly.
  image ??= "/opengraph-image";
  const images = [{ url: image, alt: title }];

  return {
    title,
    description,
    keywords: tags,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      type,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      images,
      ...(type === "article" && { publishedTime, tags }),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export const personJsonLd = {
  "@type": "Person",
  "@id": absoluteUrl("/#person"),
  name: siteConfig.name,
  jobTitle: siteConfig.jobTitle,
  url: siteConfig.url,
  image: absoluteUrl("/profile.jpg"),
  address: { "@type": "PostalAddress", addressCountry: "BD" },
  knowsAbout: ["WordPress", "Elementor", "React", "Next.js", "Tailwind CSS", "Web Design"],
  ...(siteConfig.social.length > 0 && {
    sameAs: siteConfig.social.map((s) => s.href),
  }),
};

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
