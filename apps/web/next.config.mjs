/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ["@playhouse/ui", "@playhouse/types", "@playhouse/config"],
};

export default nextConfig;
