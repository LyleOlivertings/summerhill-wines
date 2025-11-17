/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // This is CRITICAL for connecting to your CMS
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        pathname: '**', // Allow all images from your Cloudinary account
      },
    ],
  },
};

export default nextConfig;