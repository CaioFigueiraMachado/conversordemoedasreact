import React, { useState, useEffect } from 'react';
import { getNewsForCurrency } from '../api/news';
import { Loading } from './Loading';
import { ErrorMessage } from './ErrorMessage';
import { ExternalLink } from 'lucide-react';

export const NewsList = ({ currency }) => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchNews = async () => {
      setLoading(true);
      setError(null);
      try {
        const articles = await getNewsForCurrency(currency);
        setNews(articles);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, [currency]);

  return (
    <div className="glass-panel animate-fade-in flex-col mt-4" style={{ height: '100%' }}>
      <h3 className="text-gradient mb-4">Notícias Relacionadas ({currency})</h3>
      
      <div style={{ flex: 1, overflowY: 'auto', paddingRight: '8px' }}>
        {loading ? (
          <Loading text="Buscando notícias..." />
        ) : error ? (
          <ErrorMessage message={error} />
        ) : news.length === 0 ? (
          <p className="text-muted text-center py-8">Nenhuma notícia encontrada no momento.</p>
        ) : (
          <div className="flex-col gap-4">
            {news.map((article, index) => (
              <a 
                key={index} 
                href={article.url} 
                target="_blank" 
                rel="noopener noreferrer"
                style={{
                  display: 'block',
                  padding: '16px',
                  background: 'var(--bg-secondary)',
                  borderRadius: '12px',
                  textDecoration: 'none',
                  color: 'inherit',
                  transition: 'var(--transition)',
                  border: '1px solid transparent'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--accent-color)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'transparent';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' }}>
                  <h4 style={{ fontSize: '1rem', lineHeight: '1.4', marginBottom: '8px' }}>{article.title}</h4>
                  <ExternalLink size={16} color="var(--text-secondary)" style={{ flexShrink: 0, marginTop: '4px' }} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="text-xs text-accent">{article.source.name}</span>
                  <span className="text-xs text-muted">
                    {new Date(article.publishedAt).toLocaleDateString('pt-BR')}
                  </span>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
