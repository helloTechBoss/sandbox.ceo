export const dynamic = 'force-static';

const AI_SEARCH_BOTS = [
  'OAI-SearchBot',
  'ChatGPT-User',
  'GPTBot',
  'Claude-SearchBot',
  'ClaudeBot',
  'PerplexityBot',
  'Google-Extended',
  'Applebot-Extended',
];

export async function GET() {
  const blocks = [
    [
      'User-agent: *',
      'Content-Signal: search=yes, ai-input=yes, ai-train=yes',
      'Allow: /',
      'Disallow: /admin/',
      'Disallow: /api/',
    ].join('\n'),
    ...AI_SEARCH_BOTS.map((bot) =>
      [`User-agent: ${bot}`, 'Allow: /', 'Disallow: /admin/', 'Disallow: /api/'].join('\n')
    ),
  ];
  const body = `${blocks.join('\n\n')}\n\nSitemap: https://www.sandbox.ceo/sitemap.xml\n`;
  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=86400, s-maxage=86400',
    },
  });
}
