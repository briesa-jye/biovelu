# Wearable and app connections

The platform side is built. A database and provider credentials are all that is left to make connections real.

## What exists today

| Piece | Where | State |
| --- | --- | --- |
| Provider catalogue (Whoop, Oura, Garmin, Fitbit, Strava, Apple Health, glucose files) | `lib/integrations/providers.ts` | Done. Confirm every URL and scope against each provider's docs. |
| Connections page, connect wizard, manage drawer, sync log, "which source wins" | `app/dashboard/integrations`, `components/ConnectWizard.tsx` | Done |
| Source banners on Overview, Sleep and Training | `components/SourceBanner.tsx` | Done |
| Client state for connections | `lib/integrations/useConnections.ts` | Uses localStorage. Swap for API calls. |
| OAuth start, callback, disconnect, webhook routes | `app/api/integrations/[provider]/*` | Done, with CSRF `state` and PKCE. Webhook fails closed (501). |
| Token and connection storage | `lib/integrations/server.ts` (`TokenStore`) | **Stub. Implement against your database.** |
| Server-side member identity | `currentMemberId()` in `lib/integrations/server.ts` | **Stub. Return the signed-in member id.** |

Without provider credentials, the wizard runs a clearly labelled **demo mode** (simulated consent screen and import). With credentials, the wizard sends the member to the real provider.

## To go live

1. Set up your database and real authentication, then implement `currentMemberId()`.
2. Implement `TokenStore.save` and `TokenStore.remove` (encrypt tokens at rest, never send them to the browser).
3. Register an app with each provider. Use this redirect URI: `{NEXT_PUBLIC_APP_URL}/api/integrations/<provider>/callback`.
4. Copy `.env.example` to `.env.local` and fill in client ids and secrets.
5. Replace the `useLocal` calls in `useConnections.ts` with calls to API routes that read and write the `connections` table.
6. Build the sync worker (below) and implement the webhook routes.

## Suggested schema (Postgres)

```sql
create table connections (
  id uuid primary key default gen_random_uuid(),
  member_id uuid not null references members(id) on delete cascade,
  provider text not null,
  status text not null default 'connected',      -- connected | syncing | needs_reauth
  scopes text[] not null default '{}',           -- data types the member allowed
  external_user_id text,
  access_token_enc bytea,                        -- encrypted
  refresh_token_enc bytea,                       -- encrypted
  token_expires_at timestamptz,
  connected_at timestamptz not null default now(),
  last_sync_at timestamptz,
  unique (member_id, provider)
);

create table sync_log (
  id bigserial primary key,
  connection_id uuid not null references connections(id) on delete cascade,
  at timestamptz not null default now(),
  ok boolean not null,
  message text not null
);

-- Normalised data from any provider
create table health_records (
  id bigserial primary key,
  member_id uuid not null references members(id) on delete cascade,
  provider text not null,
  data_type text not null,                       -- sleep | recovery | workouts | heart | body | steps | glucose
  recorded_at timestamptz not null,
  payload jsonb not null,
  unique (member_id, provider, data_type, recorded_at)
);

create table source_prefs (
  member_id uuid not null references members(id) on delete cascade,
  data_type text not null,
  provider text not null,
  primary key (member_id, data_type)
);
```

Turn on row-level security so a member can only read their own rows.

## Sync worker

- On connect: back-fill about 30 days, then store the records.
- Ongoing: use the provider's webhook where offered (Whoop, Strava, Oura, Fitbit subscriptions), with a scheduled poll as a fallback.
- Refresh tokens before they expire. If refresh fails, set `status = 'needs_reauth'` (the UI already shows "Reconnect needed").
- Honour `connections.scopes`: skip any data type the member has switched off.
- On disconnect: revoke the token at the provider, delete stored tokens, and delete `health_records` if the member chose "Disconnect and delete data".

## Provider notes

- **Whoop, Oura, Strava, Fitbit:** standard OAuth 2.0 authorisation-code flow. Register an app and use the redirect URI above.
- **Garmin:** needs an approved Garmin Connect developer application before any real data flows. Apply early.
- **Apple Health:** no cloud API. Data is read on the iPhone with HealthKit, so it needs a native iOS app (or a file import) that uploads to your backend.
- **Aggregators (Terra, Junction, Rook):** an alternative that covers many devices, including Apple Health through their mobile SDKs, in one integration. Paid, and the data passes through a third party, so it must be covered in your privacy policy.

## Privacy and compliance

- Explicit consent is captured in the wizard before any connection (checkbox and per-data-type choices). Store the consent timestamp and scopes with the connection.
- Members can change data types, disconnect, or disconnect and delete data at any time.
- Health information is sensitive. Get legal advice on the Australian Privacy Act and the provider terms of each service before launch.
