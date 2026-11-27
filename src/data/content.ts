import type { PhotoName } from "@/components/photo";

export type Faq = { q: string; a: string };

// Answers are written to be quotable on their own (for Google and AI answers).
export const hotelFaqs: Faq[] = [
  {
    q: "How far is Alaukik Hotel from Sai Baba Temple?",
    a: "Alaukik Hotel is about 200 metres from Shri Sai Baba Samadhi Mandir in Shirdi, a 2–3 minute walk. Guests can easily attend Kakad Aarti at dawn and Shej Aarti at night without arranging transport.",
  },
  {
    q: "Where exactly is Alaukik Hotel located?",
    a: "Alaukik Hotel is on Bayjabai Kote Marg, New Pimpalwadi Road, Shirdi, Maharashtra 423109. It is 1.1 km from Shirdi bus stand, 3.3 km from Sainagar Shirdi railway station and 14.4 km from Shirdi International Airport.",
  },
  {
    q: "What types of rooms does Alaukik Hotel have?",
    a: "There are three room types: the Deluxe Double Room (2 guests, king bed, 300 sq. ft.), the Deluxe Triple Room (3 guests, king + single bed) and the Deluxe Family Room (4 guests, two king beds). Each room can take one extra bed at a charge.",
  },
  {
    q: "What are the check-in and check-out times?",
    a: "Check-in is at 2:00 PM and check-out is at 12:00 noon. Early check-in and late check-out are available on request, subject to availability and may be chargeable. Guaranteed early check-in requires booking from the previous night.",
  },
  {
    q: "Is the food at Alaukik Hotel pure vegetarian?",
    a: "Yes. Aroma, the in-house restaurant, is pure vegetarian and serves Punjabi, South Indian and Jain food, thalis and a breakfast buffet. Room service is available during restaurant hours.",
  },
  {
    q: "Is parking and driver accommodation free?",
    a: "Yes. Alaukik Hotel offers free secure car parking with CCTV and complimentary accommodation for drivers travelling with guests.",
  },
  {
    q: "Do you provide airport pick-up and local transport?",
    a: "Yes. Airport pick-up and drop from Shirdi International Airport can be arranged at an extra charge depending on the vehicle. The travel desk also arranges local transport, Shani Shingnapur, Nashik and Aurangabad (Ellora) darshan trips.",
  },
  {
    q: "How can I book a room at Alaukik Hotel?",
    a: `Book directly on this website for the best rate, call +91 98684 44444, or message us on WhatsApp at +91 98090 90994. Group, tour and corporate bookings get special arrangements.`,
  },
  {
    q: "What is the child and extra bed policy?",
    a: "Up to two children below 5 years stay free in their parents' room (room only). Children above 6 years are charged ₹1,500 + GST. An extra bed costs ₹1,500 + GST, with a maximum of one extra bed per room.",
  },
  {
    q: "What ID is required at check-in?",
    a: "All guests must show a valid photo ID with address: Aadhaar card, passport, driving licence or voter ID for Indian nationals (PAN card is not accepted), and a passport with a valid visa for foreign nationals. Local Shirdi address IDs are not accepted.",
  },
  {
    q: "What is the cancellation policy?",
    a: "Cancel at least 72 hours before arrival for no charge. Cancellations within 72 hours incur a full charge. Promotional and non-refundable rates cannot be cancelled or changed. Group bookings must be changed 30 days before arrival.",
  },
  {
    q: "Is Alaukik Hotel good for families and senior citizens?",
    a: "Yes. The hotel has spacious family rooms, a lift to all floors, 24×7 power backup, a doctor on call and a quiet, family-friendly atmosphere. The short, flat walk to the temple suits elderly pilgrims.",
  },
];

export const shirdiFaqs: Faq[] = [
  {
    q: "What are the Sai Baba Temple timings in Shirdi?",
    a: "Shri Sai Baba Samadhi Mandir opens at about 4:45 AM and closes after Shej Aarti, around 11:15 PM. General darshan runs from about 6:25 AM to 9:00 PM. Timings can change on festivals.",
  },
  {
    q: "What are the daily aarti timings at Shirdi?",
    a: "Shirdi has four daily aartis: Kakad Aarti at 5:15 AM, Madhyan Aarti at 12:00 noon, Dhoop Aarti at sunset (around 6–7 PM) and Shej Aarti at 10:00 PM.",
  },
  {
    q: "How do I book an online darshan or aarti pass in Shirdi?",
    a: "Darshan and aarti passes are booked on the official Shri Saibaba Sansthan Trust website, online.sai.org.in. Paid passes reduce queue time, and aarti passes sell out quickly, especially on Thursdays and festivals.",
  },
  {
    q: "What is the best time to visit Shirdi?",
    a: "October to March has the most pleasant weather but is also peak season with the highest hotel rates. March to May and June to September are quieter and better value, except around Ram Navami and Guru Purnima.",
  },
  {
    q: "When is Shirdi most crowded?",
    a: "Shirdi is busiest on Thursdays (Baba's day), weekends, public holidays and the three main festivals: Ram Navami, Guru Purnima and Vijayadashami (Baba's Punyatithi). Book rooms and darshan passes early for these dates.",
  },
  {
    q: "How do I reach Shirdi?",
    a: "By air, fly to Shirdi International Airport (SAG), 14 km from the temple. By train, Sainagar Shirdi (SNSI) station is 3 km away. By road, Shirdi is about 240 km from Mumbai, 185 km from Pune and 90 km from Nashik.",
  },
];

