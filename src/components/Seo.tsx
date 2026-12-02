import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import {
  SITE_NAME,
  absoluteUrl,
  getBreadcrumbJsonLd,
  getFaqJsonLd,
  getLodgingBusinessJsonLd,
  getOgImage,
  getPageSeo,
  getWebsiteJsonLd,
} from "../config/site";

function upsertMeta(
  attribute: "name" | "property",
  key: string,
  content: string,
) {
  const selector = `meta[${attribute}="${key}"]`;
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attribute, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertLink(rel: string, href: string, extra?: Record<string, string>) {
  const selector = extra?.hreflang
    ? `link[rel="${rel}"][hreflang="${extra.hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.head.querySelector<HTMLLinkElement>(selector);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
  if (extra) {
    for (const [key, value] of Object.entries(extra)) {
      el.setAttribute(key, value);
    }
  }
}

function upsertJsonLd(id: string, data: Record<string, unknown>) {
  let el = document.getElementById(id) as HTMLScriptElement | null;
  if (!el) {
    el = document.createElement("script");
    el.type = "application/ld+json";
    el.id = id;
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(data);
}

function removeJsonLd(id: string) {
  document.getElementById(id)?.remove();
}

/**
 * Keeps document title, description, canonical, and social meta in sync
 * with the active route after a client-side navigation.
 */
export function Seo() {
  const { pathname } = useLocation();

  useEffect(() => {
    const page = getPageSeo(pathname);
    const url = absoluteUrl(page.path);
    const image = getOgImage(page.image);
    const robots = page.noindex
      ? "noindex, nofollow"
      : "index, follow, max-image-preview:large, max-snippet:-1";

    document.title = page.title;

    upsertMeta("name", "description", page.description);
    upsertMeta("name", "robots", robots);
    upsertMeta("name", "googlebot", robots);
    upsertMeta("name", "author", SITE_NAME);
    upsertMeta("name", "geo.region", "ZA-WC");
    upsertMeta("name", "geo.placename", "Klein Brak River");
    upsertMeta("name", "geo.position", "-34.076145;22.16149");
    upsertMeta("name", "ICBM", "-34.076145, 22.16149");

    upsertMeta("property", "og:type", "website");
    upsertMeta("property", "og:site_name", SITE_NAME);
    upsertMeta("property", "og:locale", "en_ZA");
    upsertMeta("property", "og:title", page.title);
    upsertMeta("property", "og:description", page.description);
    upsertMeta("property", "og:url", url);
    upsertMeta("property", "og:image", image.url);
    upsertMeta("property", "og:image:alt", page.imageAlt);
    upsertMeta("property", "og:image:type", "image/jpeg");
    if (image.width && image.height) {
      upsertMeta("property", "og:image:width", String(image.width));
      upsertMeta("property", "og:image:height", String(image.height));
    }

    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", page.title);
    upsertMeta("name", "twitter:description", page.description);
    upsertMeta("name", "twitter:image", image.url);
    upsertMeta("name", "twitter:image:alt", page.imageAlt);

    upsertLink("canonical", url);
    upsertLink("alternate", url, { hreflang: "en-za" });
    upsertLink("alternate", url, { hreflang: "x-default" });

    upsertJsonLd("ld-website", getWebsiteJsonLd());
    upsertJsonLd("ld-lodging", getLodgingBusinessJsonLd());

    if (page.path === "/") {
      removeJsonLd("ld-breadcrumb");
      upsertJsonLd("ld-faq", getFaqJsonLd());
    } else {
      upsertJsonLd("ld-breadcrumb", getBreadcrumbJsonLd(page));
      removeJsonLd("ld-faq");
    }
  }, [pathname]);

  return null;
}
