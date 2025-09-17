/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  devIndicators: false,
  eslint: {
    ignoreDuringBuilds: true, // 🚫 disables ESLint checks during build
  },
  output: 'export', // ✅ enables static export
};

export default nextConfig;
