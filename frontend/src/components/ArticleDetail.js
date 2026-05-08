import React from 'react';
import '../styles/ArticleDetail.css';

function ArticleDetail({ article, onBack }) {
  return (
    <div className="article-detail">
      <button onClick={onBack} className="back-button">
        ← Back to Results
      </button>

      <div className="detail-content">
        {article.urlToImage && (
          <img src={article.urlToImage} alt={article.title} className="detail-image" />
        )}

        <h1 className="detail-title">{article.title}</h1>

        <div className="article-meta">
          <span className="source">📍 {article.source}</span>
          <span className="published">📅 {new Date(article.publishedAt).toLocaleDateString()}</span>
          {article.author && <span className="author">✍️ {article.author}</span>}
        </div>

        <div className="article-body">
          <h2>Summary</h2>
          <p>{article.description}</p>

          {article.content && (
            <>
              <h2>Full Article</h2>
              <p>{article.content}</p>
            </>
          )}
        </div>

        <div className="article-links">
          <a
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="read-full-button"
          >
            Read Full Article on {article.source}
          </a>
        </div>
      </div>
    </div>
  );
}

export default ArticleDetail;
