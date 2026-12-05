import { hubOAuth, type OAuthEnv } from './oauth';

export { PairStore } from './pair-store';

// Single MCP endpoint: /mcp is OAuth 2.1 protected and backed by live GitHub content.
const OAUTH_PATHS = new Set(['/mcp', '/authorize', '/callback', '/phone', '/phone/start']);

export default {
  async fetch(request: Request, env: OAuthEnv & { ENABLE_OAUTH?: string }, ctx: ExecutionContext): Promise<Response> {
    const pathname = new URL(request.url).pathname;
    if (pathname === '/health') {
      return Response.json({ ok: true, version: '0.6.0', oauthEnabled: env.ENABLE_OAUTH === 'true' });
    }
    const isOAuthRoute = OAUTH_PATHS.has(pathname) || pathname.startsWith('/oauth/') || pathname.startsWith('/.well-known/');
    if (!isOAuthRoute) return new Response('Not Found', { status: 404 });
    if (env.ENABLE_OAUTH !== 'true') return new Response('OAuth setup pending', { status: 503 });
    return hubOAuth.fetch(request, env as any, ctx);
  }
} satisfies ExportedHandler<OAuthEnv & { ENABLE_OAUTH?: string }>;
