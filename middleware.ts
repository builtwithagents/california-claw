import { NextResponse, type NextRequest } from 'next/server'
import { isReleased } from '@/lib/releases'

/**
 * Holds back pages whose release date has not come (lib/releases.ts). The
 * redirect is temporary and uncached, so a page opens the moment it is due.
 */
export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl
  if (isReleased(pathname)) return NextResponse.next()

  const section = pathname.startsWith('/blog/') ? '/blog' : '/free-claw-machine'
  const res = NextResponse.redirect(new URL(section, req.url), 307)
  res.headers.set('Cache-Control', 'no-store')
  return res
}

export const config = {
  matcher: ['/blog/:slug', '/free-claw-machine/:venue'],
}
