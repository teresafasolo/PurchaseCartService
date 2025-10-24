#!/usr/bin/env sh
set -e

echo "Running tests inside container..."
npm test -- --ci --reporters=default
