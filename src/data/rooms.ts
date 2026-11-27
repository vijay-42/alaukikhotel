import type { PhotoName } from "@/components/photo";

export type Room = {
  slug: string;
  name: string;
  short: string;
  tagline: string;
  description: string;
  guests: number;
  maxGuests: number;
  size?: string;
  beds: string;
  bedType: string;
  photos: { name: PhotoName; alt: string }[];
  highlights: string[];
  idealFor: string;
};

const common = [
  "Air conditioning",
  "LED TV with satellite channels",
  "Attached modern bathroom, 24-hour hot & cold water",
  "Tea & coffee maker",
  "Complimentary drinking water",
  "In-room safe deposit locker",
  "Free high-speed Wi-Fi",
  "Daily housekeeping",
];

export const rooms: Room[] = [
  {
    slug: "deluxe-double-room",
    name: "Deluxe Double Room",
    short: "Double",
    tagline: "A quiet sanctuary for two",
    description:
      "A calm, 300 sq. ft. retreat with a king-size bed, warm wood accents and soft lighting, made for couples who want rest after early-morning darshan.",
    guests: 2,
    maxGuests: 3,
    size: "300 sq. ft.",
    beds: "1 King bed",
    bedType: "King",
    idealFor: "Couples & solo pilgrims",
    photos: [
      { name: "double-1", alt: "Deluxe Double Room with king bed and wooden headboard at Alaukik Hotel Shirdi" },
      { name: "double-2", alt: "Deluxe Double Room showing seating area and wardrobe" },
      { name: "double-4", alt: "Deluxe Double Room with lounge chair and soft lighting" },
      { name: "double-3", alt: "Deluxe Double Room interior, portrait view" },
    ],
    highlights: ["King-size bed", "300 sq. ft.", ...common, "Extra bed for 1 guest (chargeable)"],
  },
  {
    slug: "deluxe-triple-room",
    name: "Deluxe Triple Room",
    short: "Triple",
    tagline: "Room to breathe for small families",
    description:
      "One king bed and one single bed in a thoughtful layout, so a small family or three friends can travel together without compromise.",
    guests: 3,
    maxGuests: 4,
    beds: "1 King + 1 Single bed",
    bedType: "King and Single",
    idealFor: "Small families & friends",
    photos: [
      { name: "triple-1", alt: "Deluxe Triple Room with one king and one single bed at Alaukik Hotel Shirdi" },
      { name: "triple-2", alt: "Deluxe Triple Room with TV unit and work desk" },
      { name: "triple-3", alt: "Deluxe Triple Room interior, portrait view" },
    ],
    highlights: ["1 King + 1 Single bed", ...common, "Extra bed for 1 guest (chargeable)"],
  },
  {
    slug: "deluxe-family-room",
    name: "Deluxe Family Room",
    short: "Family",
    tagline: "The whole family, under one roof",
    description:
      "Two king-size beds and generous space so parents, grandparents and children can share the pilgrimage together, in one comfortable room.",
    guests: 4,
    maxGuests: 5,
    beds: "2 King beds",
    bedType: "King",
    idealFor: "Families & groups of four",
    photos: [
      { name: "family-1", alt: "Deluxe Family Room with two king beds at Alaukik Hotel Shirdi" },
      { name: "family-2", alt: "Deluxe Family Room with two king beds and modern art" },
    ],
    highlights: ["2 King-size beds", ...common, "Extra bed for 1 guest (chargeable)"],
  },
];

export const getRoom = (slug: string) => rooms.find((r) => r.slug === slug);
