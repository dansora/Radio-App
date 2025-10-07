
import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import { NewsArticle } from '../types';

// Mock data, in a real app this would come from an API
const featuredNews: NewsArticle[] = [
    { id: 1, title: 'Revoluție în tehnologie: Noul AI schimbă regulile jocului', category: 'tech', summary: 'O nouă tehnologie AI promite să redefinească interacțiunea om-mașină.', link: '/news', imageUrl: 'https://picsum.photos/seed/tech1/400/200' },
    { id: 2, title: 'Finala campionatului: Tensiune maximă pe teren', category: 'sport', summary: 'Echipele se pregătesc pentru meciul decisiv al sezonului.', link: '/news', imageUrl: 'https://picsum.photos/seed/sport1/400/200' },
    { id: 3, title: 'Prognoza Meteo', category: 'vreme', summary: 'Consultă starea vremii și avertizările pentru zona ta.', link: '/news', imageUrl: 'https://picsum.photos/seed/meteo1/400/200' },
];

const HomePage: React.FC = () => {
  const categoryMap = {
    tech: 'știri',
    sport: 'sport',
    vreme: 'meteo',
  };

  return (
    <div className="space-y-8">
      <Header title={<>Bun venit la<br />Radio Vocea Românilor</>} subtitle="Radioul tuturor românilor" />

      <div className="p-6 bg-white rounded-lg shadow-lg backdrop-blur-sm animate-slide-up text-brand-blue">
        <h2 className="text-2xl font-headings font-bold mb-3 text-gold-accent">Live Acum</h2>
        <p className="text-lg mb-4">"Dimineți cu Energie" - cu DJ Alex</p>
        <Link to="/radio" className="inline-block bg-gold-accent text-brand-blue font-bold py-3 px-6 rounded-full hover:bg-yellow-300 transition-colors duration-300 transform hover:scale-105">
          Ascultă Live
        </Link>
      </div>

      <div className="space-y-6">
        <div className="flex justify-between items-center animate-slide-up" style={{ animationDelay: '100ms' }}>
             <h2 className="text-2xl font-headings font-bold text-gold-accent">Știri de ultimă oră</h2>
             <Link to="/news" className="text-gold-accent hover:underline">Vezi toate</Link>
        </div>
       
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredNews.map((article, index) => {
                const targetCategory = categoryMap[article.category as keyof typeof categoryMap] || 'știri';
                return (
                    <Link
                        to={article.link}
                        state={{ category: targetCategory }}
                        key={article.id} 
                        className="block bg-white shadow-md rounded-lg overflow-hidden group animate-slide-up hover:bg-gray-50 transition-colors text-brand-blue"
                        style={{ animationDelay: `${200 + index * 100}ms` }}
                    >
                        <img src={article.imageUrl} alt={article.title} className="w-full h-32 object-cover" />
                        <div className="p-4">
                            <p className="text-xs font-bold uppercase text-gold-accent mb-1 tracking-wider">{article.category.charAt(0).toUpperCase() + article.category.slice(1)}</p>
                            <h3 className="font-bold text-lg mb-2 group-hover:text-gold-accent transition-colors">{article.title}</h3>
                            <p className="text-gray-600 text-sm">{article.summary}</p>
                        </div>
                    </Link>
                );
            })}
        </div>
      </div>
       <div className="text-center mt-8 animate-slide-up" style={{ animationDelay: '400ms' }}>
            <Link to="/login" className="text-sky-200 hover:text-gold-accent transition-colors">Ai deja cont? Autentifică-te</Link>
        </div>
    </div>
  );
};

export default HomePage;
