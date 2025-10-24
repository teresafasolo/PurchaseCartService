#!/usr/bin/env sh
set -e

echo "Running build inside container..."
npm run build
echo "Build finished. Output in /mnt/dist"
