import type { Metadata } from "next";
import { absoluteUrl, SITE_NAME, SITE_URL } from "./site-config.ts";
import { fitMetadataTitle } from "./metadata-title.ts";

type ArticleMeta = {
  publishedTime: string;
  modifiedTime?: string;
  authors?: string[];
  section?: string;
  tags?: string[];
};

type MetadataInput = {
  title: string;
  description: string;
  path: string;
  canonicalPath?: string;
  keywords?: string[];
  /** Explicit artwork takes precedence over the page preview. */
  imagePath?: string;
  imageAlt?: string;
  /** When set, OG type switches to "article" and emits article:* meta tags */
  article?: ArticleMeta;
};

export function buildMetadata({
  title,
  description,
  path,
  canonicalPath,
  keywords = [],
  imagePath,
  imageAlt,
  article,
}: MetadataInput): Metadata {
  const canonical = absoluteUrl(canonicalPath ?? path);
  const metadataTitle = fitMetadataTitle(title);
  // Search/filter parameters never become part of a public image URL.
  const page = path.split("?")[0].replace(/\/$/, "");
  const image = imagePath ?? (page.startsWith("/dictionary/word/")
    ? `${page}/social.png`
    : `${page}/opengraph-image`);
  const images = [{
    url: absoluteUrl(image),
    width: 1200,
    height: 630,
    alt: imageAlt ?? title.replace(/\s*\|.*$/, ""),
  }];

  return {
    metadataBase: new URL(SITE_URL),
    title: metadataTitle,
    description,
    applicationName: SITE_NAME,
    category: "education",
    referrer: "origin-when-cross-origin",
    keywords,
    alternates: {
      canonical,
      languages: {
        "ru-RU": canonical,
        "x-default": canonical,
      },
    },
    openGraph: article
      ? {
          type: "article",
          locale: "ru_RU",
          url: canonical,
          siteName: SITE_NAME,
          title: metadataTitle,
          description,
          publishedTime: article.publishedTime,
          modifiedTime: article.modifiedTime ?? article.publishedTime,
          authors: article.authors,
          section: article.section,
          tags: article.tags,
          images,
        }
      : {
          type: "website",
          locale: "ru_RU",
          url: canonical,
          siteName: SITE_NAME,
          title: metadataTitle,
          description,
          images,
        },
    twitter: {
      card: "summary_large_image",
      title: metadataTitle,
      description,
      images,
    },
    other: {
      "format-detection": "telephone=no",
    },
    verification: {
      google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION,
      yandex: process.env.NEXT_PUBLIC_YANDEX_VERIFICATION,
      other: {
        ...(process.env.NEXT_PUBLIC_BING_VERIFICATION
          ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_VERIFICATION }
          : {}),
        ...(process.env.NEXT_PUBLIC_MAILRU_VERIFICATION
          ? { "mailru-verification": process.env.NEXT_PUBLIC_MAILRU_VERIFICATION }
          : {}),
      },
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}
