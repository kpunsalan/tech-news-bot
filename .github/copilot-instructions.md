# Tech News Bot - Project Instructions

This is a full-stack tech news chatbot application built with Node.js/Express backend and React frontend.

## Project Overview

- **Backend**: Express.js server that fetches news from NewsAPI.org
- **Frontend**: React web application for user interaction
- **Feature**: Users search tech topics, get top 3 news summaries, and can request detailed information or links

## Key Directories

- `/backend` - Express server, API routes, and news fetching logic
- `/frontend` - React application with components and styling
- `/frontend/src/components` - React components (ChatBot, NewsResults, NewsCard, ArticleDetail)
- `/frontend/src/styles` - CSS stylesheets for each component

## Important Files

- `backend/server.js` - Express server entry point
- `backend/routes/newsRoutes.js` - News API endpoints
- `frontend/src/App.js` - Main React component
- `frontend/src/components/ChatBot.js` - Main chatbot interface

## Setup Requirements

1. Get a free NewsAPI key from https://newsapi.org
2. Create `backend/.env` file with `NEWS_API_KEY=your_key_here`
3. Install dependencies: `npm install` from root
4. Run `npm run dev` to start both backend and frontend

## Development Notes

- Frontend runs on port 3000 (proxies to backend on 5000)
- Backend API endpoint for search: POST `/api/news/search` with `{ "topic": "..." }`
- Frontend components use axios for API calls
- All styling uses CSS (no external UI library)

## Common Tasks

- **Add new feature**: Create new component in `/frontend/src/components`
- **Modify API**: Edit `/backend/routes/newsRoutes.js`
- **Update styles**: Edit corresponding `.css` file in `/frontend/src/styles`
- **Deploy**: Run `npm run build` to create production builds
