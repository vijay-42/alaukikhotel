import { site } from "./site";
import { rooms } from "@/data/rooms";
import type { Faq } from "@/data/content";

const abs = (path: string) => `${site.url}${path}`;
const img = (name: string, w = 1280) => abs(`/images/${name}-${w}.webp`);

export const ids = {
  hotel: `${site.url}/#hotel`,
  org: `${site.url}/#organization`,
  website: `${site.url}/#website`,
  restaurant: `${site.url}/dining/#aroma`,
  store: `${site.url}/ananta-gallery/#store`,
};

const postalAddress = {
  "@type": "PostalAddress",
  streetAddress: site.address.street,
  addressLocality: site.address.locality,
  addressRegion: site.address.region,
  postalCode: site.address.postalCode,
  addressCountry: site.address.country,
};

const geo = site.geo ? { geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng } } : {};

const amenity = (name: string) => ({ "@type": "LocationFeatureSpecification", name, value: true });

export function hotelSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": ids.website,
        url: site.url,
        name: site.name,
        alternateName: [site.legalName, "Alaukik Hotel Shirdi", "अलौकिक हॉटेल शिर्डी"],
        inLanguage: "en-IN",
        publisher: { "@id": ids.org },
      },
      {
        "@type": "Organization",
        "@id": ids.org,
        name: site.legalName,
        url: site.url,
        logo: abs("/logo.png"),
        email: site.email,
        telephone: site.phone.tel,
        sameAs: Object.values(site.social),
      },
      {
        "@type": "Hotel",
        "@id": ids.hotel,
        name: site.name,
        alternateName: site.legalName,
        description: site.description,
        url: site.url,
        image: [img("hotel-exterior"), img("lobby"), img("double-1"), img("aroma-buffet")],
        logo: abs("/logo.png"),
        telephone: site.phone.tel,
        email: site.email,
        address: postalAddress,
        ...geo,
        hasMap: site.mapsUrl,
        checkinTime: site.checkIn,
        checkoutTime: site.checkOut,
        petsAllowed: false,
        smokingAllowed: false,
        currenciesAccepted: "INR",
        availableLanguage: ["English", "Hindi", "Marathi"],
        priceRange: "₹₹",
        brand: { "@id": ids.org },
        sameAs: Object.values(site.social),
        amenityFeature: [
          "Free Wi-Fi",
          "Free parking",
          "Free driver accommodation",
          "Air conditioning",
          "Elevator",
          "24-hour front desk",
          "24-hour power backup",
          "Room service",
          "Pure vegetarian restaurant",
          "Airport shuttle (chargeable)",
          "Tour desk",
          "Laundry service",
          "Doctor on call",
          "Family rooms",
        ].map(amenity),
        containsPlace: [
          ...rooms.map((r) => ({
            "@type": "HotelRoom",
            "@id": abs(`/rooms/${r.slug}/#room`),
            name: r.name,
            url: abs(`/rooms/${r.slug}/`),
            description: r.description,
            image: img(r.photos[0].name),
            bed: { "@type": "BedDetails", typeOfBed: r.bedType, numberOfBeds: r.beds.startsWith("2") ? 2 : r.beds.includes("+") ? 2 : 1 },
            occupancy: { "@type": "QuantitativeValue", value: r.guests, maxValue: r.maxGuests },
            ...(r.size ? { floorSize: { "@type": "QuantitativeValue", value: 300, unitCode: "FTK" } } : {}),
            amenityFeature: r.highlights.slice(0, 8).map(amenity),
          })),
          { "@id": ids.restaurant },
          { "@id": ids.store },
        ],
      },
      {
        "@type": "Restaurant",
        "@id": ids.restaurant,
        name: "Aroma Pure Veg Restaurant",
        url: abs("/dining/"),
        image: [img("aroma-buffet"), img("aroma-dining")],
        servesCuisine: ["Pure Vegetarian", "North Indian", "Punjabi", "South Indian", "Jain"],
        hasMenu: abs("/aroma-menu.pdf"),
        acceptsReservations: true,
        telephone: site.phone.tel,
        address: postalAddress,
        containedInPlace: { "@id": ids.hotel },
      },
      {
        "@type": "Store",
        "@id": ids.store,
        name: "Ananta Gallery – Sai Baba Gift Shop",
        url: abs("/ananta-gallery/"),
        image: img("ananta-gallery"),
        description: "Sai Baba idols, photo frames, pooja items, religious books and Shirdi souvenirs inside Alaukik Hotel.",
        address: postalAddress,
        telephone: site.phone.tel,
        containedInPlace: { "@id": ids.hotel },
      },
    ],
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: abs(item.path),
    })),
  };
}

export function faqSchema(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function articleSchema(a: { title: string; description: string; path: string; image: string; updated: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.description,
    image: img(a.image),
    datePublished: a.updated,
    dateModified: a.updated,
    mainEntityOfPage: abs(a.path),
    author: { "@id": ids.org },
    publisher: { "@id": ids.org },
    about: { "@type": "Place", name: "Shirdi, Maharashtra" },
  };
}
