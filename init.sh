#!/usr/bin/env bash
set -e
cd "$(dirname "$0")"

# Verify node_modules exist
if [ ! -d "node_modules" ]; then
  echo "Running npm install..."
  npm install
fi

# Verify build works
echo "Running build verification..."
npm run build 2>&1 || echo "BUILD FAILED — fix errors before proceeding"

echo "Environment ready."
