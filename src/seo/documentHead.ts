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
import { lodgeImageProps } from "../lib/images";

function text(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function attr(value: string) {
  return text(value).replace(/"/g, "&quot;");
}

function jsonLdScript(id: string, data: object) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return `<script type="application/ld+json" id="${id}">${json}</script>`;
}

function meta(attribute: "name" | "property", key: string, content: string) {
  return `<meta ${attribute}="${key}" content="${attr(content)}" />`;
}

/** Static head tags for a route, used by the build prerender. */
export function renderSeoBlock(pathname: string) {
  const page = getPageSeo(pathname);
  const url = absoluteUrl(page.path);
  const image = getOgImage(page.image);
  const logo = lodgeImageProps("/images/logo.jpg");
  const robots = page.noindex
    ? "noindex, nofollow"
    : "index, follow, max-image-preview:large, max-snippet:-1";

  const tags = [
    `<title>${text(page.title)}</title>`,
    meta("name", "description", page.description),
    meta("name", "robots", robots),
    meta("name", "googlebot", robots),
    meta("name", "author", SITE_NAME),
    meta("name", "geo.region", "ZA-WC"),
    meta("name", "geo.placename", "Klein Brak River"),
    meta("name", "geo.position", "-34.076145;22.16149"),
    meta("name", "ICBM", "-34.076145, 22.16149"),
    `<link rel="canonical" href="${attr(url)}" />`,
    `<link rel="alternate" hreflang="en-za" href="${attr(url)}" />`,
    `<link rel="alternate" hreflang="x-default" href="${attr(url)}" />`,
    `<link rel="icon" type="image/jpeg" href="${attr(logo.src)}" />`,
    `<link rel="apple-touch-icon" href="${attr(logo.src)}" />`,
    meta("property", "og:type", "website"),
    meta("property", "og:site_name", SITE_NAME),
    meta("property", "og:locale", "en_ZA"),
    meta("property", "og:title", page.title),
    meta("property", "og:description", page.description),
    meta("property", "og:url", url),
    meta("property", "og:image", image.url),
    meta("property", "og:image:alt", page.imageAlt),
    meta("property", "og:image:type", "image/jpeg"),
    meta("name", "twitter:card", "summary_large_image"),
    meta("name", "twitter:title", page.title),
    meta("name", "twitter:description", page.description),
    meta("name", "twitter:image", image.url),
    meta("name", "twitter:image:alt", page.imageAlt),
  ];

  if (image.width && image.height) {
    tags.push(
      meta("property", "og:image:width", String(image.width)),
      meta("property", "og:image:height", String(image.height)),
    );
  }

  if (page.heroPreload) {
    const hero = lodgeImageProps(page.image);
    tags.push(
      `<link rel="preload" as="image" href="${attr(hero.src)}" fetchpriority="high" />`,
    );
  }

  tags.push(
    jsonLdScript("ld-website", getWebsiteJsonLd()),
    jsonLdScript("ld-lodging", getLodgingBusinessJsonLd()),
  );

  if (page.path !== "/") {
    tags.push(jsonLdScript("ld-breadcrumb", getBreadcrumbJsonLd(page)));
  }

  if (page.path === "/") {
    tags.push(jsonLdScript("ld-faq", getFaqJsonLd()));
  }

  return tags.join("\n    ");
}
