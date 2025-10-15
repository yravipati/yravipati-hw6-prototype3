# Setup Instructions

## Quick Setup (3 steps)

### 1. Install Dependencies
```bash
npm run install-all
```

### 2. Seed Database (Optional)
```bash
cd backend
node mockData.js
cd ..
```

### 3. Start Development Servers
```bash
npm run dev
```

Visit http://localhost:5173 to see the app!

## What Gets Installed

### Root Package
- `concurrently` - Runs frontend and backend simultaneously

### Backend Dependencies
- `express` - Web framework
- `cors` - Cross-origin resource sharing
- `body-parser` - Parse JSON request bodies
- `sqlite3` - SQLite database driver
- `uuid` - Generate unique user IDs
- `nodemon` - Auto-restart server (dev dependency)

### Frontend Dependencies
- `react` & `react-dom` - React framework
- `@fluentui/react-components` - Fluent UI component library
- `@fluentui/react-icons` - Fluent UI icons
- `react-router-dom` - Client-side routing
- `axios` - HTTP client
- `vite` - Build tool and dev server
- `@vitejs/plugin-react` - React plugin for Vite

## Alternative Commands

### Run Backend Only
```bash
cd backend
npm start
```

### Run Frontend Only
```bash
cd frontend
npm run dev
```

### Build Frontend for Production
```bash
cd frontend
npm run build
```

## Environment Variables (Optional)

Create `backend/.env` if you need custom configuration:
```
PORT=3001
```

## Verification

After setup, verify everything works:

1. **Backend health check:**
   ```bash
   curl http://localhost:3001/api/health
   ```
   Should return: `{"status":"ok","message":"Server is running"}`

2. **Frontend:**
   Open http://localhost:5173 in your browser
   You should see the onboarding survey

3. **Database:**
   Check `backend/eventus.db` exists after running the app

## Troubleshooting

### Command not found: npm
Install Node.js from https://nodejs.org/

### Port already in use
Kill the process using the port:
```bash
# Find process on port 3001
lsof -ti:3001 | xargs kill

# Find process on port 5173
lsof -ti:5173 | xargs kill
```

### Module not found errors
Ensure all dependencies are installed:
```bash
npm run install-all
```

### Database locked error
Close any other connections to the database and restart:
```bash
cd backend
rm eventus.db
node mockData.js
cd ..
npm run dev
```

