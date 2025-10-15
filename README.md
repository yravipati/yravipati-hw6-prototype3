# Eventus User Onboarding - Fluent Design Prototype

A full-stack user onboarding survey application built with React, Fluent UI (Microsoft's Fluent Design System), and Node.js/Express.

## 🎨 Design System

This prototype uses **Microsoft Fluent UI v9**, implementing the latest Fluent Design principles with:
- Modern, clean interface
- Smooth animations and transitions
- Accessible components
- Responsive design for mobile and desktop
- Progress indicators and validation feedback

## ✨ Features

### Multi-Step Survey Flow
1. **Career Interests** - Select from 20+ industry/role combinations across Tech, Finance, Consulting, Healthcare, Law, and more
2. **Skills Assessment** - Add custom skills or choose from 25+ technical and soft skill suggestions
3. **Class Year** - Select academic standing (Freshman through Graduate)
4. **Primary Goals** - Choose career objectives (Internship, Full-time job, Networking, etc.)

### User Experience
- ✅ Real-time form validation
- ✅ Progress bar showing completion status
- ✅ Interactive skill tagging system
- ✅ Grouped career interests by industry
- ✅ Error handling with helpful messages
- ✅ Confirmation page with profile summary
- ✅ Responsive design (mobile & desktop)

### Backend Features
- RESTful API with Express
- SQLite database for profile storage
- Data validation
- Mock data seeding for testing
- CORS enabled for development

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm (v7 or higher)

### Local Development

1. **Install all dependencies:**
```bash
npm run install-all
```

This will install dependencies for:
- Root package (concurrently for running both servers)
- Backend (Express, SQLite, etc.)
- Frontend (React, Fluent UI, Vite)

2. **Seed the database with mock data (optional):**
```bash
cd backend
node mockData.js
cd ..
```

3. **Start the development servers:**
```bash
npm run dev
```

This command runs both frontend and backend concurrently:
- Frontend: http://localhost:5173
- Backend: http://localhost:3001

The frontend is configured to proxy API requests to the backend automatically.

### Vercel Deployment

This project is fully configured for Vercel deployment! 🚀

**Quick Deploy:**
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

Or connect your Git repository to Vercel for automatic deployments.

See **[VERCEL_QUICK_START.md](VERCEL_QUICK_START.md)** for detailed deployment guide.

## 📁 Project Structure

```
yravipati-hw6-prototype3/
├── api/                      # Vercel serverless functions
│   ├── health.js
│   ├── profiles.js
│   ├── index.js
│   ├── options/
│   │   ├── career-interests.js
│   │   └── skills.js
│   └── user/
│       └── profile.js
│
├── frontend/                 # React + Fluent UI frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── OnboardingSurvey.jsx    # Main survey component
│   │   │   └── ConfirmationPage.jsx    # Success page
│   │   ├── App.jsx           # Router setup
│   │   ├── App.css           # Custom styles
│   │   ├── main.jsx          # React entry point
│   │   └── index.css         # Global styles
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── backend/                  # Node.js + Express (local dev only)
│   ├── server.js             # Express server & API routes
│   ├── database.js           # SQLite database layer
│   ├── mockData.js           # Mock data seeding
│   └── package.json
│
├── vercel.json               # Vercel deployment config
├── .vercelignore             # Vercel ignore file
├── package.json              # Root package with dev scripts
├── .gitignore
└── README.md
```

## 🔌 API Endpoints

### GET `/api/health`
Health check endpoint

### GET `/api/options/career-interests`
Returns available career interest options grouped by category

### GET `/api/options/skills`
Returns skill suggestions (technical and soft skills)

### POST `/api/user/profile`
Create a new user profile

**Request Body:**
```json
{
  "careerInterests": ["Tech - Software Engineering", "Finance - Investment Banking"],
  "skills": ["Python", "JavaScript", "Leadership"],
  "classYear": "Junior",
  "primaryGoals": ["Internship", "Networking"]
}
```

**Response:**
```json
{
  "message": "Profile created successfully",
  "userId": "uuid-here",
  "profile": { /* profile data */ }
}
```

### GET `/api/user/profile/:userId`
Retrieve a user profile by ID

### GET `/api/profiles`
Get all profiles (for demo purposes)

## 🧪 Testing the Prototype

### Manual Testing Scenarios

1. **Happy Path:**
   - Complete all 4 steps with valid data
   - Verify profile summary on confirmation page
   - Check that data persists in database

2. **Validation Testing:**
   - Try to proceed without selecting career interests (Step 1)
   - Try to proceed without adding skills (Step 2)
   - Try to proceed without selecting class year (Step 3)
   - Try to proceed without selecting goals (Step 4)

3. **Skill Management:**
   - Add custom skills manually
   - Use suggested skills buttons
   - Remove skills with dismiss icon
   - Try adding duplicate skills (should be prevented)

4. **Navigation:**
   - Use Back button to return to previous steps
   - Verify data persists when navigating back/forward
   - Check progress bar updates correctly

5. **Edge Cases:**
   - Enter very long skill names
   - Select maximum number of interests
   - Test on mobile viewport

### API Testing with curl

```bash
# Health check
curl http://localhost:3001/api/health

# Get career interests
curl http://localhost:3001/api/options/career-interests

# Get skills suggestions
curl http://localhost:3001/api/options/skills

# Create profile
curl -X POST http://localhost:3001/api/user/profile \
  -H "Content-Type: application/json" \
  -d '{
    "careerInterests": ["Tech - Software Engineering"],
    "skills": ["Python", "React"],
    "classYear": "Junior",
    "primaryGoals": ["Internship"]
  }'

# Get all profiles
curl http://localhost:3001/api/profiles
```

## 🎯 Success Criteria Checklist

### Functional Tests
- ✅ User can view the survey form
- ✅ User can select multiple career interests from provided options
- ✅ User can input and save custom skills
- ✅ User can select their class year from dropdown
- ✅ User can select one or more primary goals
- ✅ Form validates that required fields are completed
- ✅ Error messages display for invalid or missing data
- ✅ User receives confirmation upon successful submission
- ✅ Data is correctly stored in the database
- ✅ User is redirected to confirmation page after completion

### Edge Cases
- ✅ User tries to submit without completing required fields
- ✅ User enters custom text in skill fields
- ✅ User navigates back and forward (data persistence)
- ✅ User tries to skip required fields

### Usability
- ✅ Survey takes less than 3 minutes to complete
- ✅ Questions are clear and easy to understand
- ✅ Form works on mobile and desktop browsers
- ✅ Progress indicator shows completion status
- ✅ Modern, accessible Fluent Design interface

## 🎨 Fluent Design Highlights

This prototype showcases Microsoft's Fluent Design System:

- **Components Used:**
  - Button (primary, outline, subtle)
  - ProgressBar with custom thickness
  - Dropdown with Option
  - Checkbox for multi-select
  - Input for text entry
  - Tag/TagGroup for skill display
  - MessageBar for error messages
  - Spinner for loading states
  - Icons from @fluentui/react-icons

- **Design Principles:**
  - Light, depth, motion, material
  - Acrylic materials with transparency
  - Smooth animations and transitions
  - Consistent spacing and typography
  - Accessible color contrast

## 🔄 Next Steps (Out of Scope for This Prototype)

- Resume upload functionality
- Edit profile after submission
- Integration with AI recommendation engine
- HarvardKey authentication
- User dashboard
- Event recommendations based on profile

## 📝 Notes

- Database: Uses SQLite for simplicity (can be swapped for PostgreSQL in production)
- Authentication: Mocked for prototype (would use HarvardKey in production)
- The "Continue to Resume Upload" button shows an alert (placeholder for next feature)
- Mock data includes 5 sample profiles for testing

## 🐛 Troubleshooting

### Port Already in Use
If port 3001 or 5173 is already in use:
- Change PORT in backend/server.js
- Change port in frontend/vite.config.js

### Database Issues
If you encounter database errors:
```bash
cd backend
rm eventus.db  # Remove existing database
node mockData.js  # Reseed
```

### Dependency Issues
```bash
# Clear all node_modules and reinstall
rm -rf node_modules frontend/node_modules backend/node_modules
npm run install-all
```

## 📄 License

MIT License - Free to use for educational and commercial purposes.

