
import React, { useState, useEffect } from 'react';
import Header from '../components/Header';

interface RssItem {
  title: string;
  pubDate: string;
  link: string;
  guid: string;
  thumbnail: string;
  description: string;
}

const categories = ['ultimele știri', 'sport', 'meteo'];

const rssFeeds = {
  'ultimele știri': 'https://www.digi24.ro/rss',
  'sport': 'https://www.digisport.ro/rss',
};

const NewsPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('ultimele știri');
  const [news, setNews] = useState<RssItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (selectedCategory === 'meteo') {
      setNews([]);
      setLoading(false);
      setError(null);
      return;
    }

    const fetchNews = async () => {
      setLoading(true);
      setError(null);
      setNews([]);
      try {
        const feedKey = selectedCategory as keyof typeof rssFeeds;
        const feedUrl = rssFeeds[feedKey];
        const response = await fetch(`https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(feedUrl)}`);
        
        if (!response.ok) {
          throw new Error(`Eroare de rețea: ${response.status}`);
        }

        const data = await response.json();
        if (data.status !== 'ok') {
          throw new Error(data.message || 'Nu s-a putut prelua fluxul RSS.');
        }

        setNews(data.items || []);
      } catch (err) {
        const message = err instanceof Error ? err.message : 'A apărut o eroare necunoscută.';
        setError(`Nu am putut prelua știrile. Vă rugăm să încercați mai târziu.`);
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, [selectedCategory]);

  const stripHtmlAndTruncate = (html: string, length: number = 100) => {
    const text = html.replace(/<[^>]+>/g, '');
    return text.length > length ? text.substring(0, length) + '...' : text;
  };

  return (
    <div>
      <Header title="Știri" subtitle="Fii la curent cu ultimele noutăți." />
      
      <div className="flex space-x-2 mb-6 overflow-x-auto pb-2 animate-fade-in">
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
              selectedCategory === category
                ? 'bg-gold-accent text-marine-blue'
                : 'bg-white/10 hover:bg-white/20'
            }`}
          >
            {category.charAt(0).toUpperCase() + category.slice(1)}
          </button>
        ))}
      </div>

      {loading && <p className="text-center">Se încarcă știrile...</p>}
      {error && <p className="text-center text-red-400">{error}</p>}
      
      <div key={selectedCategory}>
        {selectedCategory === 'meteo' && !loading && (
          <div className="bg-white/5 p-6 rounded-lg animate-slide-up">
              <h3 className="font-bold text-lg text-gold-accent mb-2">Avertizări Meteo Nowcasting</h3>
              <p className="text-gray-300 text-sm mb-4">
                  Vezi cele mai recente avertizări de fenomene meteorologice imediate emise de Administrația Națională de Meteorologie.
              </p>
              <a 
                  href="https://www.meteoromania.ro/avertizari-nowcasting/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-block bg-gold-accent text-marine-blue font-bold py-2 px-4 rounded-full hover:bg-yellow-300 transition-colors"
              >
                  Vezi Avertizări
              </a>
          </div>
        )}

        {!loading && !error && news.length > 0 && (
          <div className="space-y-4">
              {news.map((article, index) => (
                <a 
                  key={article.guid || article.link} 
                  href={article.link} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="block bg-white/5 p-4 rounded-lg hover:bg-white/10 transition-all duration-300 animate-slide-up"
                  style={{ animationDelay: `${index * 50}ms`}}
                >
                  <div className="flex items-start space-x-4">
                      {article.thumbnail && <img src={article.thumbnail} alt={article.title} className="w-24 h-24 object-cover rounded-md flex-shrink-0 bg-gray-700" />}
                      <div className="flex-grow">
                          <span className="text-xs text-gray-400">{new Date(article.pubDate).toLocaleString('ro-RO')}</span>
                          <h3 className="font-bold text-lg mt-1">{article.title}</h3>
                          <p className="text-gray-300 text-sm mt-1">{stripHtmlAndTruncate(article.description)}</p>
                      </div>
                  </div>
                </a>
              ))}
            </div>
        )}
      </div>

      {!loading && !error && news.length === 0 && selectedCategory !== 'meteo' && (
        <p className="text-center text-gray-400">Nu am găsit știri pentru această categorie.</p>
      )}

    </div>
  );
};

export default NewsPage;