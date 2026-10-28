#!/bin/bash
set -e
pnpm install --frozen-lockfile --prefer-offline
pnpm run db:push
