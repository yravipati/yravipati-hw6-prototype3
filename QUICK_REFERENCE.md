# Quick Reference Card

## 🚀 Start the App

```bash
./start.sh
# OR
npm run dev
```

Visit: **http://localhost:5173**

---

## 📋 Survey Steps

| Step | Content | Required |
|------|---------|----------|
| 1 | Career Interests | ✅ At least 1 |
| 2 | Skills | ✅ At least 1 |
| 3 | Class Year | ✅ Select one |
| 4 | Primary Goals | ✅ At least 1 |

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| GET | `/api/options/career-interests` | Get interest options |
| GET | `/api/options/skills` | Get skill suggestions |
| POST | `/api/user/profile` | Create profile |
| GET | `/api/user/profile/:id` | Get profile by ID |
| GET | `/api/profiles` | Get all profiles |

**Base URL:** http://localhost:3001

---

## 📊 Mock Data

Seed database with 5 sample profiles:
```bash
cd backend
node mockData.js
```

---

## 🧪 Quick Tests

### Valid Profile
```bash
curl -X POST http://localhost:3001/api/user/profile \
  -H "Content-Type: application/json" \
  -d '{
    "careerInterests": ["Tech - Software Engineering"],
    "skills": ["Python", "JavaScript"],
    "classYear": "Junior",
    "primaryGoals": ["Internship"]
  }'
```

### Check All Profiles
```bash
curl http://localhost:3001/api/profiles
```

### View Database
```bash
cd backend
sqlite3 eventus.db "SELECT * FROM user_profiles;"
```

---

## 🎨 Fluent UI Components Used

- **Button** (primary, outline, subtle)
- **ProgressBar** (thickness: large)
- **Dropdown** with Options
- **Checkbox** (multi-select)
- **Input** (text entry)
- **Tag** (dismissible)
- **MessageBar** (error display)
- **Spinner** (loading state)
- **Icons** (Chevron, Checkmark, Dismiss, Add)

---

## 📁 Key Files

| File | Purpose |
|------|---------|
| `frontend/src/components/OnboardingSurvey.jsx` | Main survey logic |
| `frontend/src/components/ConfirmationPage.jsx` | Success page |
| `backend/server.js` | API routes |
| `backend/database.js` | Database operations |
| `backend/mockData.js` | Sample data |

---

## 🐛 Troubleshooting

**Port in use:**
```bash
lsof -ti:3001 | xargs kill  # Kill backend
lsof -ti:5173 | xargs kill  # Kill frontend
```

**Reset database:**
```bash
cd backend
rm eventus.db
node mockData.js
```

**Reinstall dependencies:**
```bash
rm -rf node_modules */node_modules
npm run install-all
```

---

## ✅ Validation Rules

| Field | Rule |
|-------|------|
| Career Interests | Min: 1, Max: unlimited |
| Skills | Min: 1, Max: unlimited, Unique |
| Class Year | Required, Single select |
| Primary Goals | Min: 1, Max: unlimited |

---

## 🎯 Test Scenarios

1. **Happy Path** - Complete all steps with valid data
2. **Empty Form** - Try to proceed without filling required fields
3. **Back Navigation** - Navigate back and verify data persists
4. **Duplicate Skills** - Try adding same skill twice (blocked)
5. **Custom Skills** - Add skills not in suggestions
6. **Mobile View** - Test on narrow viewport

---

## 📦 Tech Stack

**Frontend:**
- React 18
- Fluent UI v9
- React Router v6
- Axios
- Vite

**Backend:**
- Node.js
- Express
- SQLite3
- UUID

---

## 📈 Success Metrics

- ✅ Survey completion < 3 minutes
- ✅ No validation bypasses
- ✅ Data persists across navigation
- ✅ Mobile responsive
- ✅ API response time < 200ms
- ✅ Zero console errors

---

## 🔗 Documentation Links

- [README.md](README.md) - Full documentation
- [SETUP.md](SETUP.md) - Setup instructions
- [TEST_GUIDE.md](TEST_GUIDE.md) - Testing guide
- [FLUENT_DESIGN.md](FLUENT_DESIGN.md) - Design system details

---

## 💡 Pro Tips

1. Use **Tab** to navigate between fields
2. Press **Enter** to add skills quickly
3. Use **Back** button to review/edit previous steps
4. Check browser console for debug info
5. View Network tab to see API requests

---

**Need help?** Check the full README or run `./start.sh`

