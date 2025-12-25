/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  // Disable linting/type-checking during build to save RAM/CPU cycles
  eslint: { ignoreDuringBuilds: true },
  typescript: { ignoreBuildErrors: true },
};

export default nextConfig;
