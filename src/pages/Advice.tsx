import React, { useEffect, useState } from 'react';
import { fetchCareerAdvice } from '../services/api';

interface AdviceArticle {
  id: string;
  title: string;
  summary: string;
  content: string;
  category: string;
}

const fallbackArticles: AdviceArticle[] = [
  { id: '1', title: 'Build a focused job-search routine', summary: 'Turn a broad search into a repeatable weekly process.', content: 'Set targets, tailor applications, and reserve time for follow-up.', category: 'Job search' },
  { id: '2', title: 'Prepare concise interview stories', summary: 'Communicate your impact with specific examples.', content: 'Explain the situation, your actions, and the outcome.', category: 'Interviewing' }
];

const Advice: React.FC = () => {
  const [articles, setArticles] = useState<AdviceArticle[]>(fallbackArticles);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCareerAdvice().then((result) => {
      if (Array.isArray(result?.items) && result.items.length) setArticles(result.items);
    }).catch(() => {
      setArticles(fallbackArticles);
    }).finally(() => setLoading(false));
  }, []);

  return (
    <section className="page-section advice-page">
      <div className="page-heading"><div><p className="eyebrow">Career library</p><h1>Make the next step clearer</h1></div></div>
      {loading && <div className="status-state">Loading career advice...</div>}
      {!loading && <div className="advice-grid">{articles.map((article) => <article className="advice-card" key={article.id}><span>{article.category}</span><h2>{article.title}</h2><p>{article.summary}</p><button type="button">Read article</button></article>)}</div>}
    </section>
  );
};

export default Advice;