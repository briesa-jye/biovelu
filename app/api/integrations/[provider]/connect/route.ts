import { NextResponse, type NextRequest } from "next/server";
import { buildAuthorizeUrl, getOAuthProvider, newPkce, newState, providerCredentials } from "@/lib/integrations/server";

/**
 * POST /api/integrations/:provider/connect  { scopes?: string[] }
 * - Returns { configured: false } when no client id/secret is set (the UI then runs its demo flow).
 * - Otherwise stores `state` (and a PKCE verifier) in short-lived httpOnly cookies and returns the provider's authorize URL.
 */
export async function POST(req: NextRequest, ctx: RouteContext<"/api/integrations/[provider]/connect">) {
  const { provider } = await ctx.params;
  const p = getOAuthProvider(provider);
  if (!p) return NextResponse.json({ error: "Unknown or non-OAuth provider" }, { status: 400 });
  if (!providerCredentials(p.id)) return NextResponse.json({ configured: false });

  const state = newState();
  const pkce = p.oauth?.pkce ? newPkce() : null;
  const url = buildAuthorizeUrl(p, state, pkce?.challenge);
  if (!url) return NextResponse.json({ configured: false });

  const res = NextResponse.json({ configured: true, url });
  const opts = { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax" as const, path: "/api/integrations", maxAge: 600 };
  res.cookies.set(`bv_oauth_state_${p.id}`, state, opts);
  if (pkce) res.cookies.set(`bv_oauth_verifier_${p.id}`, pkce.verifier, opts);
  return res;
}
