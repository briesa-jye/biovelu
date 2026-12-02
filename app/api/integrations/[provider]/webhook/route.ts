import { NextResponse, type NextRequest } from "next/server";

/**
 * Provider webhooks (new data available). Intentionally fails closed until signature verification and a job queue exist.
 * Implement per provider: verify the signature header with the provider's secret, then enqueue a sync for the member.
 */
export async function POST(_req: NextRequest, ctx: RouteContext<"/api/integrations/[provider]/webhook">) {
  const { provider } = await ctx.params;
  return NextResponse.json({ error: `Webhook for ${provider} is not implemented yet` }, { status: 501 });
}
