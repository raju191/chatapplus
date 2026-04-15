import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ['192.168.1.2', '192.168.0.*', '10.0.0.*', '172.16.*.*'],
};

export default nextConfig;
