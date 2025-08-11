#!/bin/bash

# M&M Studio Deployment Script
# Usage: ./scripts/deploy.sh [environment]
# Example: ./scripts/deploy.sh production

set -e

ENVIRONMENT=${1:-production}

echo "🚀 Starting deployment for $ENVIRONMENT environment..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Step 1: Clean previous builds
echo -e "${YELLOW}🧹 Cleaning previous builds...${NC}"
rm -rf dist/
mkdir -p dist/

# Step 2: Install dependencies
echo -e "${YELLOW}📦 Installing dependencies...${NC}"
npm ci --silent

# Step 3: Type checking
echo -e "${YELLOW}🔍 Type checking...${NC}"
npm run check

# Step 4: Build frontend
echo -e "${YELLOW}🏗️  Building frontend...${NC}"
vite build

# Step 5: Build backend
echo -e "${YELLOW}⚙️  Building backend...${NC}"
esbuild server/index.ts --platform=node --packages=external --bundle --format=esm --outdir=dist --minify

# Step 6: Verify build
echo -e "${YELLOW}✅ Verifying build...${NC}"
if [ ! -f "dist/index.js" ]; then
  echo -e "${RED}❌ Backend build failed: dist/index.js not found${NC}"
  exit 1
fi

if [ ! -d "dist/public" ]; then
  echo -e "${RED}❌ Frontend build failed: dist/public not found${NC}"
  exit 1
fi

# Step 7: Test production build
echo -e "${YELLOW}🧪 Testing production build...${NC}"
export NODE_ENV=production
export PORT=3001

# Start server in background
node dist/index.js &
SERVER_PID=$!

# Wait for server to start
sleep 5

# Test health endpoint
if curl -f http://localhost:3001/api/health > /dev/null 2>&1; then
  echo -e "${GREEN}✅ Health check passed${NC}"
else
  echo -e "${RED}❌ Health check failed${NC}"
  kill $SERVER_PID 2>/dev/null || true
  exit 1
fi

# Kill test server
kill $SERVER_PID 2>/dev/null || true

echo -e "${GREEN}🎉 Deployment build completed successfully!${NC}"
echo -e "${GREEN}📁 Build artifacts are in the dist/ directory${NC}"
echo -e "${GREEN}🚀 Ready to deploy to hosting platform${NC}"

# Optional: Create deployment package
if [ "$ENVIRONMENT" = "package" ]; then
  echo -e "${YELLOW}📦 Creating deployment package...${NC}"
  tar -czf mm-studio-deploy.tar.gz dist/ package.json package-lock.json
  echo -e "${GREEN}📦 Deployment package created: mm-studio-deploy.tar.gz${NC}"
fi