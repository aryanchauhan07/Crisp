# CLAUDE.md - Development Context for Crisp AI

## Project Overview

**Crisp AI** is a fitness-first conversational assistant with dual chat modes (Meal generation and Calorie tracking). The project uses modern web technologies with a focus on production-quality code, minimal design inspired by k72.ca, and AI-powered features.

## Coding Style & Conventions

### General
- **Module System**: ESM (import/export) across all code
- **Node Version**: 20+
- **Code Style**: Enforced by ESLint + Prettier
- **Naming**: camelCase for variables/functions, PascalCase for components/classes
- **Comments**: JSDoc-style for functions, inline comments for complex logic

### Backend (Node.js + Express)
- **Structure**: MVC pattern (models, routes, controllers, services)
- **Error Handling**: Centralized error middleware with proper HTTP status codes
- **Validation**: Joi/Celebrate for request validation
- **Database**: Mongoose with schema validation
- **Auth**: JWT tokens (access + refresh) with httpOnly cookies
- **Rate Limiting**: express-rate-limit on all endpoints
- **Password Hashing**: bcryptjs with 12 rounds

### Frontend (React + Vite)
- **Components**: Functional components with hooks
- **Styling**: Tailwind CSS utility classes (no CSS modules)
- **State**: React hooks (useState, useEffect, useContext)
- **API Calls**: Centralized in `utils/api.js` with auth interceptors
- **Routing**: React Router v6
- **Icons**: Custom SVG components (premium, minimal design)

## Design System (Inspired by k72.ca)

### Colors (Neon Green + Dark Theme)
```css
/* Primary Colors */
--neon-green: #00ff88
--neon-green-dim: #00cc6a
--neon-green-glow: rgba(0, 255, 136, 0.2)

/* Background */
--dark-bg: #0a0a0a
--card-bg: #1a1a1a
--card-hover: #242424

/* Glass Effect */
--glass-bg: rgba(26, 26, 26, 0.6)
--glass-border: rgba(255, 255, 255, 0.1)

/* Text */
--text-primary: #ffffff
--text-secondary: #a0a0a0
--text-muted: #666666

/* States */
--success: #00ff88
--error: #ff4444
--warning: #ffaa00
```

### Typography
- **Primary Font**: Inter (system fallback: -apple-system, BlinkMacSystemFont, sans-serif)
- **Font Weights**: 400 (regular), 600 (semibold), 700 (bold)
- **Headings**: Bold, large letter-spacing (0.02em)
- **Body**: Regular weight, comfortable line-height (1.6)

### UI Patterns
- **Glassmorphism**: Frosted glass effects on cards with backdrop-blur
- **Micro-interactions**: Smooth transitions (0.2s ease) on hover/focus
- **Dark Mode First**: All components designed for dark theme
- **Minimal**: Generous whitespace, clean layouts, no clutter
- **Neon Accents**: Strategic use of neon green for CTAs and highlights
- **Custom Cursors**: Subtle cursor changes on interactive elements
- **Asymmetric Layouts**: Breaking grid constraints where appropriate

### Component Design Principles
1. **Clean & Minimal**: Remove unnecessary elements
2. **Breathing Room**: Use padding generously (p-6, p-8, p-12)
3. **Smooth Animations**: All state changes animated
4. **Visual Hierarchy**: Clear distinction between primary and secondary elements
5. **Accessibility**: Proper ARIA labels, keyboard navigation, focus states

## Project Constraints

### Security
- **No hardcoded secrets**: All credentials in environment variables
- **Input validation**: All user inputs validated server-side
- **Rate limiting**: Prevent abuse on all endpoints (100 req/15min)
- **JWT secure**: httpOnly cookies, secure flag in production
- **Password policy**: Min 8 chars, uppercase, lowercase, number, special char
- **SQL Injection**: Mongoose prevents, but sanitize user inputs
- **XSS Protection**: Helmet middleware, sanitize outputs

### Performance
- **Lazy loading**: Code-splitting for routes
- **Optimized SVGs**: All icons hand-crafted, optimized
- **Image optimization**: WebP format preferred
- **Bundle size**: Keep under 200KB (gzipped) for frontend
- **API response time**: Target <200ms for most endpoints
- **Database indexing**: Index frequently queried fields

### AI Integration
- **Gemini API**: Server-side only (never expose API key client-side)
- **Prompt templates**: Stored in service files with clear structure
- **Fallback logic**: Rules-based intent detection before AI calls
- **Rate limiting**: Limit AI API calls to prevent quota exhaustion
- **Error handling**: Graceful degradation if AI service fails

## Common Dependencies

