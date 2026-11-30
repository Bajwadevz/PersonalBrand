import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  compress: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 60,
    qualities: [75, 85, 95, 100],
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com', pathname: '/**' },
      { protocol: 'https', hostname: 'randomuser.me', pathname: '/**' },
      { protocol: 'https', hostname: 'upload.wikimedia.org', pathname: '/**' },
      { protocol: 'https', hostname: 'avatars.githubusercontent.com', pathname: '/**' },
      { protocol: 'https', hostname: 'www.gstatic.com', pathname: '/**' },
      { protocol: 'https', hostname: 'github.githubassets.com', pathname: '/**' },
      { protocol: 'https', hostname: 'assets.vercel.com', pathname: '/**' },
      { protocol: 'https', hostname: 'cdn.simpleicons.org', pathname: '/**' },
      { protocol: 'https', hostname: 'img.logo.dev', pathname: '/**' },
    ],
  },
  async redirects() {
    return [
      { source: '/work-with-me', destination: '/ai-implementation', permanent: true },
      { source: '/services/lead-response', destination: '/solutions/crm-automation', permanent: true },
      { source: '/services/automations', destination: '/solutions/business-process-automation', permanent: true },
      { source: '/services/system-care', destination: '/how-it-works', permanent: true },
      { source: '/product', destination: '/ai-implementation-os', permanent: true },
      { source: '/work/construction-custom-crm-perth', destination: '/work/construction-crm', permanent: true },
      // Posts merged into stronger Australian versions.
      { source: '/blog/ai-automation-stack-operators-2025', destination: '/blog/ai-automation-stack-local-service-businesses-2026', permanent: true },
      { source: '/blog/n8n-vs-make-vs-zapier-ai-automation-2025', destination: '/blog/n8n-vs-make-vs-zapier-australia', permanent: true },
      { source: '/blog/why-operators-fail-ai-automation-mindset', destination: '/blog/why-ai-automations-fail', permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: '/:all*(png|jpg|jpeg|svg|webp|avif)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          }
        ],
      },
    ];
  }
};

export default nextConfig;
