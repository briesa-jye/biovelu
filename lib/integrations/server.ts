import "server-only";
import { createHash, randomBytes } from "node:crypto";
import { providerById, type Provider } from "./providers";

/** Reads CLIENT_ID / CLIENT_SECRET for a provider from the environment, e.g. WHOOP_CLIENT_ID. */
export function providerCredentials(id: string) {
  const key = id.toUpperCase();
  const clientId = process.env[`${key}_CLIENT_ID`];
  const clientSecret = process.env[`${key}_CLIENT_SECRET`];
  return clientId && clientSecret ? { clientId, clientSecret } : null;
}

export function appUrl() {
  return (process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000").replace(/\/$/, "");
}
export const redirectUri = (id: string) => `${appUrl()}/api/integrations/${id}/callback`;

export function getOAuthProvider(id: string): Provider | null {
  const p = providerById(id);
  return p && p.auth === "oauth" && p.oauth ? p : null;
}

export function newState() {
  return randomBytes(24).toString("base64url");
}
export function newPkce() {
  const verifier = randomBytes(48).toString("base64url");
  const challenge = createHash("sha256").update(verifier).digest("base64url");
  return { verifier, challenge };
}

export function buildAuthorizeUrl(p: Provider, state: string, challenge?: string, scopes?: string[]) {
  const creds = providerCredentials(p.id);
  if (!creds || !p.oauth) return null;
  const url = new URL(p.oauth.authorizeUrl);
  url.searchParams.set("response_type", "code");
  url.searchParams.set("client_id", creds.clientId);
  url.searchParams.set("redirect_uri", redirectUri(p.id));
  url.searchParams.set("state", state);
  const sc = scopes ?? p.oauth.scopes;
  if (sc.length) url.searchParams.set("scope", sc.join(p.oauth.scopeSeparator ?? " "));
  if (p.oauth.pkce && challenge) {
    url.searchParams.set("code_challenge", challenge);
    url.searchParams.set("code_challenge_method", "S256");
  }
  return url.toString();
}

export type Tokens = { accessToken: string; refreshToken?: string; expiresAt?: number; scope?: string; externalUserId?: string };

/** Exchanges an authorization code for tokens. Provider-specific quirks (e.g. Basic auth) can be added here. */
export async function exchangeCode(p: Provider, code: string, verifier?: string): Promise<Tokens> {
  const creds = providerCredentials(p.id);
  if (!creds || !p.oauth) throw new Error(`${p.name} is not configured`);
  const body = new URLSearchParams({ grant_type: "authorization_code", code, redirect_uri: redirectUri(p.id), client_id: creds.clientId, client_secret: creds.clientSecret });
  if (verifier) body.set("code_verifier", verifier);
  const res = await fetch(p.oauth.tokenUrl, { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body, cache: "no-store" });
  if (!res.ok) throw new Error(`Token exchange failed (${res.status})`);
  const j = (await res.json()) as { access_token: string; refresh_token?: string; expires_in?: number; scope?: string; user_id?: string | number };
  return { accessToken: j.access_token, refreshToken: j.refresh_token, expiresAt: j.expires_in ? Date.now() + j.expires_in * 1000 : undefined, scope: j.scope, externalUserId: j.user_id ? String(j.user_id) : undefined };
}

/**
 * Where tokens and connections are stored. Implement this against your database
 * (see docs/INTEGRATIONS.md for the suggested schema), then export it from `tokenStore` below.
 * Tokens must be encrypted at rest and never sent to the browser.
 */
export interface TokenStore {
  save(memberId: string, provider: string, tokens: Tokens, scopes: string[]): Promise<void>;
  remove(memberId: string, provider: string): Promise<void>;
}

export const tokenStore: TokenStore = {
  async save() {
    throw new Error("No database configured yet. Implement TokenStore.save in lib/integrations/server.ts.");
  },
  async remove() {
    throw new Error("No database configured yet. Implement TokenStore.remove in lib/integrations/server.ts.");
  },
};

/** Resolve the signed-in member on the server. Replace once real authentication (and a database) exists. */
export async function currentMemberId(): Promise<string | null> {
  return null;
}
