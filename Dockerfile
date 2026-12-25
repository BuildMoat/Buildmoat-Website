FROM node:22-bookworm-slim

# Chromium renders the public pages to HTML during the build.
# fonts-liberation supplies the Arial/Helvetica equivalents used in og-image.png.
RUN apt-get update \
  && apt-get install -y --no-install-recommends chromium fonts-liberation ca-certificates \
  && rm -rf /var/lib/apt/lists/*

ENV CHROMIUM_PATH=/usr/bin/chromium \
    PUPPETEER_SKIP_DOWNLOAD=1

WORKDIR /app

# Dev dependencies stay in the image: the build needs them, and the production
# server bundle imports vite at startup.
COPY package.json package-lock.json ./
RUN npm ci

COPY . .

# Vite writes these public values into the browser bundle, so they must be
# present at build time. Railway passes service variables to matching ARGs.
ARG VITE_GA_MEASUREMENT_ID
ARG VITE_TURNSTILE_SITE_KEY
ENV VITE_GA_MEASUREMENT_ID=$VITE_GA_MEASUREMENT_ID \
    VITE_TURNSTILE_SITE_KEY=$VITE_TURNSTILE_SITE_KEY

RUN npm run build

USER node

# The server listens on 0.0.0.0 and the PORT Railway provides.
CMD ["npm", "run", "start"]
