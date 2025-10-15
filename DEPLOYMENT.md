# Vercel Deployment Guide

## 🚀 Deploy to Vercel in 3 Steps

### Prerequisites
- GitHub/GitLab/Bitbucket account
- Vercel account (free tier works great)
- Git repository with this project

---

## Step 1: Prepare Your Repository

### Push to Git (if not already done)

```bash
# Initialize git repository
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - Eventus onboarding prototype"

# Add remote (replace with your repo URL)
git remote add origin https://github.com/yourusername/eventus-onboarding.git

# Push
git push -u origin main
```

---

## Step 2: Connect to Vercel

### Option A: Using Vercel CLI (Recommended)

1. **Install Vercel CLI:**
```bash
npm install -g vercel
```

2. **Login to Vercel:**
```bash
vercel login
```

3. **Deploy:**
```bash
vercel
```

Follow the prompts:
- **Set up and deploy?** Yes
- **Which scope?** Select your account
- **Link to existing project?** No
- **Project name?** eventus-onboarding (or your choice)
- **Directory?** `./` (root)
- **Override settings?** No

4. **Deploy to Production:**
```bash
vercel --prod
```

### Option B: Using Vercel Dashboard

1. **Go to [vercel.com](https://vercel.com)**
2. **Click "Add New Project"**
3. **Import your Git repository**
4. **Configure project:**
   - **Framework Preset:** Vite
   - **Root Directory:** `./`
   - **Build Command:** `cd frontend && npm install && npm run build`
   - **Output Directory:** `frontend/dist`
5. **Click "Deploy"**

---

## Step 3: Configure Environment Variables (Optional)

If you're using a database:

1. **In Vercel Dashboard:**
   - Go to your project
   - Click "Settings" → "Environment Variables"
   
2. **Add variables:**
   ```
   POSTGRES_URL=your-connection-string
   POSTGRES_PRISMA_URL=your-prisma-url
   ```

3. **Redeploy:**
   ```bash
   vercel --prod
   ```

---

## 📋 What's Deployed

### Frontend (React + Fluent UI)
- Deployed to: `https://your-project.vercel.app`
- Static assets served from CDN
- Automatic HTTPS
- Global edge network

### Backend (Serverless Functions)
- API endpoints at: `https://your-project.vercel.app/api/*`
- Serverless functions in `api/` directory
- Auto-scaling
- 10-second timeout (configurable)

### API Endpoints Available

```
GET  /api/health
GET  /api/options/career-interests
GET  /api/options/skills
POST /api/user/profile
GET  /api/user/profile?id={userId}
GET  /api/profiles
```

---

## 🗄️ Database Options

### Current Setup (Demo)
- **In-memory storage** - Data lost on function restart
- **Good for:** Demos, prototyping
- **Not good for:** Production use

### Recommended for Production

#### Option 1: Vercel Postgres (Recommended)
```bash
# Install Vercel Postgres
vercel postgres create

# Install SDK
npm install @vercel/postgres

# Update api functions to use Vercel Postgres
```

**Benefits:**
- Seamless integration
- Auto-scaling
- Managed backups
- Free tier available

[Vercel Postgres Docs](https://vercel.com/docs/storage/vercel-postgres)

#### Option 2: Supabase
```bash
# Install Supabase client
npm install @supabase/supabase-js
```

**Benefits:**
- Free tier (up to 500MB)
- Real-time subscriptions
- Built-in auth
- PostgreSQL

[Supabase Setup Guide](https://supabase.com/docs)

#### Option 3: PlanetScale
```bash
# Install PlanetScale client
npm install @planetscale/database
```

**Benefits:**
- MySQL-compatible
- Branching workflows
- Generous free tier

[PlanetScale Docs](https://planetscale.com/docs)

---

## 🔧 Configuration Files

### vercel.json
```json
{
  "version": 2,
  "buildCommand": "cd frontend && npm install && npm run build",
  "outputDirectory": "frontend/dist",
  "rewrites": [
    {
      "source": "/api/(.*)",
      "destination": "/api/$1"
    },
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

### Project Structure
```
your-project/
├── api/                    # Serverless functions
│   ├── health.js
│   ├── profiles.js
│   ├── options/
│   │   ├── career-interests.js
│   │   └── skills.js
│   └── user/
│       └── profile.js
├── frontend/               # React app
│   ├── dist/              # Build output (auto-generated)
│   └── src/
├── vercel.json            # Vercel configuration
└── package.json
```

---

## 🧪 Testing Your Deployment

### 1. Test the Frontend
Visit your deployment URL:
```
https://your-project.vercel.app
```

### 2. Test the API
```bash
# Health check
curl https://your-project.vercel.app/api/health

# Get career interests
curl https://your-project.vercel.app/api/options/career-interests

# Create profile
curl -X POST https://your-project.vercel.app/api/user/profile \
  -H "Content-Type: application/json" \
  -d '{
    "careerInterests": ["Tech - Software Engineering"],
    "skills": ["Python"],
    "classYear": "Junior",
    "primaryGoals": ["Internship"]
  }'
```

---

## 🔄 Continuous Deployment

### Automatic Deployments
Vercel automatically deploys when you push to your repository:

```bash
# Make changes
git add .
git commit -m "Update feature"
git push

# Vercel automatically builds and deploys!
```

### Preview Deployments
- Every branch gets a preview URL
- Pull requests get unique preview URLs
- Test before merging to production

### Production Deployments
- Only `main` branch (or your configured branch) deploys to production
- Automatic rollbacks available
- Zero-downtime deployments

---

## 📊 Monitoring & Analytics

### Vercel Dashboard Features
- **Real-time Logs:** See function executions
- **Analytics:** Page views, performance
- **Deployment History:** Roll back anytime
- **Build Logs:** Debug build issues

### Access Logs
```bash
# Using Vercel CLI
vercel logs your-project.vercel.app
```

---

## ⚙️ Advanced Configuration

### Custom Domain
1. Go to **Settings → Domains**
2. Add your domain
3. Configure DNS records
4. Automatic HTTPS

### Environment-Specific Variables
```bash
# Development
vercel env add POSTGRES_URL development

# Preview
vercel env add POSTGRES_URL preview

# Production
vercel env add POSTGRES_URL production
```

### Build Settings Override
In `vercel.json`:
```json
{
  "build": {
    "env": {
      "VITE_API_URL": "https://your-project.vercel.app"
    }
  }
}
```

---

## 🐛 Troubleshooting

### Build Fails
1. **Check build logs** in Vercel dashboard
2. **Verify dependencies** are in package.json
3. **Test build locally:**
   ```bash
   cd frontend
   npm run build
   ```

### API Not Working
1. **Check function logs** in dashboard
2. **Verify CORS settings** in API functions
3. **Test locally:**
   ```bash
   vercel dev
   ```

### Database Connection Issues
1. **Verify environment variables** are set
2. **Check connection string** format
3. **Whitelist Vercel IPs** if using external DB

### 404 Errors
1. **Check vercel.json** rewrites configuration
2. **Verify build output** directory is correct
3. **Test with:** `vercel dev`

---

## 🔒 Security Best Practices

### 1. Environment Variables
- ✅ Store secrets in Vercel environment variables
- ✅ Never commit `.env` files to git
- ✅ Use different values for dev/preview/prod

### 2. API Security
- ✅ Add rate limiting (e.g., with `@upstash/ratelimit`)
- ✅ Validate all inputs
- ✅ Enable CORS only for trusted domains

### 3. Database
- ✅ Use connection pooling
- ✅ Encrypt sensitive data
- ✅ Regular backups

---

## 💰 Cost Estimation

### Free Tier Includes:
- ✅ 100 GB bandwidth/month
- ✅ 100 GB-hours serverless function execution
- ✅ 6,000 build minutes/month
- ✅ Unlimited preview deployments
- ✅ Automatic HTTPS

### When You Might Need Pro ($20/month):
- 1TB bandwidth
- More build minutes
- Advanced analytics
- Password protection
- Team collaboration

**For this prototype:** Free tier is more than enough! 🎉

---

## 📝 Deployment Checklist

Before deploying to production:

- [ ] Code is in Git repository
- [ ] All dependencies in package.json
- [ ] Environment variables configured (if needed)
- [ ] Database connection tested (if applicable)
- [ ] vercel.json is configured
- [ ] Build works locally (`npm run build`)
- [ ] API endpoints tested
- [ ] CORS settings verified
- [ ] Error handling implemented
- [ ] .gitignore includes .env files

---

## 🚀 Quick Commands Reference

```bash
# Local development
npm run dev

# Test Vercel build locally
vercel dev

# Deploy to preview
vercel

# Deploy to production
vercel --prod

# View logs
vercel logs

# Pull environment variables
vercel env pull

# Remove deployment
vercel remove [deployment-url]
```

---

## 📚 Additional Resources

- [Vercel Documentation](https://vercel.com/docs)
- [Vercel CLI Reference](https://vercel.com/docs/cli)
- [Serverless Functions Guide](https://vercel.com/docs/functions/serverless-functions)
- [Vercel Postgres Docs](https://vercel.com/docs/storage/vercel-postgres)
- [Environment Variables Guide](https://vercel.com/docs/concepts/projects/environment-variables)

---

## 🎉 You're Ready to Deploy!

Your Eventus prototype is now **Vercel-ready**!

**Next Steps:**
1. Push your code to GitHub/GitLab/Bitbucket
2. Connect repository to Vercel
3. Click deploy
4. Share your live URL! 🚀

**Your deployment URL will be:**
```
https://eventus-onboarding.vercel.app
```
(or your custom domain)

---

**Questions?** Check the [Vercel Discord](https://vercel.com/discord) or documentation!

