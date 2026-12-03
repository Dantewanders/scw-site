/** @type {import('next').NextConfig} */
const cities = ["greenville", "columbia", "myrtle-beach", "florence", "hilton-head"];
export default {
  images: { remotePatterns: [{ protocol: "https", hostname: "seasidecc.com" }] },
  async redirects() {
    return [
      { source: "/our-services", destination: "/services", permanent: true },
      { source: "/walk-talk-therapy", destination: "/services/walk-and-talk-therapy", permanent: true },
      { source: "/meet-our-team", destination: "/team", permanent: true },
      { source: "/career", destination: "/careers", permanent: true },
      { source: "/privacy-policy", destination: "/privacy", permanent: true },
      { source: "/words-from-our-therapists", destination: "/blog", permanent: true },
      { source: "/:y(\\d{4})/:m(\\d{2})/:d(\\d{2})/:slug", destination: "/blog/:slug", permanent: true },
      ...cities.map((c) => ({ source: `/${c}-therapy`, destination: "/services/online-therapy", permanent: true })),
    ];
  },
};
