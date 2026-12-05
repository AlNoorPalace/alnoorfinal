import test from "node:test";
import assert from "node:assert/strict";
import { CONTACT, HOTELS, contactFor } from "../data/hotels";
import { makeDb } from "./helpers/pg";
import { enquiryLink } from "../components/site/EnquiryPopup";

test("Ooty has its own number; every other hotel uses the main number", async () => {
  assert.equal(HOTELS.find((h) => h.slug === "ooty")!.phone, "7338966116");
  const { rpc } = await makeDb();
  const hotels = await rpc("public_hotels", {});
  assert.equal(hotels.find((h: any) => h.slug === "ooty").phone, "7338966116");
  assert.ok(hotels.filter((h: any) => h.slug !== "ooty").every((h: any) => h.phone === "9600158529"));
});

test("contactFor: own number for Ooty, main number for everyone else", () => {
  const ooty = contactFor(HOTELS.find((h) => h.slug === "ooty"));
  assert.deepEqual(ooty, { digits: "7338966116", tel: "+917338966116", whatsapp: "https://wa.me/917338966116", label: "+91 73389 66116", own: true });
  for (const h of [HOTELS.find((x) => x.slug === "parrys"), undefined, null, { phone: "" }, { phone: "abc" }]) {
    const c = contactFor(h as any);
    assert.deepEqual([c.tel, c.whatsapp, c.own], [CONTACT.primaryTel, CONTACT.whatsapp, false]);
  }
});

test("the enquiry pop-up opens WhatsApp on the number it is given (Ooty page) or the main number", () => {
  const v = { name: "Ravi", phone: "+91 9876543210", message: "", page: "https://x/hotels/ooty" };
  assert.ok(enquiryLink(v, contactFor(HOTELS.find((h) => h.slug === "ooty")).whatsapp).startsWith("https://wa.me/917338966116?text="));
  assert.ok(enquiryLink(v).startsWith("https://wa.me/919600158529?text="));
});
