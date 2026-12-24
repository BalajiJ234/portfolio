# Multi-stage build: Node builds the site, nginx serves it.
# Only the second stage ends up in the final image.

# ---------- Stage 1: build ----------
# Node 22 on Alpine Linux (small), same major version as local development.
FROM node:22-alpine AS build
WORKDIR /app

# Copy only the package files first, so Docker can reuse this layer
# (and skip npm ci) when only the source code changes.
COPY package.json package-lock.json ./
RUN npm ci

# Copy the rest of the source and build the static site into /app/dist.
COPY . .
RUN npm run build

# ---------- Stage 2: serve ----------
# Official NGINX image that runs as a non-root user and listens on 8080.
# Pinned to an exact stable version so builds do not change by surprise.
FROM nginxinc/nginx-unprivileged:1.30.6-alpine

# Our server config replaces the default site.
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Only the built files come across from stage 1: no Node, no node_modules,
# no source code in the final image.
COPY --from=build /app/dist /usr/share/nginx/html

# Run as the image's unprivileged "nginx" user (uid 101), never as root.
USER 101

# Documents the port the container listens on.
EXPOSE 8080
