/**
 * Next.js 16 Proxy Function for Protected Routes
 *
 * This proxy function (formerly middleware in Next.js 15) protects routes that require
 * authentication and prevents CSRF attacks. It checks for a valid JWT token and redirects
 * unauthenticated users to the login page. It also validates CSRF tokens for state-changing
 * requests (POST, PUT, PATCH, DELETE).
 *
 * NOTE: Next.js proxy functions run on the server (Node.js runtime), which doesn't have access to
 * localStorage. This proxy validates token expiration and handles route protection.
 *
 * Next.js 16 Changes:
 * - Renamed from `middleware` to `proxy` per Next.js 16 specification
 * - Added error handling wrapper for better resilience — it fails closed on
 *   protected routes (redirect to /login) so an unexpected error can never turn
 *   into an unauthenticated page view
 * - Maintains all CSRF and JWT validation logic
 */

import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { decodeJwt } from 'jose';
import { validateCsrfToken, setCsrfToken } from '@/lib/security/csrf';

/**
 * HTTP methods that change state and require CSRF protection
 */
const STATE_CHANGING_METHODS = ['POST', 'PUT', 'PATCH', 'DELETE'];

/**
 * Routes exempt from CSRF validation (webhooks, health checks, etc.)
 */
const CSRF_EXEMPT_ROUTES = ['/api/health', '/api/webhooks', '/api/readiness'];

/**
 * Protected route patterns
 * These routes require authentication
 */
const PROTECTED_ROUTES = [
  '/dashboard',
  '/articles',
  '/sources',
  '/subscribers',
  '/access-logs',
  '/viewers',
];

/**
 * The only protected route a `viewer` role may reach (D-27 (3)).
 * Everything else redirects to it; the backend independently returns 403
 * on every other API, so this is UX, not the security boundary.
 */
const VIEWER_HOME = '/sources';

/**
 * Check if a path matches any of the protected routes
 */
function isProtectedRoute(pathname: string): boolean {
  return PROTECTED_ROUTES.some((route) => pathname.startsWith(route));
}

/**
 * Check if a route is exempt from CSRF validation
 */
function isCsrfExempt(pathname: string): boolean {
  return CSRF_EXEMPT_ROUTES.some((route) => pathname.startsWith(route));
}

/**
 * Validate JWT token by checking its expiration
 * Returns true if token is valid (not expired), false otherwise
 *
 * NOTE: This only checks expiration, not signature verification.
 * Full signature verification requires the secret key, which is on the backend.
 * The backend will perform full validation when the token is used for API calls.
 *
 * @param token - JWT token string
 * @returns true if token is valid and not expired
 */
function isTokenValid(token: string): boolean {
  try {
    const payload = decodeJwt(token);

    // Check if token has an expiration claim
    if (!payload.exp) {
      // No expiration claim - consider valid (backend will verify)
      return true;
    }

    // Check if token has expired
    // exp is in seconds, Date.now() is in milliseconds
    const expirationTime = payload.exp * 1000;
    const currentTime = Date.now();

    // Add a 30-second buffer to account for clock skew
    const bufferMs = 30 * 1000;

    return currentTime < expirationTime + bufferMs;
  } catch {
    // Invalid token format
    return false;
  }
}

/**
 * Read the `role` claim from the JWT (D-27): 'admin' | 'viewer'.
 *
 * Like isTokenValid, this only decodes — no signature check. A forged role
 * can at most change which pages the proxy serves; every API call is
 * re-authorized by the backend. Tokens without a role claim (pre-D-27) are
 * treated as before (admin-shaped routing; the backend still decides).
 *
 * @param token - JWT token string
 * @returns the role claim, or null when absent/unreadable
 */
function getTokenRole(token: string): string | null {
  try {
    const { role } = decodeJwt(token);
    return typeof role === 'string' ? role : null;
  } catch {
    return null;
  }
}

/**
 * Resolve the post-login destination from the `redirect` query parameter.
 *
 * Only paths inside this site are accepted; anything else falls back to
 * /dashboard. The value is judged after URL resolution, because the URL parser
 * rewrites backslashes, control characters and dot segments.
 *
 * @param redirectParam - raw `redirect` value (normally a pathname set by this proxy)
 * @param requestUrl - URL of the current request
 * @returns a same-origin URL that is never /login itself
 */
