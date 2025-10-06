/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Allow external image domains used by mock data
  images: {
    domains: ['picsum.photos', 'via.placeholder.com', 'placehold.co', 'images.unsplash.com'],
    // allow any external image URL by disabling Next.js optimization (suitable for dev / demo)
    unoptimized: true
  }
}

module.exports = nextConfig
