import React from 'react';
import '../styles/NewsCard.css';

function NewsCard({ article, onViewDetails }) {
  return (
    <div className="news-card">
      {article.urlToImage && (
        <img src={article.urlToImage} alt={article.title} className="article-image" />
      )}
      <div className="card-content">
        <h3 className="article-title">{article.title}</h3>
        <p className="article-source">{article.source}</p>
        <p className="article-summary">{article.briefSummary}</p>
        <div className="card-actions">
          <button
            onClick={() => onViewDetails(article.id)}
            className="detail-button"
          >
            More Info
          </button>
          <a
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="link-button"
          >
            Read Full Story →
          </a>
        </div>
      </div>
    </div>
  );
}

export default NewsCard;
