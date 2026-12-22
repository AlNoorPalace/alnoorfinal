import type { GetServerSideProps } from "next";
import { SITE_URL } from "../data/hotels";
import { LANDING_PAGES } from "../data/landingPages";
import { landingPath } from "../data/landingSeo";
import { aggregateRooms } from "../data/rooms";
import { getSiteHotels } from "../lib/siteHotels";

type Entry = { path: string; priority: string };

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  const hotels = await getSiteHotels();
  const entries: Entry[] = [
    { path: "/", priority: "1.0000" },
    { path: "/hotels", priority: "0.8000" },
    ...hotels.map((h) => ({ path: `/hotels/${h.slug}`, priority: "0.8000" })),
    ...aggregateRooms(hotels).map((r) => ({ path: `/rooms/${r.slug}`, priority: "0.8000" })),
    ...LANDING_PAGES.map((l) => ({ path: landingPath(l.slug), priority: "0.6400" })),
  ];
  const lastmod = new Date().toISOString().replace(/\.\d{3}Z$/, "+00:00");
  const urls = entries
    .map(
      (e) =>
        `  <url>\n    <loc>${SITE_URL}${e.path}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <priority>${e.priority}</priority>\n  </url>`
    )
    .join("\n");
  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.setHeader("Cache-Control", "public, s-maxage=86400, stale-while-revalidate");
  res.write(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`
  );
  res.end();
  return { props: {} };
};

export default function Sitemap() {
  return null;
}
