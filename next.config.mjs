/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    // Disables ESLint during builds (optional, remove if you want linting)
    ignoreDuringBuilds: true,
  },
  // This tells Next.js to export static HTML files
  output: "export",

  // Optional: Improve image handling for static export
  images: {
    unoptimized: true, // Required for static export (Hostinger doesn't support Next/Image optimization)
  },

  // Optional: Trailing slash for clean URLs (recommended for static sites)
  trailingSlash: true,
};

export default nextConfig;