# ---- Build Stage ----
# FROM node:20-alpine AS builder
# WORKDIR /app
# COPY package.json pnpm-lock.yaml ./
# RUN npm install -g pnpm && pnpm install --frozen-lockfile
# COPY . .
# RUN pnpm build

# # ---- Production Stage ----
# FROM node:20-alpine AS runner
# WORKDIR /app
# ENV NODE_ENV=production
# COPY --from=builder /app/.next ./.next
# COPY --from=builder /app/public ./public
# COPY --from=builder /app/package.json ./package.json
# COPY --from=builder /app/node_modules ./node_modules
# COPY --from=builder /app/next.config.* ./
# COPY --from=builder /app/tsconfig.json ./

# EXPOSE 3000
# CMD ["pnpm", "start"]
# ---- Build Stage ----
# ---- Build Stage ----
FROM node:20-alpine AS builder
WORKDIR /app
# Enable Corepack and make sure pnpm is activated
RUN corepack enable && corepack prepare pnpm@latest --activate
COPY package.json pnpm-lock.yaml ./
# Install all dependencies (including dev) for building
RUN pnpm install --frozen-lockfile
COPY . .
# Build the Next.js app
RUN pnpm build

# ---- Production Stage ----
FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
# Enable Corepack and make pnpm available in this stage as well
RUN corepack enable && corepack prepare pnpm@latest --activate

# Copy built artifacts and production node_modules from the builder
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json

EXPOSE 3000
CMD ["pnpm", "start"]