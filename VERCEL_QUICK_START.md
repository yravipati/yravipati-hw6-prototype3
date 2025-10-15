# 🚀 Vercel Deployment - Quick Start

## One-Command Deploy

### Method 1: Vercel CLI (Fastest)

```bash
# Install Vercel CLI globally
npm install -g vercel

# Login
vercel login

# Deploy (first time - creates project)
vercel

# Deploy to production
vercel --prod
```

**Done!** Your app is live at `https://your-project.vercel.app`

---

### Method 2: GitHub → Vercel (Easiest)

1. **Push to GitHub:**
```bash
git init
git add .
git commit -m "Deploy to Vercel"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

2. **Import to Vercel:**
   - Go to [vercel.com/new](https://vercel.com/new)
   - Click "Import Git Repository"
   - Select your repo
   - Click "Deploy"

**Done!** Vercel auto-deploys on every push to `main`

---

## What's Different from Local?

### ✅ Works Out of the Box
- Frontend (React + Fluent UI)
- All API endpoints
- CORS configured
- Auto HTTPS
- Global CDN

### ⚠️ Important Differences

**Database:**
- Local: SQLite (file-based)
- Vercel: In-memory (demo mode)
- **For production:** Add Vercel Postgres (see below)

**Environment:**
- Local: Long-running server
- Vercel: Serverless functions (auto-scale)

---

## Test Your Deployment

```bash
# Replace YOUR_URL with your Vercel URL
export VERCEL_URL="https://your-project.vercel.app"

# Test frontend
curl $VERCEL_URL

# Test API
curl $VERCEL_URL/api/health

# Test profile creation
curl -X POST $VERCEL_URL/api/user/profile \
  -H "Content-Type: application/json" \
  -d '{
    "careerInterests": ["Tech - Software Engineering"],
    "skills": ["Python"],
    "classYear": "Junior",
    "primaryGoals": ["Internship"]
  }'
```

---

## Add Database (Optional)

### Option 1: Vercel Postgres (Recommended)

```bash
# Create database
vercel postgres create

# Link to project
vercel link

# Add environment variables (auto-configured)
vercel env pull
```

### Option 2: Supabase (Free Alternative)

1. Create account at [supabase.com](https://supabase.com)
2. Create new project
3. Copy connection string
4. Add to Vercel:
   ```bash
   vercel env add POSTGRES_URL
   ```

---

## Continuous Deployment

Once connected to Git:

```bash
# Make changes
git add .
git commit -m "Update feature"
git push

# ✨ Vercel automatically deploys!
```

**Every push:**
- ✅ Builds automatically
- ✅ Runs on preview URL
- ✅ Merges to main = production deploy

---

## Common Issues & Fixes

### Issue: Build fails
**Fix:** Check build logs in Vercel dashboard

### Issue: API not working
**Fix:** Ensure `api/` directory is in root (not in `backend/`)

### Issue: 404 on routes
**Fix:** `vercel.json` is configured (already done ✓)

### Issue: CORS errors
**Fix:** CORS headers already added in API functions ✓

---

## Project Structure (Vercel)

```
your-repo/
├── api/                    ← Serverless functions
│   ├── health.js
│   ├── profiles.js
│   ├── options/
│   └── user/
├── frontend/               ← React app
│   └── dist/              ← Build output
├── vercel.json            ← Config ✓
└── package.json           ← Build command ✓
```

**Backend not deployed:**
- `backend/` folder is ignored (see `.vercelignore`)
- Only used for local development
- Replaced by `api/` serverless functions

---

## URLs After Deployment

```
Production:  https://your-project.vercel.app
Preview:     https://your-project-git-branch.vercel.app
Local:       http://localhost:5173 (dev only)
```

---

## Environment Variables

### Local Development
Use `.env` file (already ignored by git)

### Vercel Deployment
Add via dashboard or CLI:

```bash
# Via CLI
vercel env add POSTGRES_URL

# Via Dashboard
Settings → Environment Variables → Add
```

---

## Monitoring

### View Logs
```bash
vercel logs your-project.vercel.app
```

### Dashboard Analytics
- Real-time function invocations
- Build times
- Error rates
- Traffic analytics

---

## Cost

### Free Tier (Perfect for This)
- ✅ 100 GB bandwidth/month
- ✅ 100 GB-hours function execution
- ✅ 6,000 build minutes
- ✅ Unlimited projects
- ✅ Automatic HTTPS
- ✅ Preview deployments

**This prototype:** Well within free tier! 🎉

---

## Full Documentation

For detailed deployment guide, see:
- **[DEPLOYMENT.md](DEPLOYMENT.md)** - Complete guide
- **[Vercel Docs](https://vercel.com/docs)** - Official docs

---

## Quick Commands

```bash
# Local development (with backend)
npm run dev

# Local development (Vercel mode)
vercel dev

# Deploy to preview
vercel

# Deploy to production
vercel --prod

# View logs
vercel logs

# Pull env variables
vercel env pull

# Open dashboard
vercel dashboard
```

---

## 🎉 You're Done!

Your Eventus prototype is now:
- ✅ Vercel-compatible
- ✅ Auto-deploying from Git
- ✅ Running on global CDN
- ✅ Serverless and scalable
- ✅ Free tier friendly

**Next:** Push to GitHub and deploy! 🚀

