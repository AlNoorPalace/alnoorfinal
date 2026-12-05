import { HOTELS, Hotel, RoomType } from "../data/hotels";
import { getDb } from "./booking/db";
import { isAllowedImageUrl, safeImage } from "./images";
import { isValidUpiId } from "./upi";

interface DbRoom {
  name: string;
  price: number;
  beds: number;
  baths: number;
  maxGuests: number;
  images?: string[];
  description?: string;
}
interface DbHotel {
  slug: string;
  name: string;
  city: string;
  state: string;
  address?: string;
  upi_id?: string;
  upi_name?: string;
  tagline: string;
  description: string;
  phone: string;
  lat: number | null;
  lng: number | null;
  image: string;
  images?: string[];
  amenities: string[];
  rooms: DbRoom[];
}

const cleanImages = (v: unknown): string[] =>
  Array.isArray(v) ? v.filter((u): u is string => typeof u === "string" && isAllowedImageUrl(u)) : [];

const toHotel = (h: DbHotel): Hotel => ({
  slug: h.slug,
  name: h.name,
  city: h.city,
  state: h.state ?? "",
  address: typeof h.address === "string" ? h.address : "",
  upiId: typeof h.upi_id === "string" && isValidUpiId(h.upi_id) ? h.upi_id : "",
  upiName: typeof h.upi_name === "string" ? h.upi_name : "",
  tagline: h.tagline ?? "",
  description: h.description ?? "",
  phone: h.phone ?? "",
  lat: typeof h.lat === "number" ? h.lat : null,
  lng: typeof h.lng === "number" ? h.lng : null,
  image: safeImage(h.image),
  images: cleanImages(h.images),
  amenities: Array.isArray(h.amenities) ? h.amenities : [],
  rooms: (h.rooms ?? []).map(
    (r): RoomType => ({
      name: r.name,
      price: r.price,
      beds: r.beds,
      baths: r.baths,
      maxGuests: r.maxGuests,
      images: cleanImages(r.images),
      description: typeof r.description === "string" ? r.description : "",
    })
  ),
});

/** How long (seconds) a generated page is served before it is rebuilt from the database. */
export const SITE_REVALIDATE_SECONDS = 300;

/**
 * The hotels to show on the website: active hotels from the database, or the
 * built-in copy when the database is not configured or cannot be reached.
 * (If the database answers with an empty list, that is respected: it means every
 * hotel has been hidden or removed on purpose.)
 */
export async function getSiteHotels(): Promise<Hotel[]> {
  const db = getDb();
  if (!db) return HOTELS;
  try {
    const rows = await db.rpc<DbHotel[]>("public_hotels", {});
    if (!Array.isArray(rows)) return HOTELS;
    return rows.map(toHotel);
  } catch (e) {
    console.error("[hotels] could not load hotels from the database, using the built-in list:", e);
    return HOTELS;
  }
}

/** If `slug` is a hotel's old URL name, the current one (so the old address can redirect); otherwise null. */
export async function getHotelRedirect(slug: string): Promise<string | null> {
  const db = getDb();
  if (!db) return null;
  try {
    const to = await db.rpc<string | null>("hotel_redirect", { slug });
    return typeof to === "string" && to && to !== slug ? to : null;
  } catch {
    return null; // the latest database file may not have been run yet
  }
}
