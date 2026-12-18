import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: { root: __dirname },
  async redirects() {
    return [
      {
        source: "/skills/openbot-agent-manager",
        destination: "/repos/openbot-agent-manager",
        permanent: true,
      },
      {
        source: "/skills/folderbot",
        destination: "/repos/folderbot",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
