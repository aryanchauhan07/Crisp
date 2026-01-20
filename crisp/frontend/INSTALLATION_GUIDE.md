# 🚀 Crisp AI Frontend - VS Code Installation Guide

## Prerequisites

1. **Node.js 20+** (MUST HAVE)
   - Download: https://nodejs.org/
   - Verify: `node --version` (should show v20.x.x)

2. **VS Code** (MUST HAVE)
   - Download: https://code.visualstudio.com/

## Step-by-Step Installation in VS Code

### 1. Open Project in VS Code

```bash
# Extract the archive first
tar -xzf crisp-ai-complete.tar.gz

# Navigate to frontend folder
cd crisp/frontend

# Open in VS Code
code .
```

### 2. Install Dependencies

Open VS Code Terminal (View → Terminal or Ctrl+`)

```bash
npm install
```

This will install:
- react
- react-dom
- react-router-dom
- vite
- tailwindcss
- All other dependencies

**Wait for installation to complete (1-2 minutes)**

### 3. Create Environment File

In VS Code, create a file named `.env` in the frontend folder:

```env
VITE_API_URL=http://localhost:5000
VITE_WS_URL=ws://localhost:5001
```

### 4. Start Development Server

In VS Code terminal:

```bash
npm run dev
```

You should see:
```
  VITE v5.0.8  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

### 5. Open in Browser

Visit: http://localhost:5173

## Backend Setup (Required for Full Functionality)

### 1. Navigate to Backend

Open a NEW terminal in VS Code (Terminal → New Terminal):

```bash
cd ../backend
```

### 2. Install Backend Dependencies

```bash
npm install
```

### 3. Create Backend Environment File

Create `backend/.env`:

```env
NODE_ENV=development
PORT=5000
FRONTEND_URL=http://localhost:5173

# MongoDB - Choose one option:
# Option A: Local MongoDB
MONGODB_URI=mongodb://localhost:27017/crisp

# Option B: MongoDB Atlas (free cloud database)
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/crisp

# JWT Secrets - Generate with:
# node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
JWT_SECRET=your_generated_secret_here_min_32_characters
JWT_REFRESH_SECRET=your_generated_refresh_secret_here_min_32_chars
JWT_EXPIRE=7d
JWT_REFRESH_EXPIRE=30d

# Gemini AI - Get free key from https://makersuite.google.com/app/apikey
GEMINI_API_KEY=your_gemini_api_key_here

WS_PORT=5001
BCRYPT_ROUNDS=12
```

### 4. Generate JWT Secrets

In VS Code terminal:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Copy the output and paste it as `JWT_SECRET` in .env

Run again for `JWT_REFRESH_SECRET`

### 5. Get Gemini API Key (FREE)

1. Visit: https://makersuite.google.com/app/apikey
2. Click "Create API Key"
3. Copy the key
4. Paste it as `GEMINI_API_KEY` in .env

### 6. Setup MongoDB

**Option A: MongoDB Atlas (Recommended - Free)**

1. Visit: https://www.mongodb.com/cloud/atlas/register
2. Create free cluster
3. Create database user
4. Get connection string
5. Replace `MONGODB_URI` in .env

**Option B: Local MongoDB**

1. Download: https://www.mongodb.com/try/download/community
2. Install and start MongoDB
3. Use: `MONGODB_URI=mongodb://localhost:27017/crisp`

### 7. Seed Database (Optional)

```bash
npm run seed
```

Creates demo user:
- Email: demo@crisp.ai
- Password: Demo123!

### 8. Start Backend Server

```bash
npm run dev
```

You should see:
```
🚀 HTTP Server running on port 5000
🔌 WebSocket server running on port 5001
✅ MongoDB connected: localhost
```

## 🎉 Testing the Application

1. Frontend: http://localhost:5173
2. Backend: http://localhost:5000
3. Login with: demo@crisp.ai / Demo123!

## VS Code Recommended Extensions

Install these for better development experience:

1. **ES7+ React/Redux/React-Native snippets**
   - ID: dsznajder.es7-react-js-snippets

2. **Tailwind CSS IntelliSense**
   - ID: bradlc.vscode-tailwindcss

3. **ESLint**
   - ID: dbaeumer.vscode-eslint

Install via: Extensions (Ctrl+Shift+X) → Search → Install

## Common Issues & Solutions

### ❌ Error: "Cannot find module"
```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### ❌ Error: "Port 5173 already in use"
```bash
# Kill the process
npx kill-port 5173
npm run dev
```

### ❌ Error: "MongoDB connection failed"
- Check if MongoDB is running
- Verify MONGODB_URI in .env
- For Atlas: Check IP whitelist and credentials

### ❌ Error: "Unauthorized" in frontend
- Check if backend is running
- Verify VITE_API_URL in frontend .env
- Clear browser localStorage and login again

### ❌ Error: "CORS policy" errors
- Ensure FRONTEND_URL in backend .env matches frontend URL
- Restart backend after changing .env

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── chat/          # Chat interface
│   │   ├── dashboard/     # Dashboard components
│   │   └── layout/        # Navigation & layout
│   ├── pages/             # Main pages
│   ├── utils/             # API client & helpers
│   ├── App.jsx            # Main app component
│   └── main.jsx           # Entry point
├── public/
├── index.html
├── package.json
└── .env                   # Environment variables
```

## Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
```

## Production Build

```bash
npm run build
```

Output will be in `dist/` folder.

Deploy to Vercel:
```bash
npm install -g vercel
vercel --prod
```

## Need Help?

1. Check browser console for errors (F12)
2. Check VS Code terminal for backend errors
3. Verify all .env variables are set
4. Ensure Node.js version is 20+

## Success Checklist

- [  ] Node.js 20+ installed
- [ ] Frontend `npm install` completed
- [ ] Frontend `.env` created
- [ ] Backend `npm install` completed
- [ ] Backend `.env` created with all variables
- [ ] JWT secrets generated
- [ ] Gemini API key obtained
- [ ] MongoDB running (local or Atlas)
- [ ] Backend server started (port 5000)
- [ ] Frontend server started (port 5173)
- [ ] Can login with demo credentials

## 🎊 You're Done!

Your Crisp AI application should now be running perfectly!
