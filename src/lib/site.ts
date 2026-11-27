// Single source of truth for hotel details. Change things here and every
// page, the footer, and the structured data update together.

export const site = {
  name: "Alaukik Hotel",
  legalName: "Alaukik Hotel Shirdi",
  url: "https://alaukikhotel.com",
  tagline: "A serene stay, 200 steps from Sai Baba's Samadhi",
  description:
    "Alaukik Hotel is a premium pure-vegetarian hotel in Shirdi, 200 metres (a 2–3 minute walk) from Shri Sai Baba Samadhi Mandir. Deluxe family rooms, Aroma pure-veg restaurant, free parking and free driver stay.",

  address: {
    street: "Bayjabai Kote Marg, Survey No. 5/24, New Pimpalwadi Road",
    locality: "Shirdi",
    region: "Maharashtra",
    regionCode: "MH",
    postalCode: "423109",
    country: "IN",
  },
  // TODO: confirm exact coordinates from Google Business Profile
  geo: null as null | { lat: number; lng: number },
  mapsUrl: "https://share.google/LUEYxbNrXgWpWqLES",
  mapsEmbedQuery: "Alaukik Hotel, New Pimpalwadi Road, Shirdi 423109",

  phone: { display: "+91 98684 44444", tel: "+919868444444" },
  phoneAlt: { display: "+91 98090 90994", tel: "+919809090994" },
  whatsapp: "919809090994",
  email: "info@alaukikhotel.com",
  emailReservations: "reservation@alaukikhotel.com",

  bookingUrl:
    "https://www.swiftbook.io/inst/#home?propertyId=643MjMLwOkQ4SOdi1vYlt7wMcRTwCeW2IySvyY5MTk=&JDRN=Y",

  checkIn: "14:00",
  checkOut: "12:00",

  ratings: {
    google: 4.5,
    tripadvisor: 4.9,
    agoda: 9.2,
    bookingCom: 8.7,
  },
  guestsServed: "20,000+",
  yearsOpen: "4+",

  social: {
    instagram: "https://www.instagram.com/alaukikhotel/",
    facebook: "https://www.facebook.com/104280802433572",
    pinterest: "https://www.pinterest.com/alaukikhotel/alaukik-hotel/",
    tripadvisor:
      "https://www.tripadvisor.in/Hotel_Review-g679021-d24981677-Reviews-ALAUKIK_HOTEL_SHIRDI-Shirdi_Ahmednagar_District_Maharashtra.html",
  },
} as const;

export const fullAddress = `${site.address.street}, ${site.address.locality}, ${site.address.region} ${site.address.postalCode}`;

export function whatsappLink(message = "Om Sai Ram 🙏 I'd like to enquire about a stay at Alaukik Hotel, Shirdi.") {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const nav = [
  { href: "/rooms/", label: "Rooms" },
  { href: "/dining/", label: "Dining" },
  { href: "/temple-timings/", label: "Aarti Timings" },
  { href: "/packages/", label: "Darshan Tours" },
  { href: "/see-and-do/", label: "Explore Shirdi" },
  { href: "/about-us/", label: "Our Story" },
] as const;
