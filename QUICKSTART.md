# M&M Studio - Quick Deployment Guide

## 🚀 Ready-to-Use Commands

### Local Production Build & Test
```bash
# Build and test locally
npm install
npm run build
npm start

# Visit http://localhost:5000 to verify
```

### Automated Deployment Script
```bash
# Make script executable (first time only)
chmod +x scripts/deploy.sh

# Build and test automatically
./scripts/deploy.sh production

# Create deployment package
./scripts/deploy.sh package
```

## 🌐 Platform-Specific Deployment

### Render.com (Recommended)
1. **Connect GitHub repository**
2. **Use existing configuration** (`render.yaml` already created)
3. **Auto-deploy settings**:
   - Build Command: `npm install && npm run build`
   - Start Command: `npm start`
   - Environment: `NODE_ENV=production`

### Railway
1. **Deploy from GitHub**: `railway connect`
2. **Configuration**: Uses `railway.json` (already created)
3. **One-click deploy**: Railway detects Node.js automatically

### Heroku
```bash
# Install Heroku CLI and login
npm install -g heroku

# Create and deploy
heroku create mm-studio-app
git push heroku main

# Set environment
heroku config:set NODE_ENV=production
```

### Vercel
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Production deployment
vercel --prod
```

### Docker (Any Platform)
```bash
# Build image
docker build -t mm-studio .

# Run container
docker run -p 5000:5000 -e NODE_ENV=production mm-studio

# Or use docker-compose
docker-compose up -d
```

## ✅ Verification Checklist

After deployment, verify these endpoints work:
- `GET /` - Main website loads
- `GET /api/health` - Returns `{"status":"ok"}`
- `GET /api/status` - Returns service information

## 🔧 Environment Variables

Set these on your hosting platform:
```bash
NODE_ENV=production
PORT=5000
# DATABASE_URL=postgresql://... (if using database)
```

## 📊 Monitoring

Health check endpoints available:
- `/api/health` - Basic health status
- `/api/status` - Detailed service info

## 🔄 Updates & Rollbacks

Most platforms support:
- **Auto-deploy** from Git commits
- **One-click rollbacks** to previous versions
- **Environment variable** management
- **Log monitoring** and alerts

---

**Ready to deploy!** Choose your preferred platform and use the commands above.