import { useEffect, useMemo, useState } from 'react';
import { CalendarDays, Search, X } from 'lucide-react';
import { createClient } from '@supabase/supabase-js';
import { routeContent } from '../data/site.js';
import PageHeader from './PageHeader.jsx';
import Reveal from './Reveal.jsx';
import TelemetryDivider from './TelemetryDivider.jsx';

const formatDate = (value) => {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? 'Date unavailable' : date.toLocaleDateString('en', { year: 'numeric', month: 'long', day: 'numeric' });
};

const articleText = (content) => String(content ?? '').split(/!\[([^\]]*)\]\(([^)]+)\)/g).map((part, index, parts) => {
  if (index % 3 === 0) return part ? <p key={index}>{part}</p> : null;
  if (index % 3 === 2) {
    const alt = parts[index - 1] || 'Article image';
    return <figure key={index}><img src={part} alt={alt} loading="lazy" /></figure>;
  }
  return null;
});

const Blog = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedArticle, setSelectedArticle] = useState(null);

  const supabase = useMemo(() => {
    const url = import.meta.env.VITE_DATABASE_URL;
    const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
    if (!url || !anonKey) return null;
    try { return createClient(url, anonKey); } catch { return null; }
  }, []);

  useEffect(() => {
    let active = true;
    const load = async () => {
      if (!supabase) {
        setError(routeContent.blog.error);
        setLoading(false);
        return;
      }
      try {
        const { data, error: queryError } = await supabase.from('articles').select('*').order('created_at', { ascending: false });
        if (queryError) throw queryError;
        if (active) setArticles(data || []);
      } catch {
        if (active) setError(routeContent.blog.error);
      } finally {
        if (active) setLoading(false);
      }
    };
    load();
    return () => { active = false; };
  }, [supabase]);

  useEffect(() => {
    if (!selectedArticle) return undefined;
    const handleKeyDown = (event) => { if (event.key === 'Escape') setSelectedArticle(null); };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedArticle]);

  const filteredArticles = articles.filter((article) => `${article.title || ''} ${article.content || ''} ${article.author || ''}`.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="inner-page blog-page">
      <PageHeader {...routeContent.blog} />
      <section className="section-frame inner-index-section">
        <div className="blog-tools">
          <label htmlFor="article-search"><Search size={16} aria-hidden="true" /><span className="visually-hidden">{routeContent.blog.searchLabel}</span></label>
          <input id="article-search" type="search" placeholder={routeContent.blog.searchPlaceholder} value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} />
          <span className="blog-record-count">{String(filteredArticles.length).padStart(2, '0')} {routeContent.blog.recordLabel}</span>
        </div>
        <TelemetryDivider />

        {loading && <p className="empty-state" role="status">{routeContent.blog.loading}</p>}
        {!loading && error && <p className="empty-state" role="status">{error}</p>}
        {!loading && !error && filteredArticles.length === 0 && <p className="empty-state">{routeContent.blog.empty}</p>}

        {!loading && !error && filteredArticles.length > 0 && (
          <div className="article-grid">
            {filteredArticles.map((article, index) => (
              <Reveal key={article.id || `${article.title}-${index}`} as="article" className="article-card" delay={Math.min(index % 4, 3) * 0.05}>
                {article.image && <img className="article-image" src={article.image} alt="" loading="lazy" />}
                <div className="article-meta"><span><CalendarDays size={13} aria-hidden="true" />{formatDate(article.created_at)}</span>{article.author && <span>{article.author}</span>}</div>
                <h2>{article.title || routeContent.blog.untitled}</h2>
                <p>{article.excerpt || String(article.content || '').replace(/!\[[^\]]*\]\([^)]+\)/g, '').slice(0, 190)}</p>
                <button type="button" className="text-link" onClick={() => setSelectedArticle(article)}>{routeContent.blog.readAction} <span aria-hidden="true">↗</span></button>
              </Reveal>
            ))}
          </div>
        )}
      </section>

      {selectedArticle && (
        <div className="article-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedArticle(null); }}>
          <article className="article-modal" role="dialog" aria-modal="true" aria-labelledby="article-modal-title">
            <button className="modal-close" type="button" onClick={() => setSelectedArticle(null)} aria-label={routeContent.blog.closeAction}><X size={19} /></button>
            <span className="section-index">{formatDate(selectedArticle.created_at)}</span>
            <h2 id="article-modal-title">{selectedArticle.title || routeContent.blog.untitled}</h2>
            <div className="article-content">{articleText(selectedArticle.content)}</div>
          </article>
        </div>
      )}
    </div>
  );
};

export default Blog;
