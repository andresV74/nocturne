import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  transpilePackages: ['motion'],
  async redirects() {
    return [
      {
        source: '/concierge',
        destination: '/contact',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
