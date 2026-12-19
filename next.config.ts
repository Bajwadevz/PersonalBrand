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
      // www serves the same pages: send every path to the apex first, so old paths take one hop at most there.
      { source: '/:path*', has: [{ type: 'host', value: 'www.bajwaa.dev' }], destination: 'https://bajwaa.dev/:path*', permanent: true },
      { source: '/work-with-me', destination: '/ai-implementation', permanent: true },
      { source: '/services/lead-response', destination: '/solutions/crm-automation', permanent: true },
      { source: '/services/automations', destination: '/solutions/business-process-automation', permanent: true },
      { source: '/services/system-care', destination: '/how-it-works#support', permanent: true },
      { source: '/product', destination: '/ai-implementation', permanent: true },
      { source: '/workflows', destination: '/work', permanent: true },
      { source: '/work/construction-custom-crm-perth', destination: '/work/construction-crm', permanent: true },
      // Site overhaul, 20 December 2026: the old learning programme became the community; the retired demo page goes to the work.
      { source: '/ai-implementation-os', destination: '/community', permanent: true },
      { source: '/demo', destination: '/work', permanent: true },
      // Round 2 (20 December 2026): redirect, never delete, an indexed URL.
      { source: '/tools/readiness-quiz', destination: '/tools/scorecard', permanent: true },
      { source: '/services/websites', destination: '/work', permanent: true },
      { source: '/tools/discovery-question-bank', destination: '/tools', permanent: true },
      { source: '/tools/email-openers', destination: '/tools', permanent: true },
      { source: '/tools/lead-enrichment-script', destination: '/tools', permanent: true },
      { source: '/tools/routing-logic-builder', destination: '/tools', permanent: true },
      // Posts merged into stronger Australian versions.
      { source: '/blog/ai-automation-stack-operators-2025', destination: '/blog/ai-automation-stack-local-service-businesses-2026', permanent: true },
      { source: '/blog/n8n-vs-make-vs-zapier-ai-automation-2025', destination: '/blog/n8n-vs-make-vs-zapier-australia', permanent: true },
      { source: '/blog/why-operators-fail-ai-automation-mindset', destination: '/blog/why-ai-automations-fail', permanent: true },
      // SEO round 3: off-topic sales posts folded into stronger pages.
      { source: '/blog/automate-sales-outreach-ai-playbook', destination: '/blog/clay-vs-apollo-vs-linkedin-sales-nav-ai-outreach', permanent: true },
      { source: '/blog/ai-lead-research-system-make-openai', destination: '/blog/clay-vs-apollo-vs-linkedin-sales-nav-ai-outreach', permanent: true },
      { source: '/blog/ai-automation-for-sales-professionals-a-practical-guide', destination: '/blog/quote-follow-up-automation-tradies', permanent: true },
    ];
  },
  async rewrites() {
    return {
      // Markdown twins for agents (docs/journey/agent-markdown-test.md). beforeFiles so it wins over /blog/[slug].
      beforeFiles: [
        { source: '/blog/:slug([a-z0-9-]+)\\.md', destination: '/agent-md/blog/:slug' },
      ],
    };
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        ],
      },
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
