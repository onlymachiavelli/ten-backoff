import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  eslint: {
    ignoreDuringBuilds: true, // ✅ Correct for TypeScript
  },
}

export default nextConfig
