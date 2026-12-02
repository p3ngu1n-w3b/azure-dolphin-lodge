import { faqs } from "../data/faq";
import { LODGE_ADDRESS } from "../data/locations";
import { lodgeImageProps } from "../lib/images";

/** Production origin used for canonical URLs, Open Graph, and sitemap. */
export const SITE_URL = "https://azurdolphin.com";

export const SITE_NAME = "Azur Dolphin Lodge";

export const SITE_TAGLINE =
  "Tranquil valley living, just minutes from the beach";

export const DEFAULT_DESCRIPTION =
  "Private self-catering accommodation in Klein Brak River on the Garden Route. Valley quiet, 3.5 km from the beach, 18 km from Mossel Bay and 28 km from George Airport.";

export const SITE_EMAIL = "azurdolphin@gmail.com";
export const SITE_PHONE = "+27827802022";
export const SITE_PHONE_DISPLAY = "+27 82 780 2022";
export const SITE_WHATSAPP_URL = "https://wa.me/27827802022";

const BOOKING_URL = "https://book.nightsbridge.com/40630";

export type PageSeo = {
  path: string;
  title: string;
  description: string;
  breadcrumb?: string;
  /** Root-relative image path, versioned at render time. */
  image: string;
  imageAlt: string;
  heroPreload?: boolean;
  noindex?: boolean;
};

export const pageSeo: Record<string, PageSeo> = {
  "/": {
    path: "/",
    title: "Self-Catering Klein Brak River | Azur Dolphin Lodge",
    description: DEFAULT_DESCRIPTION,
    image: "/images/lodge-exterior.jpg",
    imageAlt:
      "Azur Dolphin Lodge exterior in Klein Brak River on the Garden Route",
    heroPreload: true,
  },
  "/lodge": {
    path: "/lodge",
    title: "The Lodge | Self-Catering in Klein Brak River",
    description:
      "Private Klein Brak River lodge with a double bedroom, full bathroom, equipped kitchen, sleeper couch, garden seating, and dedicated parking on the Garden Route.",
    breadcrumb: "The lodge",
    image: "/images/bedroom-queen.jpg",
    imageAlt: "Double bedroom at Azur Dolphin Lodge in Klein Brak River",
    heroPreload: true,
  },
  "/contact": {
    path: "/contact",
    title: "Book a Klein Brak Stay | Azur Dolphin Lodge",
    description:
      "Book Azur Dolphin Lodge on NightsBridge, or enquire by WhatsApp and email. Check-in from 2:00 pm at 25 Hildagard Ave, Klein Brak River.",
    breadcrumb: "Contact",
    image: "/images/lodge-exterior.jpg",
    imageAlt: "Azur Dolphin Lodge in Klein Brak River",
    heroPreload: false,
  },
};

export function absoluteUrl(path = "/"): string {
  if (path.startsWith("http")) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return normalized === "/" ? `${SITE_URL}/` : `${SITE_URL}${normalized}`;
}

export function getOgImage(src: string) {
  const props = lodgeImageProps(src);
  return {
    url: `${SITE_URL}${props.src}`,
    width: props.width,
    height: props.height,
  };
}

export function getPageSeo(pathname: string): PageSeo {
  const key =
    pathname.endsWith("/") && pathname !== "/"
      ? pathname.slice(0, -1)
      : pathname;
  return (
    pageSeo[key] ?? {
      path: key,
      title: SITE_NAME,
      description: DEFAULT_DESCRIPTION,
      image: "/images/lodge-exterior.jpg",
      imageAlt: `${SITE_NAME} in Klein Brak River`,
    }
  );
}

function imageObject(src: string, caption: string) {
  const image = getOgImage(src);
  return {
    "@type": "ImageObject",
    url: image.url,
    ...(image.width && image.height
      ? { width: image.width, height: image.height }
      : {}),
    caption,
  };
}

/** LodgingBusiness JSON-LD for local SEO. */
export function getLodgingBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    "@id": `${SITE_URL}/#lodge`,
    name: SITE_NAME,
    alternateName: "AZUR Dolphin Lodge",
    slogan: SITE_TAGLINE,
    description: DEFAULT_DESCRIPTION,
    url: `${SITE_URL}/`,
    image: [
      imageObject(
        "/images/lodge-exterior.jpg",
        "Azur Dolphin Lodge exterior in Klein Brak River",
      ),
      imageObject(
        "/images/bedroom-queen.jpg",
        "Double bedroom at Azur Dolphin Lodge",
      ),
      imageObject(
        "/images/kitchen-dining.jpg",
        "Self-catering kitchen and dining area",
      ),
      imageObject(
        "/images/valley-view.jpg",
        "Valley view from Azur Dolphin Lodge",
      ),
    ],
    telephone: SITE_PHONE,
    email: SITE_EMAIL,
    address: {
      "@type": "PostalAddress",
      streetAddress: "25 Hildagard Ave",
      addressLocality: "Klein Brak River",
      addressRegion: "Western Cape",
      postalCode: "6503",
      addressCountry: "ZA",
    },
    hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(LODGE_ADDRESS)}`,
    geo: {
      "@type": "GeoCoordinates",
      latitude: -34.076145,
      longitude: 22.16149,
    },
    checkinTime: "14:00",
    checkoutTime: "10:00",
    smokingAllowed: false,
    numberOfRooms: 1,
    currenciesAccepted: "ZAR",
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "Private entrance", value: true },
      { "@type": "LocationFeatureSpecification", name: "Self catering kitchen", value: true },
      { "@type": "LocationFeatureSpecification", name: "Dedicated off-road parking", value: true },
      { "@type": "LocationFeatureSpecification", name: "Digital safe", value: true },
      { "@type": "LocationFeatureSpecification", name: "Garden seating", value: true },
      { "@type": "LocationFeatureSpecification", name: "Sleeper couch", value: true },
    ],
    potentialAction: {
      "@type": "ReserveAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: BOOKING_URL,
        actionPlatform: [
          "http://schema.org/DesktopWebPlatform",
          "http://schema.org/MobileWebPlatform",
        ],
      },
    },
    areaServed: [
      "Klein Brak River",
      "Garden Route",
      "Mossel Bay",
      "Hartenbos",
      "George",
    ],
    sameAs: [BOOKING_URL],
  };
}

export function getWebsiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    description: DEFAULT_DESCRIPTION,
    publisher: { "@id": `${SITE_URL}/#lodge` },
    inLanguage: "en-ZA",
  };
}

export function getFaqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function getBreadcrumbJsonLd(page: PageSeo) {
  const items = [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: absoluteUrl("/"),
    },
  ];

  if (page.path !== "/") {
    items.push({
      "@type": "ListItem",
      position: 2,
      name: page.breadcrumb || page.title,
      item: absoluteUrl(page.path),
    });
  }

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items,
  };
}
