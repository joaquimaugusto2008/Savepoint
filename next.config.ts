import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Imagens oficiais dos jogos servidas pela RAWG
    remotePatterns: [{ protocol: "https", hostname: "media.rawg.io", pathname: "/media/**" }],
  },
};

export default nextConfig;
