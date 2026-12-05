import test from "node:test";
import assert from "node:assert/strict";
import { UPI, upiAccountFor, upiLink } from "../lib/upi";
import { makeDb } from "./helpers/pg";
import { hotelSave } from "../lib/admin/schemas";
import { HOTELS } from "../data/hotels";

const pa = (link: string) => new URL(link.replace("upi://pay", "https://x/pay")).searchParams;

test("a hotel with its own UPI account pays that account; others use the default", () => {
  const ooty = HOTELS.find((h) => h.slug === "ooty")!;
  assert.deepEqual(upiAccountFor(ooty), { id: "hillbunkheights3@idfcbank", name: "The Hill Bunk Heights" });
  const link = upiLink(900, "ALN-ABC123", upiAccountFor(ooty))!;
  assert.equal(pa(link).get("pa"), "hillbunkheights3@idfcbank");
  assert.equal(pa(link).get("pn"), "The Hill Bunk Heights");
  assert.equal(pa(link).get("am"), "900.00");
  assert.equal(pa(link).get("tn"), "Booking ALN-ABC123");
  const parrys = HOTELS.find((h) => h.slug === "parrys")!;
  assert.deepEqual(upiAccountFor(parrys), { id: UPI.id, name: UPI.name });
  assert.equal(pa(upiLink(500, "X1", upiAccountFor(parrys))!).get("pa"), "q715138220@ybl");
  assert.deepEqual(upiAccountFor(undefined), { id: UPI.id, name: UPI.name });
});

test("a broken UPI id on a hotel falls back to the default and never produces a QR", () => {
  assert.deepEqual(upiAccountFor({ upiId: "not an id", upiName: "x" }), { id: UPI.id, name: UPI.name });
  assert.equal(upiLink(500, "X1", { id: "bad id", name: "x" }), null);
  assert.equal(upiAccountFor({ upiId: "shop@okaxis", upiName: "  " }).name, UPI.name, "blank name falls back");
});

test("the admin only accepts real UPI ids (or empty)", () => {
  const ok = (v: string) => hotelSave.safeParse({ mode: "update", slug: "ooty", upi_id: v }).success;
  assert.equal(ok("hillbunkheights3@idfcbank"), true);
  assert.equal(ok("7338944222@okbizaxis"), true);
  assert.equal(ok(""), true);
  for (const bad of ["abc", "a@", "@bank", "a b@bank", "x@y@z", "name@1bank", "javascript:alert(1)"]) assert.equal(ok(bad), false, bad);
  assert.equal(hotelSave.safeParse({ mode: "update", slug: "ooty", upi_name: "x".repeat(61) }).success, false);
});

test("database: Ooty has its account, others are empty, and it is editable and published", async () => {
  const { rpc } = await makeDb();
  const list = await rpc("public_hotels", {});
  const ooty = list.find((h: any) => h.slug === "ooty");
  assert.deepEqual([ooty.upi_id, ooty.upi_name], ["hillbunkheights3@idfcbank", "The Hill Bunk Heights"]);
  assert.equal(list.find((h: any) => h.slug === "parrys").upi_id, "");

  // the Palace is created in the admin: its account is set when the file is run after it exists, or by hand
  const made = await rpc("admin_save_hotel", { mode: "create", slug: "al-noor-palace", name: "AL NOOR PALACE", city: "Chennai", upi_id: "7338944222@okbizaxis", upi_name: "Alnoor Palace" });
  assert.equal(made.ok, true);
  assert.deepEqual([made.hotel.upi_id, made.hotel.upi_name], ["7338944222@okbizaxis", "Alnoor Palace"]);
  const upd = await rpc("admin_save_hotel", { mode: "update", slug: "al-noor-palace", tagline: "x" });
  assert.equal(upd.hotel.upi_id, "7338944222@okbizaxis", "kept when not mentioned");
  const cleared = await rpc("admin_save_hotel", { mode: "update", slug: "al-noor-palace", upi_id: "" });
  assert.equal(cleared.hotel.upi_id, "", "can be cleared to use the default");
  assert.equal((await rpc("admin_save_hotel", { mode: "update", slug: "ooty", upi_id: "bad id" })).error, "invalid", "the database also refuses a malformed id");
});

test("running the file when the Palace already exists sets its account", async () => {
  const { db, rpc } = await makeDb();
  await rpc("admin_save_hotel", { mode: "create", slug: "al-noor-palace", name: "AL NOOR PALACE", city: "Chennai" });
  const sql = (await import("node:fs")).readFileSync("supabase/migrations/20260108000000_hotel_upi.sql", "utf8");
  await db.exec(sql);
  const p = (await rpc("public_hotels", {})).find((h: any) => h.slug === "al-noor-palace");
  assert.deepEqual([p.upi_id, p.upi_name], ["7338944222@okbizaxis", "Alnoor Palace"]);
});
