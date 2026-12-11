/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: "/reference", destination: "/recenze", permanent: true },
    ];
  },
};

export default nextConfig;
