import { useEffect } from "react";

interface SEOProps {
  title: string;
  description: string;
  canonical?: string;
  ogImage?: string;
  ogTitle?: string;
  ogDescription?: string;
  noIndex?: boolean;
}

const BASE_URL = "https://buildmoat.co.uk";
const DEFAULT_IMAGE = `${BASE_URL}/og-image.png`;

function setMeta(name: string, content: string, property = false) {
  const attr = property ? "property" : "name";
  let el = document.querySelector(`meta[${attr}="${name}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, name);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setLink(rel: string, href: string) {
  let el = document.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

export default function SEO({ title, description, canonical, ogImage, ogTitle, ogDescription, noIndex = false }: SEOProps) {
  useEffect(() => {
    const fullTitle = title.includes("BuildMoat") ? title : `${title} | BuildMoat`;
    document.title = fullTitle;

    setMeta("description", description);
    setMeta("robots", noIndex ? "noindex, nofollow" : "index, follow");

    const canonicalUrl = canonical ? `${BASE_URL}${canonical}` : BASE_URL;
    setLink("canonical", canonicalUrl);

    const image = ogImage || DEFAULT_IMAGE;
    const resolvedOgTitle = ogTitle
      ? (ogTitle.includes("BuildMoat") ? ogTitle : `${ogTitle}`)
      : fullTitle;
    const resolvedOgDescription = ogDescription || description;

    setMeta("og:title", resolvedOgTitle, true);
    setMeta("og:description", resolvedOgDescription, true);
    setMeta("og:url", canonicalUrl, true);
    setMeta("og:image", image, true);
    setMeta("og:image:width", "1200", true);
    setMeta("og:image:height", "627", true);
    setMeta("og:type", "website", true);
    setMeta("og:site_name", "BuildMoat", true);

    setMeta("twitter:card", "summary_large_image", true);
    setMeta("twitter:title", resolvedOgTitle, true);
    setMeta("twitter:description", resolvedOgDescription, true);
    setMeta("twitter:image", image, true);
  }, [title, description, canonical, ogImage, ogTitle, ogDescription, noIndex]);

  return null;
}
