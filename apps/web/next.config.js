/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: [
    "@playhouse/types",
    "@playhouse/ui",
    "@playhouse/config",
    "@playhouse/ai",
    "@playhouse/integrations",
  ],
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "*.supabase.co" },
      { protocol: "https", hostname: "i.ytimg.com" },
      { protocol: "https", hostname: "img.youtube.com" },
    ],
  },
};

module.exports = nextConfig;
