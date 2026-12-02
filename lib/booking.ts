export type Room = {
  id: string;
  name: string;
  description: string;
  price: number;
  size: string;
  bed: string;
  sleeps: number;
  image: string;
  imagePosition?: string;
  features: string[];
};

export const ROOMS: Room[] = [
  {
    id: "garden",
    name: "Garden Room",
    description:
      "A calm, light-filled room opening onto the gardens, with a queen bed and a private veranda.",
    price: 18000,
    size: "28 m²",
    bed: "Queen bed",
    sleeps: 2,
    image: "/images/room-standard.jpg",
    features: ["Garden veranda", "Rain shower", "Air conditioning"],
  },
  {
    id: "deluxe",
    name: "Deluxe Sea View",
    description:
      "Our signature room. A king bed, a deep armchair and wide windows that hold the ocean.",
    price: 24000,
    size: "34 m²",
    bed: "King bed",
    sleeps: 2,
    image: "/images/room-luxury.jpg",
    features: ["Sea-facing balcony", "King bed", "Breakfast included"],
  },
  {
    id: "suite",
    name: "Ocean Suite",
    description:
      "A generous suite for slower mornings — a separate sitting room, a daybed and the sea beyond.",
    price: 34000,
    size: "48 m²",
    bed: "King bed + daybed",
    sleeps: 3,
    image: "/images/room-luxury.jpg",
    imagePosition: "object-bottom",
    features: ["Separate sitting room", "Private terrace", "Breakfast included"],
  },
];

export const SERVICE_RATE = 0.1;
export const MAX_GUESTS = 4;

export const GUEST_OPTIONS = [1, 2, 3, 4];

export const ARRIVAL_TIMES = [
  "Before 2:00 pm",
  "2:00 pm – 4:00 pm",
  "4:00 pm – 6:00 pm",
  "6:00 pm – 8:00 pm",
  "After 8:00 pm",
];

export function formatLKR(value: number) {
  return `LKR ${new Intl.NumberFormat("en-LK", {
    maximumFractionDigits: 0,
  }).format(value)}`;
}

function parseISO(value: string) {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day));
}

export function toISO(date: Date) {
  return date.toISOString().slice(0, 10);
}

export function addDays(value: string, days: number) {
  const date = parseISO(value);
  date.setUTCDate(date.getUTCDate() + days);
  return toISO(date);
}

export function nightsBetween(checkIn: string, checkOut: string) {
  if (!checkIn || !checkOut) return 0;
  const diff = parseISO(checkOut).getTime() - parseISO(checkIn).getTime();
  const nights = Math.round(diff / 86_400_000);
  return Number.isFinite(nights) && nights > 0 ? nights : 0;
}

export function formatStayDate(value: string) {
  if (!value) return "—";
  return new Intl.DateTimeFormat("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(parseISO(value));
}

export function formatShortDate(value: string) {
  if (!value) return "—";
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  }).format(parseISO(value));
}

export function getDefaultStay() {
  const today = new Date();
  const checkIn = new Date(
    Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate() + 14),
  );
  const checkOut = new Date(checkIn);
  checkOut.setUTCDate(checkOut.getUTCDate() + 3);
  return { checkIn: toISO(checkIn), checkOut: toISO(checkOut) };
}

export function getRoom(id: string) {
  return ROOMS.find((room) => room.id === id) ?? ROOMS[1];
}

export function stayTotals(room: Room, nights: number) {
  const subtotal = room.price * nights;
  const service = Math.round(subtotal * SERVICE_RATE);
  return { subtotal, service, total: subtotal + service };
}
