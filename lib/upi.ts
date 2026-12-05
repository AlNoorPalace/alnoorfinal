/** Where optional advance UPI payments go. Override with NEXT_PUBLIC_UPI_ID / NEXT_PUBLIC_UPI_NAME. */
export const UPI = {
  id: process.env.NEXT_PUBLIC_UPI_ID || "q715138220@ybl",
  name: process.env.NEXT_PUBLIC_UPI_NAME || "Al Noor Residency Business Class Hotel",
} as const;

const VALID_ID = /^[A-Za-z0-9._-]{2,256}@[A-Za-z][A-Za-z0-9]{1,63}$/;

export const isValidUpiId = (id: string) => VALID_ID.test(id);

export interface UpiAccount {
  id: string;
  name: string;
}

/**
 * The UPI account for a hotel's advance payments: the hotel's own account if it has one
 * (set in the admin), otherwise the site-wide default above.
 */
export function upiAccountFor(hotel?: { upiId?: string; upiName?: string } | null): UpiAccount {
  if (hotel?.upiId && isValidUpiId(hotel.upiId)) return { id: hotel.upiId, name: hotel.upiName?.trim() || UPI.name };
  return { id: UPI.id, name: UPI.name };
}

/**
 * A UPI payment link (also what the QR code contains). Returns null for an
 * invalid UPI id or amount so we never show a QR that can't be paid.
 */
export function upiLink(amountRupees: number, reference: string, account: UpiAccount = UPI): string | null {
  if (!VALID_ID.test(account.id) || !Number.isFinite(amountRupees) || amountRupees <= 0 || amountRupees > 1_000_000) return null;
  const note = `Booking ${reference}`.replace(/[^A-Za-z0-9 -]/g, "").slice(0, 50);
  const q = [
    ["pa", account.id],
    ["pn", account.name],
    ["am", amountRupees.toFixed(2)],
    ["cu", "INR"],
    ["tn", note],
  ]
    .map(([k, v]) => `${k}=${encodeURIComponent(v)}`)
    .join("&");
  return `upi://pay?${q}`;
}

/** Smallest advance a guest can pay (or the whole bill, if that is less). */
export const MIN_ADVANCE = 500;

export const minAdvance = (total: number) => Math.min(MIN_ADVANCE, Math.max(Math.floor(total), 1));

/**
 * Validates the advance a guest typed. Whole rupees only, from the minimum up to
 * the booking total. Returns the amount, or an error message to show them.
 */
export function parseAdvance(input: string, total: number): { ok: true; amount: number } | { ok: false; error: string } {
  const text = input.trim();
  if (!/^\d{1,7}$/.test(text)) return { ok: false, error: "Enter a whole number of rupees." };
  const amount = Number(text);
  const min = minAdvance(total);
  if (amount < min) return { ok: false, error: `The minimum advance is ₹${min}.` };
  if (amount > total) return { ok: false, error: `That is more than your booking total of ₹${Math.floor(total)}.` };
  return { ok: true, amount };
}
