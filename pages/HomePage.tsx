
import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import { NewsArticle } from '../types';

// Mock data, in a real app this would come from an API
const featuredNews: NewsArticle[] = [
    { id: 1, title: 'Revoluție în tehnologie: Noul AI schimbă regulile jocului', category: 'tech', summary: 'O nouă tehnologie AI promite să redefinească interacțiunea om-mașină.', link: '#', imageUrl: 'https://picsum.photos/seed/tech1/400/200' },
    { id: 2, title: 'Finala campionatului: Tensiune maximă pe teren', category: 'sport', summary: 'Echipele se pregătesc pentru meciul decisiv al sezonului.', link: '#', imageUrl: 'https://picsum.photos/seed/sport1/400/200' },
];

const HomePage: React.FC = () => {
  return (
    <div className="space-y-8">
      <Header title="Bun venit la RVR App" subtitle="radioul tuturor românilor" />

      <div className="p-6 bg-white/10 rounded-lg shadow-lg backdrop-blur-sm animate-slide-up">
        <h2 className="text-2xl font-headings font-bold mb-3 text-gold-accent">Live Acum</h2>
        <p className="text-lg mb-4">"Dimineți cu Energie" - cu DJ Alex</p>
        <Link to="/radio" className="inline-block bg-gold-accent text-marine-blue font-bold py-3 px-6 rounded-full hover:bg-yellow-300 transition-colors duration-300 transform hover:scale-105">
          Ascultă Live
        </Link>
      </div>

      <div className="space-y-6">
        <div className="flex justify-between items-center animate-slide-up" style={{ animationDelay: '100ms' }}>
             <h2 className="text-2xl font-headings font-bold text-gold-accent">Știri de ultimă oră</h2>
             <Link to="/news" className="text-gold-accent hover:underline">Vezi toate</Link>
        </div>
       
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredNews.map((article, index) => (
                <div 
                    key={article.id} 
                    className="bg-white/5 rounded-lg overflow-hidden group animate-slide-up"
                    style={{ animationDelay: `${200 + index * 100}ms` }}
                >
                    <img src={article.imageUrl} alt={article.title} className="w-full h-32 object-cover" />
                    <div className="p-4">
                        <h3 className="font-bold text-lg mb-2 group-hover:text-gold-accent transition-colors">{article.title}</h3>
                        <p className="text-gray-300 text-sm">{article.summary}</p>
                    </div>
                </div>
            ))}
        </div>
      </div>
       <div className="text-center mt-8 animate-slide-up" style={{ animationDelay: '400ms' }}>
            <Link to="/login" className="text-gray-300 hover:text-gold-accent transition-colors">Ai deja cont? Autentifică-te</Link>
        </div>
    </div>
  );
};

export default HomePage;