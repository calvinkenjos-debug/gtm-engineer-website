import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Shared by link only. The header also covers images, videos and other
  // files that cannot carry a robots meta tag.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default nextConfig;
