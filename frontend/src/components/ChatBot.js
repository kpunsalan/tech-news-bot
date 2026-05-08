import React, { useState } from 'react';
import axios from 'axios';
import '../styles/ChatBot.css';
import NewsResults from './NewsResults';
import ArticleDetail from './ArticleDetail';

function ChatBot() {
  const [topic, setTopic] = useState('');
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [currentView, setCurrentView] = useState('home'); // home, results, detail

  const handleSearch = async (e) => {
    e.preventDefault();
    
    if (!topic.trim()) {
      setError('Please enter a technology topic');
      return;
    }

    setLoading(true);
    setError('');
    setArticles([]);

    try {
      const response = await axios.post('/api/news/search', { topic });
      setArticles(response.data.articles);
      setCurrentView('results');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to fetch news. Please check your API key.');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleViewDetails = async (articleId) => {
    setLoading(true);
    try {
      const response = await axios.get(`/api/news/article/${articleId}`, {
        params: { topic },
      });
      setSelectedArticle(response.data);
      setCurrentView('detail');
    } catch (err) {
      setError('Failed to fetch article details');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    setCurrentView('results');
    setSelectedArticle(null);
  };

  return (
    <div className="chatbot-container">
      <header className="header">
        <h1>📰 Tech News Bot</h1>
        <p>Your AI-powered tech news summarizer</p>
      </header>

      {currentView === 'home' && (
        <div className="search-section">
          <form onSubmit={handleSearch} className="search-form">
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="Enter a tech topic (e.g., AI, blockchain, quantum computing)"
              className="search-input"
            />
            <button type="submit" className="search-button" disabled={loading}>
              {loading ? 'Searching...' : 'Search News'}
            </button>
          </form>
          {error && <div className="error-message">{error}</div>}
        </div>
      )}

      {currentView === 'results' && (
        <>
          <div className="back-button-container">
            <button onClick={() => setCurrentView('home')} className="back-button">
              ← New Search
            </button>
          </div>
          <NewsResults
            topic={topic}
            articles={articles}
            loading={loading}
            onViewDetails={handleViewDetails}
            error={error}
          />
        </>
      )}

      {currentView === 'detail' && selectedArticle && (
        <ArticleDetail article={selectedArticle} onBack={handleBack} />
      )}

      <footer className="footer">
        <p>Powered by NewsAPI.org</p>
      </footer>
    </div>
  );
}

export default ChatBot;
