import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    // Next 16 defaults to [75]; the hero is worth a little more.
    qualities: [75, 85],
  },
}

export default nextConfig