### Backend
```json
{
  "express": "^4.18.2",
  "mongoose": "^8.0.3",
  "jsonwebtoken": "^9.0.2",
  "bcryptjs": "^2.4.3",
  "ws": "^8.16.0",
  "joi": "^17.11.0",
  "express-rate-limit": "^7.1.5",
  "helmet": "^7.1.0",
  "@google/generative-ai": "^0.1.3",
  "dotenv": "^16.3.1"
}
```

### Frontend
```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "react-router-dom": "^6.20.0",
  "tailwindcss": "^3.4.0",
  "vite": "^5.0.0"
}
```

## Authentication Flow

### Registration
1. User submits email, password, name
2. Backend validates input (Joi schema)
3. Check if email already exists
4. Hash password with bcrypt (12 rounds)
5. Create user in MongoDB
6. Generate JWT tokens (access + refresh)
7. Set httpOnly cookies
8. Return user data (without password)

### Login
1. User submits email, password
2. Backend validates input
3. Find user by email
4. Compare password with bcrypt
5. Generate JWT tokens
6. Set httpOnly cookies
7. Return user data

### Token Refresh
1. Frontend detects expired access token (401)
2. Automatically calls /api/auth/refresh with refresh token
3. Backend validates refresh token
4. Generate new access token
5. Return new token
6. Retry original request

### Protected Routes
1. Frontend includes access token in Authorization header
2. Backend middleware validates JWT
3. Attach user to req.user
4. Proceed to route handler

## Development Workflow

1. **Feature Development**: Create feature branch from `main`
2. **Testing**: Write tests before pushing (TDD encouraged)
3. **Linting**: Run `npm run lint` before commits
4. **Commits**: Conventional commits format (feat:, fix:, docs:, etc.)
5. **PR**: Require tests passing + code review
6. **Deployment**: Merge to main triggers CI/CD

## File Structure Conventions

### Backend
```
src/
├── config/          # Configuration files (db, jwt, env)
├── controllers/     # Request handlers (thin, delegate to services)
├── models/          # Mongoose schemas
├── routes/          # Express route definitions
├── services/        # Business logic (thick layer)
├── middleware/      # Auth, validation, error handling
├── utils/           # Helper functions, logger
├── data/            # Seed data, nutrition database
└── server.js        # App entry point
```

### Frontend
```
src/
├── components/      # Reusable UI components
│   ├── layout/      # Layout components (Navbar, Sidebar)
│   ├── chat/        # Chat-specific components
│   ├── dashboard/   # Dashboard widgets
│   └── common/      # Buttons, inputs, cards
├── pages/           # Route pages
├── hooks/           # Custom React hooks
├── utils/           # API client, formatters
├── styles/          # Global CSS, Tailwind config
├── App.jsx          # Main app component
└── main.jsx         # React entry point
```

## Next Steps / Roadmap

- [ ] Implement Redis caching for nutrition data
- [ ] Add meal photo upload + AI image recognition
- [ ] Implement voice input for chat
- [ ] Add social sharing for meals
- [ ] Build iOS/Android apps (React Native)
- [ ] Integrate with fitness wearables (Fitbit, Apple Health)
- [ ] Add meal planning calendar
- [ ] Implement recipe recommendations based on history
- [ ] Add barcode scanner for packaged foods
- [ ] Implement dark/light mode toggle (currently dark only)

## Testing Strategy

### Backend
- **Unit Tests**: Controllers, services, utils (80%+ coverage)
- **Integration Tests**: API endpoints with MongoDB memory server
- **Test Framework**: Jest + Supertest
- **Mocking**: Mock Gemini API calls in tests

### Frontend
- **Component Tests**: React Testing Library
- **Integration Tests**: Full page flows
- **Test Framework**: Vitest
- **Coverage Target**: 70%+ for critical paths

## Notes for Future AI Agents

- **Design Consistency**: Keep the neon green aesthetic and k72.ca-inspired minimal design
- **SVG Icons**: All icons are custom-designed, maintain the style
- **WebSocket**: Basic implementation, enhance with reconnection logic and heartbeat
- **Nutrition DB**: Currently limited seed data, integrate USDA FoodData Central API for production
- **Gemini Prompts**: Carefully crafted, don't modify without testing
- **Mobile First**: All components responsive, test on mobile breakpoints
- **Error Messages**: User-friendly, avoid technical jargon
- **Loading States**: Show skeleton loaders, never blank screens
- **Empty States**: Provide helpful CTAs when no data exists

## Common Commands

```bash
# Backend
npm run dev          # Start with hot reload
npm test             # Run tests
npm run lint         # Lint code
npm run seed         # Seed database

# Frontend
npm run dev          # Start dev server
npm run build        # Production build
npm test             # Run tests
npm run preview      # Preview production build

# Docker
docker build -t crisp-backend .
docker run -p 5000:5000 crisp-backend

# Database
mongosh              # Open MongoDB shell
use crisp            # Switch to crisp database
db.users.find()      # Query users
```