export type Attraction = {
  name: string;
  photo: PhotoName;
  distance: string;
  description: string;
};

export const attractions: Attraction[] = [
  {
    name: "Shri Sai Baba Samadhi Mandir",
    photo: "samadhi-mandir",
    distance: "200 m · 2–3 min walk",
    description:
      "The heart of Shirdi, where Sai Baba's samadhi rests. Attend the four daily aartis, from Kakad Aarti at dawn to Shej Aarti at night.",
  },
  {
    name: "Dwarkamai & Chavadi",
    photo: "dwarkamai-chavadi",
    distance: "Within temple complex",
    description:
      "Dwarkamai, the mosque where Baba lived for sixty years and kept the sacred dhuni burning, and the Chavadi where he slept on alternate nights.",
  },
  {
    name: "Sai Prasadalaya",
    photo: "prasadalaya",
    distance: "≈1 km",
    description:
      "The Sansthan's vast dining hall serves simple, sattvic prasad meals to thousands of devotees every day, an essential part of the Shirdi experience.",
  },
  {
    name: "Lendi Baug",
    photo: "lendi-baug",
    distance: "Near the temple",
    description:
      "A peaceful garden that Baba watered and tended himself. Quiet pathways and old trees make it ideal for reflection after darshan.",
  },
  {
    name: "Sai Heritage Village",
    photo: "sai-heritage-village",
    distance: "≈3 km",
    description:
      "Life-size scenes from Baba's life and teachings brought to life, loved by children and first-time visitors.",
  },
  {
    name: "Shani Shingnapur",
    photo: "shani-shingnapur",
    distance: "≈70 km · 1.5 hr drive",
    description:
      "The famous open-air shrine of Lord Shani, in the village where homes have no doors. Usually combined with a Shirdi visit as a half-day trip.",
  },
  {
    name: "Godavari River",
    photo: "godavari",
    distance: "≈15 km",
    description:
      "One of India's holiest rivers, flowing near Kopargaon. Peaceful ghats for prayer and quiet reflection.",
  },
  {
    name: "Manmad Hills",
    photo: "manmad-hill",
    distance: "≈60 km",
    description:
      "Rolling hills and dramatic rock pinnacles for travellers who want fresh air and wide views alongside their pilgrimage.",
  },
];

export const tourItinerary = [
  {
    day: "Day 1",
    title: "Arrival & First Darshan",
    text: "Pick-up from Shirdi airport and check in at Alaukik. In the evening, walk to the temple for darshan at the Samadhi Mandir, Maruti Mandir, Chavadi and Dwarkamai. Dinner at Aroma and overnight stay.",
  },
  {
    day: "Day 2",
    title: "Ellora, Grishneshwar & Shani Shingnapur",
    text: "After breakfast, drive to Grishneshwar Jyotirlinga and the UNESCO-listed Ellora Caves, then the Bibi Ka Maqbara (Mini Taj) in Aurangabad, Shani Shingnapur and Devgad Dattatreya temple. Return to Shirdi for dinner and overnight stay.",
  },
  {
    day: "Day 3",
    title: "Final Darshan & Departure",
    text: "Breakfast, one last darshan at the Samadhi Mandir, time for shopping at Ananta Gallery, then check-out and drop at Shirdi airport.",
  },
];

export const amenityGroups = [
  {
    title: "In Your Room",
    items: [
      "Air-conditioned rooms with king-size bedding",
      "Attached modern bathroom with toiletries",
      "24-hour hot & cold water",
      "Tea & coffee maker",
      "Complimentary drinking water",
      "In-room safe deposit locker",
      "LED TV with satellite channels",
      "Spacious wardrobe & luggage space",
    ],
  },
  {
    title: "Around the Hotel",
    items: [
      "24-hour front desk",
      "Lift to all floors",
      "Free high-speed Wi-Fi throughout",
      "24×7 power backup",
      "CCTV surveillance",
      "Doctor on call",
      "Designated smoking area on every floor",
      "Laundry service",
    ],
  },
  {
    title: "For Your Journey",
    items: [
      "Free secure car parking",
      "Free driver accommodation",
      "Airport pick-up & drop (chargeable)",
      "Local transport for temple visits",
      "Shani Shingnapur, Nashik & Aurangabad darshan trips",
      "Group, tour & corporate arrangements",
      "Early check-in on request",
      "Ananta Gallery: Sai Baba gift shop",
    ],
  },
];

export const reviews = [
  { text: "One of the best pure veg restaurants in Shirdi with excellent food quality and hygienic dining.", source: "Guest review" },
  { text: "Amazing restaurant near Sai Baba Temple. Delicious Punjabi food and very polite staff.", source: "Guest review" },
  { text: "Perfect family restaurant in Shirdi. Clean atmosphere, fast service, and tasty vegetarian food.", source: "Guest review" },
  { text: "Aroma Restaurant made our stay at Alaukik Hotel more comfortable. Highly recommended for Sai devotees visiting Shirdi.", source: "Guest review" },
  { text: "Best restaurant for breakfast, lunch, and dinner in Shirdi. Great taste and excellent hospitality.", source: "Guest review" },
];

export const distances = [
  { place: "Shri Sai Baba Samadhi Mandir", distance: "0.2 km", time: "2–3 min walk" },
  { place: "Shirdi Bus Stand", distance: "1.1 km", time: "3–5 min drive" },
  { place: "Sainagar Shirdi Railway Station (SNSI)", distance: "3.3 km", time: "8–10 min drive" },
  { place: "Shirdi International Airport (SAG)", distance: "14.4 km", time: "20–25 min drive" },
];
