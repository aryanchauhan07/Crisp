# Crisp AI - Setup Checklist & Manual Steps

## ✅ Repository Generation Complete

The entire Crisp AI codebase has been generated and is production-ready!

## 📋 Manual Setup Required

### 1. API Keys & Credentials

- [ ] **Gemini API Key**
  - Visit: https://makersuite.google.com/app/apikey
  - Create API key
  - Add to backend `.env`: `GEMINI_API_KEY=your_key_here`

- [ ] **MongoDB**
  - Option A: Local MongoDB
    - Install: https://www.mongodb.com/docs/manual/installation/
    - Start: `mongod`
  - Option B: MongoDB Atlas (Recommended for production)
    - Create cluster: https://cloud.mongodb.com/
    - Get connection string
    - Add to backend `.env`: `MONGODB_URI=mongodb+srv://...`

- [ ] **JWT Secrets**
  - Generate secure random strings (min 32 characters):
    ```bash
    node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
    ```
  - Add to backend `.env`:
    ```
    JWT_SECRET=generated_secret_here
    JWT_REFRESH_SECRET=another_generated_secret_here
    ```

### 2. Environment Variables

**Backend** (`backend/.env`):
```env
NODE_ENV=development
PORT=5000
FRONTEND_URL=http://localhost:5173

MONGODB_URI=mongodb://localhost:27017/crisp

JWT_SECRET=your_generated_secret_min_32_chars
JWT_REFRESH_SECRET=your_generated_refresh_secret_min_32_chars
JWT_EXPIRE=7d
JWT_REFRESH_EXPIRE=30d

GEMINI_API_KEY=your_gemini_api_key

WS_PORT=5001
BCRYPT_ROUNDS=12
```

**Frontend** (`frontend/.env`):
```env
VITE_API_URL=http://localhost:5000
VITE_WS_URL=ws://localhost:5001
```

### 3. Install Dependencies

```bash
# Backend
cd backend
npm install

# Frontend  
cd ../frontend
npm install
```

### 4. Seed Database (Optional but Recommended)

```bash
cd backend
npm run seed
```

**Default login credentials after seeding:**
- Email: `demo@crisp.ai`
- Password: `Demo123!`

### 5. Run Development Servers

```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

Visit: http://localhost:5173

## 🚀 Production Deployment

### Backend Deployment (Railway/Render)

1. **Railway** (Recommended):
   ```bash
   # Install Railway CLI
   npm install -g @railway/cli
   
   # Login and init
   railway login
   railway init
   
   # Set environment variables in Railway dashboard
   # Deploy
   railway up
   ```

2. **Render**:
   - Connect GitHub repo
   - Select `backend` directory
   - Add environment variables
   - Deploy

### Frontend Deployment (Vercel)

```bash
cd frontend

# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

Or connect GitHub repo in Vercel dashboard for automatic deployments.

### Environment Variables for Production

**Update frontend `.env.production`:**
```env
VITE_API_URL=https://your-backend.railway.app
VITE_WS_URL=wss://your-backend.railway.app
```

**Update backend for production:**
```env
NODE_ENV=production
FRONTEND_URL=https://your-app.vercel.app
# ... other production variables
```

## 🔧 Common Issues & Solutions

### Issue: MongoDB connection failed
**Solution**: Check MONGODB_URI format and network access

### Issue: JWT token errors
**Solution**: Ensure JWT_SECRET and JWT_REFRESH_SECRET are set and min 32 chars

### Issue: Gemini API errors
**Solution**: 
- Verify API key is valid
- Check quota/billing in Google AI Studio
- Review prompt formatting in `gemini.service.js`

### Issue: CORS errors
**Solution**: Update `FRONTEND_URL` in backend .env to match frontend URL

### Issue: WebSocket connection fails
**Solution**: Ensure WS_PORT is open and not blocked by firewall

## 📚 Next Steps

1. **Customize AI Prompts**:
   - Edit `backend/src/services/gemini.service.js`
   - Modify prompt templates for better responses

2. **Expand Nutrition Database**:
   - Add more foods to `backend/src/data/nutrition-database.json`
   - Or integrate USDA FoodData Central API

3. **Enhance UI**:
   - Customize colors in `frontend/tailwind.config.js`
   - Add more SVG icons in `frontend/public/icons`

4. **Add Features**:
   - Meal photo upload
   - Voice input
   - Social sharing
   - Mobile app (React Native)

## 📞 Support

For issues or questions:
- Review `CLAUDE.md` for architecture details
- Check backend logs for errors
- Test API endpoints with Postman/Insomnia

## 🎉 You're Ready!

Your Crisp AI application is fully set up and ready to run!
