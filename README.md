# 🥗 Crisp AI - Fitness-First Conversational Assistant

A premium, production-ready fitness assistant that generates recipes, tracks calories/macros, and provides personalized nutrition insights powered by Gemini AI.

## ✨ Features

- **Dual Chat Modes**: Meal generation and calorie tracking
- **AI-Powered**: Gemini API integration for intelligent responses
- **Real-Time Updates**: WebSocket-based chat with instant feedback
- **Nutrition Database**: Comprehensive macro tracking for common foods
- **Modern UI**: Dark mode with neon green accents, glassmorphism effects
- **JWT Authentication**: Secure in-house authentication system
- **Analytics**: Daily/weekly macro tracking and visualization

## 🛠 Tech Stack

**Backend**
- Node.js 20+ (ESM)
- Express.js
- MongoDB + Mongoose
- JWT Authentication
- WebSocket (ws)
- Gemini AI API

**Frontend**
- React 18
- Vite
- Tailwind CSS v3
- Custom SVG icons
- React Router v6

**DevOps**
- Docker
- GitHub Actions (CI/CD)
- Vercel (frontend)
- Railway/Render (backend)

## 📦 Installation

### Prerequisites

- Node.js 20+
- MongoDB (local or Atlas)
- Gemini API key (Google AI Studio)

### Environment Setup

**Backend** (`backend/.env`):
```env
NODE_ENV=development
PORT=5000
FRONTEND_URL=http://localhost:5173

MONGODB_URI=mongodb://localhost:27017/crisp

JWT_SECRET=your_super_secret_jwt_key_min_32_chars_long
JWT_REFRESH_SECRET=your_super_secret_refresh_token_key
JWT_EXPIRE=7d
JWT_REFRESH_EXPIRE=30d

GEMINI_API_KEY=your_gemini_api_key

WS_PORT=5001
```

**Frontend** (`frontend/.env`):
```env
VITE_API_URL=http://localhost:5000
VITE_WS_URL=ws://localhost:5001
```

### Local Development

```bash
# Install dependencies
cd backend && npm install
cd ../frontend && npm install

# Seed database (backend)
cd backend && npm run seed

# Run backend
npm run dev

# Run frontend (new terminal)
cd frontend && npm run dev
```

Visit `http://localhost:5173`

**Default Login Credentials** (from seed):
- Email: `demo@crisp.ai`
- Password: `Demo123!`

## 🧪 Testing

```bash
# Backend tests
cd backend && npm test

# Frontend tests
cd frontend && npm test
```

## 🚀 Deployment

### Backend (Railway/Render)

1. Build Docker image:
```bash
cd backend
docker build -t crisp-backend .
```

2. Deploy to Railway/Render with environment variables

### Frontend (Vercel)

```bash
cd frontend
vercel --prod
```

Or connect GitHub repo to Vercel for automatic deployments.

## 📝 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/refresh` - Refresh access token
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user

### Chat
- `POST /api/chat` - Send chat message
- `GET /api/chat/history` - Get chat history

### Meals
- `GET /api/meals` - Get user meals
- `POST /api/meals` - Create meal
- `PUT /api/meals/:id` - Update meal
- `DELETE /api/meals/:id` - Delete meal

### Logs
- `GET /api/logs` - Get calorie logs
- `POST /api/logs` - Create log entry
- `GET /api/logs/daily` - Get daily summary

### Profile
- `GET /api/profile` - Get user profile
- `PUT /api/profile` - Update profile
- `PUT /api/profile/goals` - Update fitness goals

### Analytics
- `GET /api/analytics/daily` - Daily stats
- `GET /api/analytics/weekly` - Weekly stats
- `GET /api/analytics/trends` - Macro trends

## 📖 Documentation

- [Backend API Docs](backend/README.md)
- [Frontend Docs](frontend/README.md)
- [CLAUDE.md](CLAUDE.md) - Development context

## 🤝 Contributing

See coding standards in [CLAUDE.md](CLAUDE.md)

## 📄 License

MIT
