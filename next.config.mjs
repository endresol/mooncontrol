/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "storage.moonapelab.io",
        port: "",
        pathname: "/static/**",
      },
      {
        protocol: "https",
        hostname: "storage.moonapelab.io",
        port: "",
        pathname: "/mutants_images/**",
      },
    ],
    minimumCacheTTL: 3600,
    unoptimized: process.env.NODE_ENV === "development",
  },
  webpack: (config) => {
    config.externals.push('pino-pretty', 'lokijs', 'encoding')
    config.resolve.fallback = {
      ...config.resolve.fallback,
      '@react-native-async-storage/async-storage': false,
    }
    return config
  },
};

export default nextConfig;
