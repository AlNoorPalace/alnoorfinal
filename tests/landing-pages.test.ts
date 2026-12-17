import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { LANDING_PAGES } from "../data/landingPages";
import { LANDING_SEO, LANDING_SEO_COMMON, landingJsonLd } from "../data/landingSeo";

test("first set: five landing pages with the requested addresses", () => {
  assert.deepEqual(
    LANDING_PAGES.slice(0, 5).map((p) => p.slug),
    [
      "business-class-hotels-in-parrys-corner-chennai",
      "budget-hotels-in-parrys-corner-chennai",
      "budget-friendly-hotels-near-madras-high-court-chennai",
      "couple-friendly-hotels-in-egmore",
      "hotels-in-mannady-chennai",
    ]
  );
});

test("each page has its own heading, introduction and lead photo (no copies)", () => {
  assert.equal(LANDING_PAGES.length, 10);
  for (const key of ["h1", "intro"] as const) {
    assert.equal(new Set(LANDING_PAGES.map((p) => p[key])).size, LANDING_PAGES.length, key);
  }
  for (const p of LANDING_PAGES) {
    assert.ok(p.faqs.length >= 3);
    assert.ok(p.photos.length >= 2 && p.photos[0].src === p.hero.src);
  }
  // Within each set of five pages, every page leads with a different photo.
  for (const set of [LANDING_PAGES.slice(0, 5), LANDING_PAGES.slice(5, 10)]) {
    const heroes = set.map((p) => p.hero.src);
    assert.equal(new Set(heroes).size, heroes.length, "every page in a set leads with a different photo");
  }
});

test("every photo file exists and every photo has alt text", () => {
  for (const p of LANDING_PAGES) {
    for (const ph of [p.hero, ...p.photos]) {
      assert.ok(existsSync(`public${ph.src}`), ph.src);
      assert.ok(ph.alt.length > 15, `alt text for ${ph.src}`);
    }
  }
});

test("search block: every page has exactly the values from the owner's SEO document", () => {
  assert.deepEqual(Object.keys(LANDING_SEO), LANDING_PAGES.map((p) => p.slug));
  const e = LANDING_SEO["business-class-hotels-in-parrys-corner-chennai"];
  assert.equal(e.title, "Business Class Hotels in Parrys Corner Chennai | Premium Stays");
  assert.equal(e.canonical, "https://www.alnoorpalace.in/business-class-hotels-in-parrys-corner-chennai");
  assert.equal(e.ogTitle, "Premium Hotels in Parrys Corner | Al Noor Residency");
  assert.equal(LANDING_SEO["budget-hotels-in-parrys-corner-chennai"].title, "Budget Hotels in Parrys Corner | Family Hotel ");
  assert.equal(LANDING_SEO["budget-friendly-hotels-near-madras-high-court-chennai"].title, "Budget-Friendly Hotels Near Madras High Court Chennai");
  assert.equal(LANDING_SEO["couple-friendly-hotels-in-egmore"].title, "Couple-Friendly Hotels in Egmore, Chennai | Private Couple Stays");
  assert.equal(LANDING_SEO["hotels-in-mannady-chennai"].title, "Best Hotels in Mannady, Chennai | Premium Hotel");
  assert.equal(LANDING_SEO_COMMON.author, "Al NOOR RESIDENCY ");
  assert.equal(LANDING_SEO_COMMON.contact, "booking@alnoorresidency.in");
  const second = new Set(LANDING_PAGES.slice(5).map((p) => p.slug));
  for (const [slug, v] of Object.entries(LANDING_SEO)) {
    // The second document writes its canonical addresses with .html; the first without.
    assert.equal(v.canonical, `https://www.alnoorpalace.in/${slug}${second.has(slug) ? ".html" : ""}`);
    assert.ok(v.jsonUrl.startsWith(`https://www.alnoorpalace.in/${slug}`) && v.jsonUrl.endsWith("/"));
  }
});

test("structured data is the document's LocalBusiness block", () => {
  const ld: any = landingJsonLd(LANDING_SEO["hotels-in-mannady-chennai"]);
  assert.equal(ld["@type"], "LocalBusiness");
  assert.equal(ld.name, "Al NOOR RESIDENCY");
  assert.equal(ld["@id"], "https://www.alnoorpalace.in/");
  assert.equal(ld.url, "https://www.alnoorpalace.in/hotels-in-mannady-chennai/");
  assert.equal(ld.address.streetAddress, "2nd Floor, 221/222, NSC Bose Rd, Parrys Corner, George Town,Tamil Nadu");
  assert.equal(ld.address.postalCode, "600001");
  assert.deepEqual([ld.geo.latitude, ld.geo.longitude], [13.08901, 80.28581]);
  assert.equal(ld.openingHoursSpecification.dayOfWeek.length, 7);
  assert.deepEqual([ld.openingHoursSpecification.opens, ld.openingHoursSpecification.closes], ["00:00", "23:59"]);
  assert.equal(ld.telephone, "+91 96001 58529");
});

test("second set: the five pages and their values from the owner's document", () => {
  assert.deepEqual(
    LANDING_PAGES.slice(5).map((p) => p.slug),
    ["hotels-near-high-court", "affordable-3-star-hotels-in-chennai", "pet-friendly-stay-in-chennai", "couple-friendly-hotels-near-chennai-central", "best-budget-hotels-in-george-town-chennai"]
  );
  assert.equal(LANDING_SEO["hotels-near-high-court"].title, "Best Hotels Near High Court | Hotels in Chennai ");
  assert.equal(LANDING_SEO["hotels-near-high-court"].jsonUrl, "https://www.alnoorpalace.in/hotels-near-high-court.html/");
  assert.equal(LANDING_SEO["affordable-3-star-hotels-in-chennai"].title, "Affordable 3 Star Hotels in Chennai | 3 Star Hotels");
  assert.equal(LANDING_SEO["pet-friendly-stay-in-chennai"].title, "Pet Friendly Stay in Chennai | Pet Friendly Hotels");
  assert.equal(LANDING_SEO["couple-friendly-hotels-near-chennai-central"].title, "Couple Friendly Hotels Near Chennai Central | Hotels for Couples");
  assert.equal(LANDING_SEO["best-budget-hotels-in-george-town-chennai"].title, "Best Budget Hotels in George Town Chennai | Budget Hotels Chennai");
  for (const slug of LANDING_PAGES.slice(5).map((p) => p.slug)) {
    assert.equal(LANDING_SEO[slug].author, "Al NOOR RESIDENCY", "the second document has no trailing space");
    assert.equal(LANDING_SEO[slug].twitterCreator, "Al NOOR RESIDENCY");
  }
});
