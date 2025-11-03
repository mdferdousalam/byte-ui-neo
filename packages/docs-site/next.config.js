/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ['@hikmaui/core', '@hikmaui/components'],
  experimental: {
    mdxRs: true,
  },
}

module.exports = nextConfig
