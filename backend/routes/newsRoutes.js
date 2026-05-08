const express = require('express');
const axios = require('axios');
const router = express.Router();

const NEWS_API_KEY = process.env.NEWS_API_KEY;
const NEWS_API_URL = 'https://newsapi.org/v2/everything';

// Helper function to truncate text
function truncateText(text, maxLength = 150) {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
}

// Endpoint to search for top tech news stories
router.post('/search', async (req, res) => {
  try {
    const { topic } = req.body;

    if (!topic) {
      return res.status(400).json({ error: 'Topic is required' });
    }

    if (!NEWS_API_KEY) {
      return res.status(500).json({ error: 'NEWS_API_KEY not configured' });
    }

    const response = await axios.get(NEWS_API_URL, {
      params: {
        q: topic,
        sortBy: 'relevance',
        language: 'en',
        apiKey: NEWS_API_KEY,
        pageSize: 3,
      },
    });

    // Process articles to include brief summaries
    const articles = response.data.articles.slice(0, 3).map((article, index) => ({
      id: index + 1,
      title: article.title,
      briefSummary: truncateText(article.description || article.content, 150),
      source: article.source.name,
      publishedAt: article.publishedAt,
      urlToImage: article.urlToImage,
      url: article.url,
    }));

    res.json({
      topic,
      articles,
      totalResults: articles.length,
    });
  } catch (error) {
    console.error('Error fetching news:', error.message);
    res.status(500).json({
      error: 'Failed to fetch news',
      details: error.message,
    });
  }
});

// Endpoint to get detailed information about a specific article
router.get('/article/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { topic } = req.query;

    if (!topic) {
      return res.status(400).json({ error: 'Topic query parameter is required' });
    }

    if (!NEWS_API_KEY) {
      return res.status(500).json({ error: 'NEWS_API_KEY not configured' });
    }

    const response = await axios.get(NEWS_API_URL, {
      params: {
        q: topic,
        sortBy: 'relevance',
        language: 'en',
        apiKey: NEWS_API_KEY,
        pageSize: 5,
      },
    });

    const articles = response.data.articles.slice(0, 5);
    const article = articles[parseInt(id) - 1];

    if (!article) {
      return res.status(404).json({ error: 'Article not found' });
    }

    res.json({
      id: parseInt(id),
      title: article.title,
      source: article.source.name,
      author: article.author,
      publishedAt: article.publishedAt,
      description: article.description,
      content: article.content,
      url: article.url,
      urlToImage: article.urlToImage,
    });
  } catch (error) {
    console.error('Error fetching article details:', error.message);
    res.status(500).json({
      error: 'Failed to fetch article details',
      details: error.message,
    });
  }
});

module.exports = router;
