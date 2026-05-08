import React from 'react';
import '../styles/NewsResults.css';
import NewsCard from './NewsCard';

function NewsResults({ topic, articles, loading, onViewDetails, error }) {
  if (loading) {
    return <div className="loading">Loading news stories...</div>;
  }

  if (error) {
    return <div className="error-message">{error}</div>;
  }

  if (articles.length === 0) {
    return <div className="no-results">No articles found</div>;
  }

  return (
    <div className="news-results">
      <h2>Top 3 Stories about "{topic}"</h2>
      <div className="articles-grid">
        {articles.map((article) => (
          <NewsCard
            key={article.id}
            article={article}
            onViewDetails={onViewDetails}
          />
        ))}
      </div>
    </div>
  );
}

export default NewsResults;
