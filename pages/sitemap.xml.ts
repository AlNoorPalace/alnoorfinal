import type { GetServerSideProps } from "next";
import { SITE_URL } from "../data/hotels";
import { LANDING_PAGES } from "../data/landingPages";
import { landingPath } from "../data/landingSeo";
import { aggregateRooms } from "../data/rooms";
import { getSiteHotels } from "../lib/siteHotels";

const STATIC_PATHS = ["/", "/hotels"];

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  const hotels = await getSiteHotels();
  const paths = [
    ...STATIC_PATHS,
    ...hotels.map((h) => `/hotels/${h.slug}`),
    ...aggregateRooms(hotels).map((r) => `/rooms/${r.slug}`),
    ...LANDING_PAGES.map((l) => landingPath(l.slug)),
  ];
  const urls = paths.map(
    (p) => `  <url><loc>${SITE_URL}${p === "/" ? "" : p}</loc></url>`
  ).join("\n");
  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.setHeader("Cache-Control", "public, s-maxage=86400, stale-while-revalidate");
  res.write(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
  );
  res.end();
  return { props: {} };
};

export default function Sitemap() {
  return null;
}
