import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Header from '../components/Header';
import { usePlayer } from '../contexts/PlayerContext';

interface RssItem {
  title: string;
  pubDate: string;
  link: string;
  guid: string;
  thumbnail: string;
  description: string;
}

const categories = ['știri', 'sport', 'meteo'];

const rssFeeds = {
  'știri': 'https://www.digi24.ro/rss',
  'sport': 'https://www.digisport.ro/rss',
};

const NewsPage: React.FC = () => {
  const location = useLocation();
  const { isPlaying } = usePlayer();
  const [selectedCategory, setSelectedCategory] = useState(location.state?.category || 'știri');
  const [news, setNews] = useState<RssItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showScroll, setShowScroll] = useState(false);

  const showMiniPlayer = location.pathname !== '/radio' && isPlaying;

  useEffect(() => {
    const checkScrollTop = () => {
      if (!showScroll && window.pageYOffset > 300) {
        setShowScroll(true);
      } else if (showScroll && window.pageYOffset <= 300) {
        setShowScroll(false);
      }
    };

    window.addEventListener('scroll', checkScrollTop);
    return () => {
      window.removeEventListener('scroll', checkScrollTop);
    };
  }, [showScroll]);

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

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div>
      <Header title="Știri" subtitle="Fii la curent cu ultimele noutăți." />
      
      <div className="flex space-x-2 mb-6 overflow-x-auto pb-2 animate-fade-in">
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap shadow-sm ${
              selectedCategory === category
                ? 'bg-gold-accent text-brand-blue'
                : 'bg-white/80 text-brand-blue hover:bg-white'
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-brand-blue">
            <div className="bg-white shadow-md p-6 rounded-lg animate-slide-up">
                <h3 className="font-bold text-lg text-gold-accent mb-2">Avertizări RO</h3>
                <p className="text-gray-600 text-sm mb-4">
                    Vezi cele mai recente avertizări de fenomene meteorologice imediate emise de Administrația Națională de Meteorologie.
                </p>
                <a 
                    href="https://www.meteoromania.ro/avertizari-nowcasting/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-block bg-gold-accent text-brand-blue font-bold py-2 px-4 rounded-full hover:bg-yellow-300 transition-colors"
                >
                    Vezi Avertizări
                </a>
            </div>
             <div className="bg-white shadow-md p-6 rounded-lg animate-slide-up" style={{ animationDelay: '100ms' }}>
                <h3 className="font-bold text-lg text-gold-accent mb-2">Prognoza RO</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Vezi buletinul meteo detaliat pentru România de la Administrația Națională de Meteorologie.
                </p>
                <a 
                    href="https://www.meteoromania.ro/buletin-meteo/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-block bg-gold-accent text-brand-blue font-bold py-2 px-4 rounded-full hover:bg-yellow-300 transition-colors"
                >
                    Vezi Buletinul
                </a>
            </div>
             <div className="bg-white shadow-md p-6 rounded-lg animate-slide-up" style={{ animationDelay: '200ms' }}>
                <h3 className="font-bold text-lg text-gold-accent mb-2">Avertizări UK</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Consultă avertizările meteo pentru Regatul Unit emise de Met Office, serviciul național de meteorologie.
                </p>
                <a 
                    href="https://weather.metoffice.gov.uk/warnings-and-advice/uk-warnings#?date=today" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-block bg-gold-accent text-brand-blue font-bold py-2 px-4 rounded-full hover:bg-yellow-300 transition-colors"
                >
                    Vezi Avertizări
                </a>
            </div>
            <div className="bg-white shadow-md p-6 rounded-lg animate-slide-up" style={{ animationDelay: '300ms' }}>
                <h3 className="font-bold text-lg text-gold-accent mb-2">Prognoza UK</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Consultați prognoza meteo de la Met Office, serviciul național de meteorologie al Regatului Unit.
                </p>
                <a 
                    href="https://www.metoffice.gov.uk/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-block bg-gold-accent text-brand-blue font-bold py-2 px-4 rounded-full hover:bg-yellow-300 transition-colors"
                >
                    Vezi Prognoza
                </a>
            </div>
          </div>
        )}

        {!loading && !error && news.length > 0 && (
          <div className="space-y-4 text-brand-blue">
              {news.map((article, index) => (
                <a 
                  key={article.guid || article.link} 
                  href={article.link} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="block bg-white p-4 rounded-lg hover:bg-gray-50 transition-all duration-300 animate-slide-up shadow-sm"
                  style={{ animationDelay: `${index * 50}ms`}}
                >
                  <div className="flex items-start space-x-4">
                      {article.thumbnail && <img src={article.thumbnail} alt={article.title} className="w-24 h-24 object-cover rounded-md flex-shrink-0 bg-gray-300" />}
                      <div className="flex-grow">
                          <span className="text-xs text-gray-500">{new Date(article.pubDate).toLocaleString('ro-RO')}</span>
                          <h3 className="font-bold text-lg mt-1">{article.title}</h3>
                          <p className="text-gray-600 text-sm mt-1">{stripHtmlAndTruncate(article.description)}</p>
                      </div>
                  </div>
                </a>
              ))}
            </div>
        )}
      </div>

      {!loading && !error && news.length === 0 && selectedCategory !== 'meteo' && (
        <p className="text-center text-sky-200">Nu am găsit știri pentru această categorie.</p>
      )}

      {showScroll && (
        <button
          onClick={scrollTop}
          className={`fixed ${showMiniPlayer ? 'bottom-44' : 'bottom-20'} right-4 z-30 p-3 bg-gold-accent text-brand-blue rounded-full shadow-lg hover:bg-yellow-300 transition-transform transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-yellow-300 animate-fade-in`}
          aria-label="Scroll to top"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
          </svg>
        </button>
      )}

    </div>
  );
};

export default NewsPage;