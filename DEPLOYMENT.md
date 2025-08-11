# M&M Studio - Deployment Guide

This guide provides step-by-step instructions for building and deploying the M&M Studio website locally and on various hosting platforms.

## Project Structure

```
├── client/           # React frontend (Vite)
├── server/           # Express.js backend (TypeScript)
├── shared/           # Shared types and schemas
├── dist/             # Production build output
│   ├── public/       # Frontend build
│   └── index.js      # Backend build
└── package.json      # Dependencies and scripts
```

## 1. Local Production Build & Run

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Step-by-Step Commands

```bash
# 1. Install dependencies
npm install

# 2. Build the project for production
npm run build

# 3. Start in production mode
npm start
```

### Verification
- Visit `http://localhost:5000` to see the application
- The backend serves both API routes and the built frontend

## 2. Hosting Platform Deployment

### Environment Variables Required

Create these environment variables on your hosting platform:

```bash
NODE_ENV=production
PORT=5000
DATABASE_URL=your_database_connection_string
```

### Platform-Specific Configurations

#### Render.com

1. **Create `render.yaml`** (optional, for infrastructure as code):
```yaml
services:
  - type: web
    name: mm-studio
    env: node
    buildCommand: npm install && npm run build
    startCommand: npm start
    envVars:
      - key: NODE_ENV
        value: production
    plan: free
```

2. **Manual Setup**:
   - Connect GitHub repository
   - Build Command: `npm install && npm run build`
   - Start Command: `npm start`
   - Auto-deploy: enabled

#### Railway

1. **Create `railway.json`**:
```json
{
  "$schema": "https://railway.app/railway.schema.json",
  "build": {
    "builder": "NIXPACKS",
    "buildCommand": "npm install && npm run build"
  },
  "deploy": {
    "startCommand": "npm start",
    "restartPolicyType": "ON_FAILURE",
    "restartPolicyMaxRetries": 10
  }
}
```

#### Heroku

1. **Create `Procfile`**:
```
web: npm start
```

2. **Create `.slugignore`**:
```
client/
server/
*.md
.git/
.gitignore
tsconfig.json
vite.config.ts
```

#### Vercel

1. **Create `vercel.json`**:
```json
{
  "version": 2,
  "builds": [
    {
      "src": "dist/index.js",
      "use": "@vercel/node"
    }
  ],
  "routes": [
    {
      "src": "/api/(.*)",
      "dest": "dist/index.js"
    },
    {
      "src": "/(.*)",
      "dest": "dist/index.js"
    }
  ],
  "installCommand": "npm install",
  "buildCommand": "npm run build"
}
```

### Universal Deployment Steps

1. **Fork/Clone repository** to your Git provider
2. **Create new project** on hosting platform
3. **Connect repository** to the platform
4. **Set environment variables**:
   - `NODE_ENV=production`
   - `PORT=5000` (if required)
   - Any database connection strings
5. **Configure build settings**:
   - Build Command: `npm install && npm run build`
   - Start Command: `npm start`
   - Node Version: 18+ or latest LTS
6. **Deploy** and verify

## 3. Production Optimizations

### Build Script Improvements

The current build script is optimized for production:
```json
{
  "build": "vite build && esbuild server/index.ts --platform=node --packages=external --bundle --format=esm --outdir=dist"
}
```

### Performance Features
- ✅ Static file serving in production
- ✅ Frontend build optimization with Vite
- ✅ Backend bundling with esbuild
- ✅ Express.js middleware for logging and error handling
- ✅ Environment-based configuration

### Security Features
- ✅ Express.json() with body parsing
- ✅ URL encoding support
- ✅ Error handling middleware
- ✅ Host binding to 0.0.0.0 for containers

## 4. Database Configuration

If using a database, ensure environment variables are set:

```bash
# For PostgreSQL (recommended for production)
DATABASE_URL="postgresql://user:password@host:port/database"

# For development (if using local DB)
DB_HOST=localhost
DB_PORT=5432
DB_NAME=mm_studio
DB_USER=your_user
DB_PASSWORD=your_password
```

## 5. Custom Domain Setup

After deployment:

1. **Get deployment URL** from your hosting platform
2. **Configure custom domain** in platform dashboard
3. **Update DNS records** to point to platform
4. **Enable SSL/TLS** (usually automatic)

## 6. Monitoring & Maintenance

### Health Check Endpoint

Add to `server/routes.ts`:
```typescript
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});
```

### Log Monitoring
- Monitor application logs in platform dashboard
- Set up alerts for errors or downtime
- Configure automatic restarts on failure

## 7. Common Issues & Solutions

### Build Failures
- Ensure Node.js version compatibility (18+)
- Check dependency versions in package.json
- Verify environment variables are set

### Runtime Errors
- Check server logs for detailed error messages
- Verify static file paths in production
- Ensure database connections are working

### Performance Issues
- Enable gzip compression
- Configure CDN for static assets
- Optimize database queries
- Monitor memory usage

## 8. Rollback Strategy

In case of deployment issues:

```bash
# Revert to previous commit
git revert HEAD
git push origin main

# Or rollback directly in platform dashboard
# Most platforms support one-click rollbacks
```

This guide ensures smooth deployment and operation of the M&M Studio website across different hosting environments.