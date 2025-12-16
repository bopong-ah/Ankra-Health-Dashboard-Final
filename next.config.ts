import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: '/employee',
        destination: '/employee/dashboard',
        permanent: true,
      },
      {
        source: '/employer',
        destination: '/employer/dashboard',
        permanent: true,
      },
      {
        source: '/physician',
        destination: '/physician/dashboard',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