function resolveLoginRedirect(redirectParam: string | null, requestUrl: string): URL {
  const fallback = new URL('/dashboard', requestUrl);
  if (!redirectParam?.startsWith('/')) {
    return fallback;
  }

  let target: URL;
  try {
    target = new URL(redirectParam, requestUrl);
  } catch {
    return fallback;
  }

  const { origin } = fallback;
  // Next.js strips the origin from same-origin Location headers, so what follows
  // it must be a plain path: no credentials, and no leading `//`, which a browser
  // would read as another host.
  const isInternalPath =
    target.origin === origin &&
    target.href.startsWith(`${origin}/`) &&
    !target.pathname.startsWith('//');
  // Going back to /login would only bounce through this redirect again.
  const isLoginPage = /^\/login\/*$/.test(target.pathname);

  return isInternalPath && !isLoginPage ? target : fallback;
}

/**
 * Next.js 16 Proxy Function
 *
 * Handles authentication, CSRF protection, and route access control.
 * Wraps main logic in try-catch for enhanced error resilience.
 *
 * @param request - Next.js request object
 * @returns Next.js response (redirect or continue)
 */
export function proxy(request: NextRequest) {
  try {
    const { pathname } = request.nextUrl;
    const method = request.method;

    // Phase 1: CSRF Validation for state-changing requests
    // This runs BEFORE authentication checks
    if (STATE_CHANGING_METHODS.includes(method) && !isCsrfExempt(pathname)) {
      const isValidCsrf = validateCsrfToken(request);
      if (!isValidCsrf) {
        return NextResponse.json(
          {
            error: 'CSRF token validation failed',
            message: 'Your request could not be verified. Please refresh the page and try again.',
          },
          { status: 403 }
        );
      }
    }

    // Phase 2: Authentication check
    // Check for auth token in cookies (set by client-side after login)
    const token = request.cookies.get('catchup_feed_auth_token')?.value;
    const hasValidToken = token ? isTokenValid(token) : false;

    // Protected routes: redirect to /login if no valid token
    if (isProtectedRoute(pathname) && !hasValidToken) {
      const loginUrl = new URL('/login', request.url);
      // Add redirect parameter to return to original destination after login
      loginUrl.searchParams.set('redirect', pathname);

      // Clear expired token from cookies
      const response = NextResponse.redirect(loginUrl);
      if (token && !hasValidToken) {
        response.cookies.delete('catchup_feed_auth_token');
      }
      return response;
    }

    // Viewer role (D-27 (3)): the only protected route a viewer may open is
    // /sources. Redirect everything else there server-side — hiding links in
    // the UI alone is not an acceptable guarantee. The match is
    // boundary-aware (exact or a `/`-separated child) so future sibling
    // routes like `/sources-admin` do not slip through.
    const isViewer = hasValidToken && token ? getTokenRole(token) === 'viewer' : false;
    const isViewerAllowedPath = pathname === VIEWER_HOME || pathname.startsWith(`${VIEWER_HOME}/`);
    if (isViewer && isProtectedRoute(pathname) && !isViewerAllowedPath) {
      return NextResponse.redirect(new URL(VIEWER_HOME, request.url));
    }

    // Login page: redirect to /dashboard (viewers: /sources) if already
    // authenticated with valid token
    if (pathname === '/login' && hasValidToken) {
      if (isViewer) {
        return NextResponse.redirect(new URL(VIEWER_HOME, request.url));
      }
      // Check if there's a redirect parameter
      const redirectParam = request.nextUrl.searchParams.get('redirect');
      return NextResponse.redirect(resolveLoginRedirect(redirectParam, request.url));
    }

    // Phase 3: Set CSRF token for authenticated users and login page
    const response = NextResponse.next();

    // Set CSRF token for authenticated users or login page visitors
    if (hasValidToken || pathname === '/login') {
      setCsrfToken(response);
    }

    return response;
  } catch (error) {
    // Fail closed on protected routes.
    //
    // ルート保護は proxy の責務(README / CLAUDE.md)であり、例外時に
    // NextResponse.next() を返すと保護ルートがそのまま素通しになる。認証判定に
    // 使う isTokenValid / getTokenRole はいずれも内部で例外を吸収しており今の
    // コードに到達経路は無いが、最終防衛線が fail-open のままだと proxy に処理を
    // 足したときに危険な側へ倒れる。保護ルートは未認証として /login へ送り、
    // 公開ルートだけ素通しを許す(アプリ全体が proxy の不具合で止まらない、という
    // 元の意図はここで保つ)。
    console.error('[Proxy Error]', error);

    const { pathname } = request.nextUrl;
    if (isProtectedRoute(pathname)) {
      const loginUrl = new URL('/login', request.url);
      loginUrl.searchParams.set('redirect', pathname);
      return NextResponse.redirect(loginUrl);
    }

    return NextResponse.next();
  }
}

/**
 * Matcher configuration
 * Specifies which routes this proxy function should run on
 */
export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization)
     * - favicon.ico (favicon)
     * - image files (svg, png, jpg, jpeg, gif, webp)
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
