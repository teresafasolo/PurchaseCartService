#!/usr/bin/env sh
set -e

# Start the service on the required port 9090
PORT=9090

echo "Starting Purchase Cart Service on 0.0.0.0:${PORT}"

# Ensure build exists; if not, run build script
if [ ! -d "/mnt/dist" ]; then
  echo "No build found, running build script..."
  /mnt/scripts/build.sh
fi

node /mnt/dist/index.js
