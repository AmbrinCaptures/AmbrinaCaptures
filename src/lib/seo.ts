import type { Metadata } from "next";
import { site } from "@/content/site";
import type { MediaAsset } from "@/content/media";

/**
 * One place for each page's search and sharing details: the title and
 * description Google shows, the canonical address, and the preview that
 * appears when the link is shared (the image comes from opengraph-image.tsx).
 */
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  noindex = false,
}: {
  title: string;
  description: string;
  path: string;
  /** Use the title exactly, without " | AmbrinaCaptures" appended. */
  absoluteTitle?: boolean;
  noindex?: boolean;
}): Metadata {
  const shareTitle = absoluteTitle ? title : `${title} | ${site.name}`;
  // The shared preview image (src/app/opengraph-image.tsx). Pages that set their
  // own Open Graph details have to name it, or it is dropped.
  const images = [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${site.name}: Preserving how it felt.` }];
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_US",
      url: path,
      title: shareTitle,
      description,
      images,
    },
    twitter: { card: "summary_large_image", title: shareTitle, description, images },
    robots: noindex ? { index: false, follow: false } : undefined,
  };
}

const businessRef = { "@id": `${site.url}/#business` };

/** Structured data for a page: its type, where it sits in the site, and who it belongs to. */
export function pageSchema({
  type = "WebPage",
  name,
  description,
  path,
  crumbs = [],
  extra,
}: {
  type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
  name: string;
  description: string;
  path: string;
  /** Breadcrumb trail after Home, e.g. [{ name: "Work", path: "/work" }]. */
  crumbs?: { name: string; path: string }[];
  extra?: Record<string, unknown>;
}) {
  const url = `${site.url}${path === "/" ? "" : path}`;
  const trail = [{ name: "Home", path: "/" }, ...crumbs];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": type,
        "@id": `${url}#webpage`,
        url,
        name,
        description,
        inLanguage: "en-US",
        isPartOf: { "@id": `${site.url}/#website` },
        about: businessRef,
        ...extra,
      },
      ...(crumbs.length
        ? [
            {
              "@type": "BreadcrumbList",
              itemListElement: trail.map((c, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: c.name,
                item: `${site.url}${c.path === "/" ? "" : c.path}`,
              })),
            },
          ]
        : []),
    ],
  };
}

/** Structured data for a film on a page, or nothing for silent loops and photos. */
export function videoSchema(title: string, asset?: MediaAsset) {
  if (asset?.kind !== "video" || !asset.src || !asset.poster || !asset.uploaded || !asset.seconds) return [];
  return [
    {
      "@type": "VideoObject",
      name: title,
      description: asset.alt,
      thumbnailUrl: `${site.url}${asset.poster}`,
      contentUrl: `${site.url}${asset.src}`,
      uploadDate: `${asset.uploaded}T12:00:00-07:00`,
      duration: `PT${asset.seconds}S`,
      creator: businessRef,
    },
  ];
}
