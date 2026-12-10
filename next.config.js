/** @type {import('next').NextConfig} */

// The site is a single page now; send links to the old sections home instead of a 404.
const retiredPaths = ['/about', '/projects/:path*', '/essays/:path*', '/now', '/contact', '/quotes']

module.exports = {
  reactStrictMode: true,
  experimental: {
    turbopackUseSystemTlsCerts: true,
  },
  async redirects() {
    return retiredPaths.map((source) => ({ source, destination: '/', permanent: false }))
  },
}
