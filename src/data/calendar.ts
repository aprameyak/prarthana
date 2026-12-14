import { FESTIVALS, type Festival } from "./types";
import raw from "./hindu-festivals.json";

export type FestivalDay = {
  id: string;
  name: string;
  date: string;
  year: number;
  status: "verified" | "calculated" | string;
  /** Matching tag in our prayer catalog, when one exists. */
  prayerFestival: Festival | null;
};

const PRAYER_FESTIVAL_BY_SLUG: Record<string, Festival | null> = {
  "makar-sankranti": "Makar Sankranti",
  "maha-shivratri": "Maha Shivaratri",
  holi: "Holi",
  "ram-navami": "Rama Navami",
  "raksha-bandhan": "Raksha Bandhan",
  janmashtami: "Janmashtami",
  "ganesh-chaturthi": "Ganesh Chaturthi",
  navratri: "Navaratri",
  dussehra: "Durga Puja",
  "karwa-chauth": "Karva Chauth",
  dhanteras: "Diwali",
  "choti-diwali": "Diwali",
  "govardhan-puja": "Diwali",
  "bhai-dooj": "Diwali",
  "chhath-puja": "Chhath Puja",
  diwali: "Diwali",
  pongal: "Pongal",
  "hanuman-jayanti": "Hanuman Jayanti",
  "guru-purnima": "Guru Purnima",
  ugadi: "Ugadi",
  "gudi-padwa": "Gudi Padwa",
  onam: "Onam",
  "kartik-purnima": "Kartik Purnima",
  "vasanta-panchami": "Vasanta Panchami",
  mahalaya: "Mahalaya",
  ekadashi: "Ekadasashi",
  ekadasashi: "Ekadasashi",
};

const PRAYER_FESTIVAL_BY_NAME: Record<string, Festival> = {
  "Maha Shivratri": "Maha Shivaratri",
  "Ram Navami": "Rama Navami",
  Navratri: "Navaratri",
  Dussehra: "Durga Puja",
  "Karwa Chauth": "Karva Chauth",
  Dhanteras: "Diwali",
  "Choti Diwali": "Diwali",
  "Govardhan Puja": "Diwali",
  "Bhai Dooj": "Diwali",
};

function prayerFestivalFor(slug: string, name: string): Festival | null {
  if (slug in PRAYER_FESTIVAL_BY_SLUG) return PRAYER_FESTIVAL_BY_SLUG[slug] ?? null;
  if (name in PRAYER_FESTIVAL_BY_NAME) return PRAYER_FESTIVAL_BY_NAME[name];
  return FESTIVALS.find((festival) => festival.toLowerCase() === name.toLowerCase()) ?? null;
}

export const FESTIVAL_CALENDAR_META = raw.meta;

export const FESTIVAL_DAYS: FestivalDay[] = raw.rows.map((row) => ({
  id: `${row.festival}-${row.date}`,
  name: row.name,
  date: row.date,
  year: row.year,
  status: row.status,
  prayerFestival: prayerFestivalFor(row.festival, row.name),
}));

function todayIso(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function upcomingFestivalDays(limit = 12): FestivalDay[] {
  const today = todayIso();
  return FESTIVAL_DAYS.filter((f) => f.date >= today).slice(0, limit);
}

export function festivalDaysForYear(year: number): FestivalDay[] {
  return FESTIVAL_DAYS.filter((f) => f.year === year);
}

export function formatFestivalDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}
