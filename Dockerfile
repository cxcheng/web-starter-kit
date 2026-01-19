FROM nexus-docker.ship.gov.sg/gdssingapore/airbase:node-22-builder AS deps
COPY package.json pnpm-lock.yaml* ./
RUN pnpm i --frozen-lockfile

FROM nexus-docker.ship.gov.sg/gdssingapore/airbase:node-22-builder AS builder
COPY --from=deps /app/node_modules ./node_modules
COPY . .

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

# Environment variables required during `next build`
ARG NEXT_PUBLIC_DIRECTUS_URL
ENV NEXT_PUBLIC_DIRECTUS_URL=${NEXT_PUBLIC_DIRECTUS_URL}
ARG NEXT_PUBLIC_SITE_URL
ENV NEXT_PUBLIC_SITE_URL=${NEXT_PUBLIC_SITE_URL}
ARG OPTICAL_PUBLISHED_URL
ENV OPTICAL_PUBLISHED_URL=${OPTICAL_PUBLISHED_URL}

RUN pnpm run build

FROM nexus-docker.ship.gov.sg/gdssingapore/airbase:node-22
COPY --chown=app:app --from=builder /app/.next/standalone ./
COPY --chown=app:app --from=builder /app/public ./public
COPY --chown=app:app --from=builder /app/.next/static ./.next/static
ENV NODE_ENV=production
CMD ["node", "server.js"]
