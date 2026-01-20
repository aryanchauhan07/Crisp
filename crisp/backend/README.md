# Crisp AI Backend

Express.js API server with MongoDB and Gemini AI integration.

## Features

- JWT authentication (access + refresh tokens)
- MongoDB with Mongoose ODM
- Gemini AI integration for meals and calorie tracking
- WebSocket for real-time updates
- Rate limiting and input validation
- Comprehensive error handling
- Production-ready Docker setup

## Setup

1. Install dependencies:
\`\`\`bash
npm install
\`\`\`

2. Create `.env` file (see `.env.example`)

3. Start MongoDB locally or use MongoDB Atlas

4. Run development server:
\`\`\`bash
npm run dev
\`\`\`

5. Seed database (optional):
\`\`\`bash
npm run seed
\`\`\`

## API Endpoints

See main README.md for complete API documentation.

## Testing

Run tests:
\`\`\`bash
npm test
\`\`\`

## Production Deployment

Build Docker image:
\`\`\`bash
docker build -t crisp-backend .
docker run -p 5000:5000 -p 5001:5001 crisp-backend
\`\`\`

Or deploy to Railway/Render with environment variables.
