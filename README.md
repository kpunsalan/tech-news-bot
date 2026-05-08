# Tech News Bot

A modern web-based chatbot that fetches, summarizes, and provides detailed information about top tech news stories. Built with Node.js/Express and React.

## Features

- 🔍 **Search Tech Topics**: Enter any technology topic to get the latest news
- 📰 **Top 3 Stories**: View brief summaries of the 3 most relevant news stories
- 📖 **Detailed Summaries**: Click "More Info" to read full article details
- 🔗 **Direct Links**: Access the original articles directly from the news sources
- 🎨 **Modern UI**: Beautiful, responsive design with smooth animations
- ⚡ **Real-time Updates**: Always pulls the latest tech news via NewsAPI

## Tech Stack

**Backend:**
- Node.js with Express.js
- Axios for API calls
- CORS support for frontend communication
- Environment configuration with dotenv

**Frontend:**
- React 18
- CSS3 with modern styling and animations
- Axios for API requests
- Responsive design

**API:**
- NewsAPI.org for news data

## Project Structure

```
tech-news-bot/
├── backend/
│   ├── routes/
│   │   └── newsRoutes.js      # News API endpoints
│   ├── server.js              # Express server configuration
│   ├── package.json           # Backend dependencies
│   └── .env.example           # Environment variables template
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ChatBot.js        # Main chatbot component
│   │   │   ├── NewsResults.js    # Results display component
│   │   │   ├── NewsCard.js       # Individual news card
│   │   │   └── ArticleDetail.js  # Detailed article view
│   │   ├── styles/
│   │   │   ├── ChatBot.css       # Chatbot styles
│   │   │   ├── NewsResults.css   # Results styles
│   │   │   ├── NewsCard.css      # Card styles
│   │   │   └── ArticleDetail.css # Detail view styles
│   │   ├── App.js             # Main app component
│   │   ├── App.css            # App styles
│   │   ├── index.js           # React entry point
│   │   └── index.css          # Global styles
│   ├── public/
│   │   └── index.html         # HTML template
│   └── package.json           # Frontend dependencies
├── package.json               # Root package.json
└── .gitignore
```

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- NewsAPI.org API key (get it for free at [https://newsapi.org](https://newsapi.org))

### Step 1: Get a NewsAPI Key

1. Visit [https://newsapi.org](https://newsapi.org)
2. Sign up for a free account
3. Copy your API key

### Step 2: Clone and Install Dependencies

```bash
# Navigate to the project directory
cd tech-news-bot

# Install dependencies for both backend and frontend
npm install
# or
yarn install-all
```

### Step 3: Configure Environment Variables

1. Copy the `.env.example` file to `.env` in the backend folder:

```bash
cd backend
cp .env.example .env
```

2. Edit `backend/.env` and add your NewsAPI key:

```
PORT=5000
NEWS_API_KEY=your_newsapi_key_here
```

### Step 4: Run the Application

**Option A: Run both backend and frontend together**

From the root directory:

```bash
npm run dev
```

This will start:
- Backend server on `http://localhost:5000`
- Frontend on `http://localhost:3000`

**Option B: Run separately**

Terminal 1 - Backend:
```bash
cd backend
npm start
```

Terminal 2 - Frontend:
```bash
cd frontend
npm start
```

### Step 5: Open in Browser

Navigate to `http://localhost:3000` in your browser.

## Usage

1. **Enter a topic**: Type a technology topic (e.g., "artificial intelligence", "blockchain", "quantum computing")
2. **View summaries**: See the top 5 news stories with brief summaries
3. **Get more info**: Click "More Info" on any card for detailed article information
4. **Read full story**: Click "Read Full Story" to visit the original article on the news source

## Available Scripts

**Backend:**
- `npm start` - Start the Express server
- `npm run dev` - Start with nodemon (auto-reload on changes)

**Frontend:**
- `npm start` - Start React development server
- `npm run build` - Create production build

**Root:**
- `npm run dev` - Run both backend and frontend concurrently
- `npm run build` - Build both backend and frontend

## API Endpoints

### Search for News
- **POST** `/api/news/search`
- Body: `{ "topic": "artificial intelligence" }`
- Returns: Top 5 articles with brief summaries

### Get Article Details
- **GET** `/api/news/article/:id?topic=query`
- Returns: Full article details including content and metadata

### Health Check
- **GET** `/api/health`
- Returns: Server status

## Configuration

### Environment Variables

Create a `.env` file in the backend folder with:

```
PORT=5000                          # Server port
NEWS_API_KEY=your_api_key_here     # NewsAPI.org key
```

## Features in Detail

### Smart Summarization
- Brief summaries (150 characters) for quick browsing
- Full content preview on detailed view
- Source attribution for every article

### Responsive Design
- Mobile-friendly interface
- Adapts to all screen sizes
- Touch-friendly buttons and interactions

### Modern UI/UX
- Gradient background
- Smooth animations and transitions
- Card-based layout
- Clear visual hierarchy

## Troubleshooting

### "Failed to fetch news"
- Check your NewsAPI key is correct in `.env`
- Verify your internet connection
- Ensure the backend server is running

### Frontend can't connect to backend
- Make sure backend is running on port 5000
- Check that CORS is enabled
- Verify the proxy setting in `frontend/package.json`

### Port already in use
- Change `PORT` in `backend/.env` to a different port
- Update the proxy URL in `frontend/package.json` accordingly

## Future Enhancements

- [ ] User accounts and saved articles
- [ ] Multiple language support
- [ ] Article filtering by date range
- [ ] Keyword highlighting
- [ ] Share articles functionality
- [ ] Dark mode toggle
- [ ] Article source preferences
- [ ] Trending topics sidebar

## License

This project is open source and available under the MIT License.

## Support

For issues or questions, please refer to the repository documentation or create an issue.

---

**Powered by NewsAPI.org** - The #1 API for breaking news headlines and articles
