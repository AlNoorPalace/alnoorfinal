/** @type {import('next').NextConfig} */

// Hotel photos uploaded in the admin live in this project's Supabase storage
// bucket. Allow exactly that bucket (and nothing else) for next/image.
const images = { formats: ["image/webp"] };
if (process.env.SUPABASE_URL) {
  try {
    const u = new URL(process.env.SUPABASE_URL);
    images.remotePatterns = [
      {
        protocol: u.protocol.replace(":", ""),
        hostname: u.hostname,
        port: u.port,
        pathname: "/storage/v1/object/public/hotel-images/**",
      },
    ];
  } catch {
    // an invalid SUPABASE_URL is reported where the database is used
  }
}

// The search-engine pages written with a ".html" canonical address also open at that address.
const htmlLandingPages = [
  "hotels-near-high-court",
  "affordable-3-star-hotels-in-chennai",
  "pet-friendly-stay-in-chennai",
  "couple-friendly-hotels-near-chennai-central",
  "best-budget-hotels-in-george-town-chennai",
];

const nextConfig = {
  reactStrictMode: true,
  images,
  async rewrites() {
    return htmlLandingPages.map((slug) => ({ source: `/${slug}.html`, destination: `/${slug}` }));
  },
};

module.exports = nextConfig;
