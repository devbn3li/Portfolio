// What the pages may load, and from where. Everything is served from this
// origin; the inline scripts are the theme script, the structured data and
// the framework's own payload, which a static page cannot give nonces to.
// The two cloudflareinsights hosts are Cloudflare's own page analytics, in
// case it is switched on for the domain.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' https://static.cloudflareinsights.com${
    process.env.NODE_ENV === 'production' ? '' : " 'unsafe-eval'"
  }`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self' https://cloudflareinsights.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  // Only the site itself may put its pages in a frame.
  "frame-ancestors 'self'",
].join('; ');

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,

  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    imageSizes: [16, 32, 48, 64, 96, 128, 256],
  },

  compiler: {
    // Remove console.logs in production
    removeConsole: process.env.NODE_ENV === 'production',
  },

  // The CV page and its PDF were removed; send old links to the homepage.
  // Temporary (307) on purpose, so a future CV can reuse the path.
  async redirects() {
    return [
      { source: '/cv', destination: '/', permanent: false },
      { source: '/Mohamed-Ali-Hussein-CV.pdf', destination: '/', permanent: false },
    ];
  },

  // Security headers for every page. Long-lived caching of the hashed build
  // files is set in public/_headers: on Cloudflare those files are served
  // before this config is ever consulted.
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'Content-Security-Policy', value: csp },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ];
  },
};

export default nextConfig;
