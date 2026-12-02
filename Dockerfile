# syntax=docker/dockerfile:1
# Production image: Next.js standalone server. Built by
# .github/workflows/deploy.yml and run by deploy/compose.yml.

FROM node:24-slim AS deps
WORKDIR /app
# pnpm version comes from package.json "packageManager".
RUN corepack enable
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN --mount=type=cache,id=pnpm,target=/root/.local/share/pnpm/store \
    pnpm install --frozen-lockfile

FROM node:24-slim AS build
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
RUN corepack enable
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN pnpm test
# Prerender fetches the live feeds; the Open-Meteo key is optional.
RUN --mount=type=secret,id=open_meteo_api_key \
    OPEN_METEO_API_KEY="$(cat /run/secrets/open_meteo_api_key 2>/dev/null || true)" \
    pnpm exec next build

FROM node:24-slim AS runner
WORKDIR /app
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    # Must stay 0.0.0.0: with 127.0.0.1 the standalone server treats the
    # locale rewrite in src/middleware.ts as external and 500s.
    HOSTNAME=0.0.0.0 \
    PORT=3000
COPY --from=build --chown=node:node /app/.next/standalone ./
COPY --from=build --chown=node:node /app/.next/static ./.next/static
COPY --from=build --chown=node:node /app/public ./public
USER node
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:3000/robots.txt').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"
CMD ["node", "server.js"]
