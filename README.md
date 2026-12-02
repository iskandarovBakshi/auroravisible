# Aurora Visible

A traveler-focused northern-lights visibility site: one honest score per
destination per night, plus month-by-month odds for trip planning.

## How it works

Score = 10 x darkness x geomagnetic x clear-sky x moonlight, per 3-hour
block of the night; the night's score is its best block. Full write-up
lives on `/methodology`.

Data (all free, keyless):

- NOAA SWPC — Kp 3-day forecast + 27-day outlook
- Open-Meteo — hourly cloud + weather forecast; historical archive
- GFZ Potsdam — Kp record since 1932 (monthly climatology)
- suncalc — sun/moon positions, computed locally

## Commands

```sh
pnpm dev             # dev server
pnpm test            # Vitest unit suite (engine, parsers, odds)
pnpm build           # production build (ISR, 23 static pages)
pnpm build:odds      # regenerate src/data/generated/monthly-odds.json
                     # (downloads ~10y of archive data; cached in .cache/)
```

### End-to-end tests

Playwright runs against a production build in fixture mode so results
never depend on live feeds or the real clock:

```sh
SOURCE_FIXTURES=1 FIXED_NOW='2026-10-11T18:00:00Z' pnpm exec next build
pnpm exec playwright test
```

`SOURCE_FIXTURES=1` makes all fetchers read `tests/fixtures/`;
`FIXED_NOW` pins the clock inside the fixtures' date range. Visual
snapshots live in `tests/e2e/visual.spec.ts-snapshots/`.

## Structure

- `src/lib/score` — the verdict engine (pure functions)
- `src/lib/odds` — monthly climatology math (pure, shared with script)
- `src/lib/sources` — fetchers + tolerant parsers (null on bad feeds)
- `src/lib/forecast.ts` — assembles a destination forecast, degrades
  gracefully when a feed is down
- `src/data/destinations` — one file per destination (coords, Kp
  threshold, viewspots, webcams, tours, FAQ)
- `src/features` — UI by feature; `src/app` — routes

## Deploying (Contabo VPS, Docker)

Next.js `standalone` build in a Docker image (`Dockerfile`), run with
Docker Compose behind Caddy (`deploy/`). Cloudflare stays in front as a
free proxy (DNS + CDN, SSL mode Full strict, Origin Certificate on
Caddy); the firewall only lets Cloudflare's IPs reach 80/443. ISR uses
Next's built-in filesystem cache inside the container.

Every push to `main` runs `.github/workflows/deploy.yml`: build image
(unit tests run in the build) → push to GHCR → ssh to the server →
`docker compose pull && up -d` → health check.

Rollback: re-run the workflow on an older commit, or on the server
`cd /opt/stack/apps/aurora && TAG=<old-sha> docker compose up -d`.

First-time server setup and the cutover from Workers:
[`docs/deploy-contabo.md`](docs/deploy-contabo.md).
