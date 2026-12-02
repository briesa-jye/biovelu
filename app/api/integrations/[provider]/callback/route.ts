import { NextResponse, type NextRequest } from "next/server";
import { appUrl, currentMemberId, exchangeCode, getOAuthProvider, tokenStore } from "@/lib/integrations/server";

/** OAuth redirect target: GET /api/integrations/:provider/callback?code=...&state=... */
export async function GET(req: NextRequest, ctx: RouteContext<"/api/integrations/[provider]/callback">) {
  const { provider } = await ctx.params;
  const back = (q: string) => NextResponse.redirect(`${appUrl()}/dashboard/integrations?${q}`);
  const p = getOAuthProvider(provider);
  if (!p) return back("error=unknown_provider");

  const sp = req.nextUrl.searchParams;
  if (sp.get("error")) return back(`error=denied&provider=${p.id}`);

  const code = sp.get("code");
  const state = sp.get("state");
  const savedState = req.cookies.get(`bv_oauth_state_${p.id}`)?.value;
  if (!code || !state || !savedState || state !== savedState) return back(`error=bad_state&provider=${p.id}`);

  const memberId = await currentMemberId();
  if (!memberId) return back(`error=not_signed_in&provider=${p.id}`);

  try {
    const tokens = await exchangeCode(p, code, req.cookies.get(`bv_oauth_verifier_${p.id}`)?.value);
    await tokenStore.save(memberId, p.id, tokens, p.oauth?.scopes ?? []);
  } catch {
    return back(`error=exchange_failed&provider=${p.id}`);
  }
  const res = back(`connected=${p.id}`);
  res.cookies.delete(`bv_oauth_state_${p.id}`);
  res.cookies.delete(`bv_oauth_verifier_${p.id}`);
  return res;
}
