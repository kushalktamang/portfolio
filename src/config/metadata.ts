import type { Metadata } from "next";

import PORTFOLIO from "./portfolio";

type MetadataOptions = {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  publishedTime?: string;
  tags?: string[];
};

function buildMetadata({
  title,
  description,
  path,
  type = "website",
  publishedTime,
  tags,
}: MetadataOptions): Metadata {
  const isHome = path === "/";
  const fullTitle = isHome
    ? `${PORTFOLIO.name} | ${PORTFOLIO.role}`
    : `${title} | ${PORTFOLIO.name}`;

  const openGraph: NonNullable<Metadata["openGraph"]> =
    type === "article"
      ? {
          type: "article",
          title: fullTitle,
          description,
          url: path,
          siteName: PORTFOLIO.name,
          locale: "en_US",
          publishedTime,
          authors: [PORTFOLIO.url],
          tags,
        }
      : {
          type: "website",
          title: fullTitle,
          description,
          url: path,
          siteName: PORTFOLIO.name,
          locale: "en_US",
        };

  return {
    title: isHome ? { absolute: fullTitle } : title,
    description,
    alternates: { canonical: path },
    openGraph,
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      site: PORTFOLIO.xHandle,
      creator: PORTFOLIO.xHandle,
    },
  };
}

export default buildMetadata;
