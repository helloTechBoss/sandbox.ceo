import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';
import { NextRequest, NextResponse } from 'next/server';

const intlMiddleware = createMiddleware(routing);

const BYPASS = [
  '/admin',
  '/techboss',
  '/opengraph-image',
  '/twitter-image',
  '/sitemap.xml',
  '/robots.txt',
  '/llms.txt',
  '/llms-full.txt',
  '/feed.xml',
];

export default function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const host = (request.headers.get('host') || '').toLowerCase();
  const isVercelHost = host.endsWith('.vercel.app');

  const response = BYPASS.some(p => pathname.startsWith(p))
    ? NextResponse.next()
    : intlMiddleware(request);

  if (isVercelHost || pathname.startsWith('/techboss')) {
    response.headers.set('X-Robots-Tag', 'noindex, nofollow');
  }

  return response;
}

export const config = {
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
};
