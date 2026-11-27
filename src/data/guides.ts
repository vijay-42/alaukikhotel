import type { PhotoName } from "@/components/photo";

// Long-form Shirdi travel guides. Each opens with a short, direct answer
// so search engines and AI assistants can quote it accurately.
export type Guide = {
  slug: string;
  title: string;
  description: string;
  photo: PhotoName;
  updated: string;
  answer: string;
  sections: { h: string; p?: string[]; list?: string[] }[];
};

export const guides: Guide[] = [
  {
    slug: "how-to-reach-shirdi",
    title: "How to Reach Shirdi by Air, Train and Road",
    description:
      "How to reach Shirdi and Sai Baba Temple: Shirdi International Airport (SAG), Sainagar Shirdi railway station (SNSI), and road routes from Mumbai, Pune, Nashik and Hyderabad.",
    photo: "hotel-exterior",
    updated: "2026-10-31",
    answer:
      "Shirdi is easiest to reach by flying into Shirdi International Airport (SAG), 14 km from the temple, or by train to Sainagar Shirdi (SNSI), 3 km away. By road it is about 240 km from Mumbai, 185 km from Pune and 90 km from Nashik.",
    sections: [
      {
        h: "By air",
        p: [
          "Shirdi International Airport (SAG) at Kakadi is about 14 km from Alaukik Hotel, a 20–25 minute drive. It has direct flights from several major Indian cities; schedules change by season, so check with airlines.",
          "Larger airports with more connections are Aurangabad (Chhatrapati Sambhajinagar, about 2.5 hours by road), Nashik and Pune. Alaukik Hotel can arrange airport pick-up and drop at an extra charge.",
        ],
      },
      {
        h: "By train",
        p: [
          "Sainagar Shirdi (SNSI) railway station is about 3.3 km from Alaukik Hotel, an 8–10 minute drive. It has direct trains from Mumbai, Delhi, Chennai, Hyderabad, Bengaluru and other cities.",
          "Kopargaon (about 15 km) and Manmad Junction (about 60 km) are useful alternatives with more trains.",
        ],
      },
      {
        h: "By road",
        list: [
          "Mumbai to Shirdi: about 240 km, 5–6 hours via the Samruddhi Expressway or Nashik.",
          "Pune to Shirdi: about 185 km, 4–5 hours via Ahmednagar.",
          "Nashik to Shirdi: about 90 km, 2 hours.",
          "Aurangabad to Shirdi: about 120 km, 2.5 hours.",
          "MSRTC and private buses run daily; Shirdi bus stand is 1.1 km from the hotel.",
        ],
      },
      {
        h: "Driving? Parking and driver stay are free",
        p: [
          "Alaukik Hotel offers free secure parking and complimentary accommodation for your driver, so road trips from Mumbai, Pune or Hyderabad are easy.",
        ],
      },
    ],
  },
  {
    slug: "best-time-to-visit-shirdi",
    title: "Best Time to Visit Shirdi: Weather, Crowds and Hotel Rates",
    description:
      "The best time to visit Shirdi for weather, smaller crowds and lower hotel rates, plus the busiest days and festivals to plan around.",
    photo: "temple-shikhar-sky",
    updated: "2026-10-31",
    answer:
      "October to March is the best time to visit Shirdi for pleasant weather, but it is also peak season. For smaller crowds and lower hotel rates, visit between March and September on a weekday, avoiding Thursdays, Ram Navami and Guru Purnima.",
    sections: [
      {
        h: "Season by season",
        list: [
          "October–February (peak): cool, pleasant days. Highest demand around Vijayadashami, Diwali, Christmas and New Year. Book well ahead.",
          "March–May (best value): hot, with afternoons around 40°C. Lower hotel rates and better availability, except around Ram Navami.",
          "June–September (monsoon): moderate temperatures and green surroundings. Quieter, apart from the Guru Purnima week in July.",
        ],
      },
      {
        h: "Busiest days in Shirdi",
        p: [
          "Thursday is Baba's day and draws the largest weekly crowds, followed by weekends and public holidays. The three main festivals (Ram Navami, Guru Purnima and Vijayadashami, which is Baba's Punyatithi) bring lakhs of devotees.",
        ],
      },
      {
        h: "Tips for a peaceful darshan",
        list: [
          "Attend Kakad Aarti at 5:15 AM. Early morning queues are shortest.",
          "Book darshan or aarti passes in advance on the official Sansthan website.",
          "Stay within walking distance of the temple to avoid traffic and parking on busy days.",
          "Carry minimal belongings; mobile phones and bags must be deposited before entry.",
        ],
      },
    ],
  },
  {
    slug: "shirdi-festivals",
    title: "Shirdi Festivals: Ram Navami, Guru Purnima and Vijayadashami",
    description:
      "A guide to Shirdi's three main festivals: Ram Navami, Guru Purnima and Vijayadashami (Sai Baba Punyatithi). What happens, when they fall, and how to plan your stay.",
    photo: "sai-baba-murti",
    updated: "2026-10-31",
    answer:
      "Shirdi celebrates three main festivals: Ram Navami (March–April), Guru Purnima (July) and Vijayadashami, Sai Baba's Punyatithi (September–October). On these days the Samadhi Mandir stays open all night and lakhs of devotees visit, so book rooms early.",
    sections: [
      {
        h: "Guru Purnima",
        p: [
          "Guru Purnima honours the Guru, and for Sai devotees it is a day to offer gratitude to Shri Sai Baba. Celebrations run over several days with Kakad and temple aartis, bhajans and kirtans, palkhi processions, spiritual discourses and a continuous reading (parayan) of the Shri Sai Satcharita.",
          "Baba's teachings of Shraddha (faith) and Saburi (patience) are at the heart of the festival.",
        ],
      },
      {
        h: "Ram Navami",
        p: [
          "Ram Navami celebrations in Shirdi date back to Baba's own lifetime, when the festival was celebrated alongside the Urs. Expect a grand procession, chariot (rath) yatra and night-long bhajans.",
        ],
      },
      {
        h: "Vijayadashami: Sai Baba Punyatithi",
        p: [
          "Shri Sai Baba took Mahasamadhi on Vijayadashami in 1918. The anniversary is observed with special poojas, processions and all-night darshan, and is one of the most emotional days in Shirdi.",
        ],
      },
      {
        h: "Planning a festival visit",
        list: [
          "Book rooms two to three months in advance. Hotels near the temple fill first.",
          "Book darshan and aarti passes as soon as the Sansthan opens them.",
          "Expect road diversions near the temple; staying within walking distance makes a big difference.",
          "Dates follow the Hindu calendar. Call us for the exact dates for your year.",
        ],
      },
    ],
  },
];

export const getGuide = (slug: string) => guides.find((g) => g.slug === slug);
