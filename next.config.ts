import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  serverExternalPackages: ['@vercel/postgres', 'drizzle-orm'],
}

export default nextConfig
