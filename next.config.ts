import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  productionBrowserSourceMaps: false,
  // As rotas do template (em inglês) agora são em português. Os redirects
  // permanentes (308) mantêm funcionando links antigos já compartilhados.
  async redirects() {
    return [
      { source: "/about", destination: "/sobre", permanent: true },
      { source: "/projects", destination: "/projetos", permanent: true },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "cdn.dribbble.com",
      },
    ],
  },
};

export default nextConfig;
