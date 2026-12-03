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
      ...cities.map((c) => ({ source: `/${c}-therapy`, destination: "/services/online-therapy", permanent: true })),
    ];
  },
};
