

// middleware.ts
import { NextRequest, NextResponse } from 'next/server';

export function middleware(request: NextRequest) {
  // Set initial cookie if not present
  if (!request.cookies.has('NEXT_LOCALE')) {
    const response = NextResponse.next();
    response.cookies.set('NEXT_LOCALE', 'en', {
      path: '/',
      maxAge: 365 * 24 * 60 * 60,
      sameSite: 'lax',
    });
    return response;
  }
  
  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next|static|public|favicon.ico).*)'],
};