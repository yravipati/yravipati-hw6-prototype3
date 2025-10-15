# 🚀 Get Started in 3 Steps

## Prerequisites
- **Node.js** v16 or higher ([Download](https://nodejs.org/))
- **npm** v7 or higher (comes with Node.js)
- **Terminal** or Command Prompt

---

## Step 1: Install Dependencies

Open your terminal in the project directory and run:

```bash
npm run install-all
```

This will install all dependencies for:
- ✅ Root project (concurrently)
- ✅ Backend (Express, SQLite, etc.)
- ✅ Frontend (React, Fluent UI, Vite)

**Expected output:**
```
added 245 packages in 15s
✓ Backend dependencies installed
✓ Frontend dependencies installed
```

---

## Step 2: Seed the Database (Optional)

Add 5 sample user profiles to the database:

```bash
cd backend
node mockData.js
cd ..
```

**Expected output:**
```
Seeding database with mock data...
✓ Created mock profile 1
✓ Created mock profile 2
✓ Created mock profile 3
✓ Created mock profile 4
✓ Created mock profile 5

Mock data seeding complete!
Created 5 sample user profiles.
```

---

## Step 3: Start the Application

### Option A: Quick Start Script (Recommended)
```bash
./start.sh
```

### Option B: Manual Start
```bash
npm run dev
```

**Expected output:**
```
🚀 Eventus User Onboarding Prototype
======================================

✅ Node.js version: v20.x.x
✅ npm version: 10.x.x

🎨 Starting Fluent Design prototype...

Frontend will be available at: http://localhost:5173
Backend API will be available at: http://localhost:3001

Press Ctrl+C to stop the servers

[backend] Server is running on port 3001
[backend] Connected to SQLite database
[backend] User profiles table ready
[frontend] VITE v5.0.11  ready in 342 ms
[frontend] ➜  Local:   http://localhost:5173/
```

---

## 🎉 You're Ready!

### Open Your Browser

Visit **http://localhost:5173** to see the onboarding survey.

### What You'll See

1. **Welcome Screen**
   - "Welcome to Eventus"
   - Progress bar at 0%
   - Step 1 of 4

2. **Survey Steps**
   - Step 1: Select career interests
   - Step 2: Add your skills
   - Step 3: Choose class year
   - Step 4: Select primary goals

3. **Confirmation Page**
   - Success message
   - Profile summary
   - Next steps

---

## 🧪 Quick Test

After starting the app:

1. **Fill out Step 1:**
   - Check "Tech - Software Engineering"
   - Click "Next"

2. **Fill out Step 2:**
   - Type "Python" and press Enter
   - Click "JavaScript" suggestion button
   - Click "Next"

3. **Fill out Step 3:**
   - Select "Junior" from dropdown
   - Click "Next"

4. **Fill out Step 4:**
   - Check "Internship"
   - Check "Networking"
   - Click "Complete Profile"

5. **See Confirmation:**
   - Success checkmark appears
   - Profile summary displays
   - User ID is shown

---

## 📊 Verify Data Was Saved

### Check the Database

```bash
cd backend
sqlite3 eventus.db "SELECT id, class_year, created_at FROM user_profiles ORDER BY created_at DESC LIMIT 1;"
```

You should see your newly created profile!

### Or Use the API

```bash
curl http://localhost:3001/api/profiles
```

---

## 🎨 What Makes This Special?

### Microsoft Fluent Design
- Beautiful purple gradient theme
- Smooth animations and transitions
- Professional UI components
- Accessible and responsive

### Full-Stack Implementation
- React frontend with Fluent UI v9
- Express backend with RESTful API
- SQLite database for persistence
- Real-time validation

### Developer-Friendly
- Hot reload on both frontend and backend
- Comprehensive error handling
- Extensive documentation
- Easy testing and debugging

---

## 📚 Next Steps

### Explore the Documentation

1. **[README.md](README.md)** - Complete project documentation
2. **[FLUENT_DESIGN.md](FLUENT_DESIGN.md)** - Design system details
3. **[TEST_GUIDE.md](TEST_GUIDE.md)** - Testing instructions
4. **[USER_FLOW.md](USER_FLOW.md)** - User journey visualization
5. **[QUICK_REFERENCE.md](QUICK_REFERENCE.md)** - Quick lookup guide

### Test the API

```bash
# Health check
curl http://localhost:3001/api/health

# Get career interests
curl http://localhost:3001/api/options/career-interests

# Create a profile
curl -X POST http://localhost:3001/api/user/profile \
  -H "Content-Type: application/json" \
  -d '{
    "careerInterests": ["Tech - Software Engineering"],
    "skills": ["Python", "React"],
    "classYear": "Junior",
    "primaryGoals": ["Internship", "Networking"]
  }'
```

### Run the Full Test Suite

Follow the [TEST_GUIDE.md](TEST_GUIDE.md) for:
- ✅ 10 functional test cases
- ✅ 3 edge case scenarios
- ✅ Performance metrics
- ✅ API testing scripts

---

## 🐛 Troubleshooting

### "Port already in use"

Kill the processes:
```bash
lsof -ti:3001 | xargs kill  # Backend
lsof -ti:5173 | xargs kill  # Frontend
```

Then restart:
```bash
npm run dev
```

### "Module not found"

Reinstall dependencies:
```bash
rm -rf node_modules */node_modules
npm run install-all
```

### "Database is locked"

Reset the database:
```bash
cd backend
rm eventus.db
node mockData.js
cd ..
```

### "Command not found: npm"

Install Node.js from https://nodejs.org/

---

## ⌨️ Useful Commands

```bash
# Install all dependencies
npm run install-all

# Start both servers
npm run dev

# Start backend only
cd backend && npm start

# Start frontend only
cd frontend && npm run dev

# Build frontend for production
cd frontend && npm run build

# Seed database with mock data
cd backend && node mockData.js

# View all profiles in database
cd backend && sqlite3 eventus.db "SELECT * FROM user_profiles;"
```

---

## 🎯 Success Checklist

After setup, you should have:

- ✅ Both servers running (frontend on 5173, backend on 3001)
- ✅ Can access http://localhost:5173 in browser
- ✅ See the onboarding survey welcome page
- ✅ Can complete all 4 steps
- ✅ See confirmation page after submission
- ✅ Data saved in SQLite database
- ✅ No errors in terminal or browser console

---

## 💡 Pro Tips

1. **Keep the terminal open** while developing to see server logs
2. **Open Browser DevTools** (F12) to see React components
3. **Check Network tab** to see API requests
4. **Use React DevTools** extension for state inspection
5. **Read the console** for helpful error messages

---

## 🎉 Congratulations!

You now have a fully functional user onboarding survey prototype with Microsoft Fluent Design!

**What's included:**
- ✨ Beautiful, modern UI
- ✨ Multi-step form with validation
- ✨ RESTful API backend
- ✨ Database persistence
- ✨ Mock data for testing
- ✨ Comprehensive documentation

**Ready for:**
- 👥 User testing
- 📊 Stakeholder demos
- 🚀 Further development
- 🎨 Design iterations

---

## 📞 Need Help?

- Read the [README.md](README.md) for full documentation
- Check [QUICK_REFERENCE.md](QUICK_REFERENCE.md) for quick answers
- Review [USER_FLOW.md](USER_FLOW.md) to understand the flow
- Follow [TEST_GUIDE.md](TEST_GUIDE.md) for testing

---

**Happy coding!** 🚀

