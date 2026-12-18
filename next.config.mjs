import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  outputFileTracingRoot: __dirname,
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "marvelous-darkorchid-hippopotamus-97.hostingersite.com",
        pathname: "/cms/**",
      },
    ],
  },
};

export default nextConfig;
