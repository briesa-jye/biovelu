import { NextResponse, type NextRequest } from "next/server";
import { currentMemberId, tokenStore } from "@/lib/integrations/server";

/**
 * POST /api/integrations/:provider/disconnect  { deleteData?: boolean }
 * TODO when a database exists: revoke the token at the provider, delete stored tokens, and (if deleteData) delete imported records.
 */
export async function POST(req: NextRequest, ctx: RouteContext<"/api/integrations/[provider]/disconnect">) {
  const { provider } = await ctx.params;
  const memberId = await currentMemberId();
  if (!memberId) return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  await tokenStore.remove(memberId, provider);
  return NextResponse.json({ ok: true });
}
