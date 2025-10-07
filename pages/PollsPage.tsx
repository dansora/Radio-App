import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import { Poll } from '../types';
import { usePlayer } from '../contexts/PlayerContext';
import { useLocation } from 'react-router-dom';

const initialPolls: Poll[] = [
  {
    id: 1,
    question: 'Care sînt emisiunile informative preferate?',
    options: [
      { id: 1, text: 'Actualități și Muzică', votes: 112 },
      { id: 2, text: 'Cafeaua Dimineții', votes: 145 },
      { id: 3, text: 'Civica', votes: 67 },
      { id: 4, text: 'Cabinet Medical Radio', votes: 88 },
      { id: 5, text: 'Laborator Tehnic', votes: 43 },
      { id: 6, text: 'Repere Economice', votes: 91 },
      { id: 7, text: 'Biroul Juridic', votes: 102 },
    ],
  },
  {
    id: 2,
    question: 'Ce emisiuni muzicale vă plac?',
    options: [
      { id: 1, text: 'Maratonul Nopții', votes: 198 },
      { id: 2, text: 'Expres Muzical', votes: 172 },
      { id: 3, text: 'Cînt și Joc Românesc', votes: 215 },
      { id: 4, text: 'Piesa Asta Este HIT!', votes: 155 },
      { id: 5, text: 'Melodiile Serii', votes: 181 },
    ],
  },
  {
    id: 3,
    question: 'Ce Subiecte Vreți Să Dezbatem La Emisiunea VOCEA ROMÂNILOR?',
    options: [
        { id: 1, text: 'Acte necesare pentru pașaport', votes: 98 },
        { id: 2, text: 'Cum obținem cetățenia britanică?', votes: 121 },
        { id: 3, text: 'Cum lucrăm legal în UK?', votes: 115 },
    ],
  }
];

const PollsPage: React.FC = () => {
  const [polls, setPolls] = useState<Poll[]>(initialPolls);
  const [votedPolls, setVotedPolls] = useState<Set<number>>(new Set());
  const [suggestion, setSuggestion] = useState('');
  const [suggestionSubmitted, setSuggestionSubmitted] = useState(false);
  const [showScroll, setShowScroll] = useState(false);
  const { isPlaying } = usePlayer();
  const location = useLocation();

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

  const handleVote = (pollId: number, optionId: number) => {
    if (votedPolls.has(pollId)) return;

    setPolls(prevPolls =>
      prevPolls.map(poll => {
        if (poll.id === pollId) {
          return {
            ...poll,
            options: poll.options.map(option =>
              option.id === optionId ? { ...option, votes: option.votes + 1 } : option
            ),
          };
        }
        return poll;
      })
    );
    setVotedPolls(prevVotedPolls => new Set(prevVotedPolls).add(pollId));
  };

  const handleSuggestionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!suggestion.trim()) return;
    // Simulate sending data to the radio team
    console.log("New topic suggestion:", suggestion);
    setSuggestionSubmitted(true);
    setSuggestion('');
    setTimeout(() => setSuggestionSubmitted(false), 4000);
  };

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div>
      <Header title="Sondaje" subtitle="Opinia ta contează pentru noi!" />
      
      <div className="space-y-8">
        {polls.map((poll, index) => {
          const totalVotes = poll.options.reduce((sum, option) => sum + option.votes, 0);
          const hasVoted = votedPolls.has(poll.id);

          return (
            <div 
              key={poll.id} 
              className="bg-white shadow-md p-6 rounded-lg animate-slide-up text-brand-blue"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <h3 className="text-xl font-bold font-headings mb-4">{poll.question}</h3>
              <div className="space-y-3">
                {poll.options.map(option => {
                  const percentage = totalVotes > 0 ? (option.votes / totalVotes) * 100 : 0;
                  return (
                    <div key={option.id}>
                      {hasVoted ? (
                        <div className="relative h-10 flex items-center justify-between px-3 text-brand-blue font-medium rounded overflow-hidden bg-gray-100 animate-fade-in">
                          <div
                            className="absolute top-0 left-0 h-full bg-gold-accent"
                            style={{ width: `${percentage}%` }}
                          ></div>
                          <span className="relative z-10">{option.text}</span>
                          <span className="relative z-10 font-bold">{percentage.toFixed(1)}%</span>
                        </div>
                      ) : (
                        <button
                          onClick={() => handleVote(poll.id, option.id)}
                          className="w-full text-left p-3 bg-white text-brand-blue border-2 border-gray-200 rounded hover:border-gold-accent focus:border-gold-accent focus:outline-none transition-all font-medium"
                        >
                          {option.text}
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
              {hasVoted && <p className="text-right text-sm text-gray-500 mt-3">{totalVotes} voturi totale</p>}
              
              {poll.id === 3 && (
                <div className="mt-4 pt-4 border-t border-gray-200 animate-fade-in">
                  {suggestionSubmitted ? (
                    <p className="text-center text-green-600 font-medium animate-fade-in">Mulțumim! Am primit sugestia ta.</p>
                  ) : (
                    <form onSubmit={handleSuggestionSubmit}>
                      <label htmlFor="suggestion" className="block text-sm font-medium text-gray-700">Propune un subiect:</label>
                      <div className="mt-1 flex gap-2">
                          <input
                              type="text"
                              id="suggestion"
                              value={suggestion}
                              onChange={(e) => setSuggestion(e.target.value)}
                              className="flex-grow shadow-sm p-2 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gold-accent"
                              placeholder="Scrie aici..."
                          />
                          <button type="submit" className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-brand-blue bg-gold-accent hover:bg-yellow-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white focus:ring-gold-accent">
                              Trimite
                          </button>
                      </div>
                    </form>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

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

export default PollsPage;