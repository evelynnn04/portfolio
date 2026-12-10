import { useEffect } from "react";

/**
 * Keeps the document title, description, canonical link and link-preview tags in step
 * with the page being shown. The home page values come from index.html, so they are
 * written in one place; project pages also get their own static copy at build time
 * (scripts/prerender-routes.mjs) for crawlers that don't run JavaScript.
 */

const read = (selector: string, attr = "content") =>
  document.head.querySelector(selector)?.getAttribute(attr) ?? "";

// Captured once from index.html before any page changes them.
const DEFAULTS = {
  title: document.title,
  description: read('meta[name="description"]'),
  canonical: read('link[rel="canonical"]', "href"),
  image: read('meta[property="og:image"]'),
};

function setAttr(selector: string, attr: string, value: string) {
  document.head.querySelector(selector)?.setAttribute(attr, value);
}

interface PageMeta {
  title?: string;
  description?: string;
  /** Path below the site root, e.g. "project/bara-wildfire-dashboard/". */
  path?: string;
  /** Absolute image URL for link previews. */
  image?: string;
}

export function usePageMeta({ title, description, path, image }: PageMeta = {}) {
  useEffect(() => {
    const t = title ?? DEFAULTS.title;
    const d = description ?? DEFAULTS.description;
    const url = path ? new URL(path, DEFAULTS.canonical).href : DEFAULTS.canonical;
    const img = image ?? DEFAULTS.image;

    document.title = t;
    setAttr('meta[name="description"]', "content", d);
    setAttr('link[rel="canonical"]', "href", url);
    setAttr('meta[property="og:title"]', "content", t);
    setAttr('meta[property="og:description"]', "content", d);
    setAttr('meta[property="og:url"]', "content", url);
    setAttr('meta[property="og:image"]', "content", img);
    setAttr('meta[name="twitter:title"]', "content", t);
    setAttr('meta[name="twitter:description"]', "content", d);
    setAttr('meta[name="twitter:image"]', "content", img);
  }, [title, description, path, image]);
}

/** Shortens text to a search-result-sized description, cutting at a word boundary. */
export function summarize(text: string, max = 155) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:.]$/, "") + "…";
}

/** Absolute URL for a file in public/, for link-preview tags. */
export function absoluteAsset(path: string) {
  return new URL(path.replace(/^\//, ""), DEFAULTS.canonical).href;
}
