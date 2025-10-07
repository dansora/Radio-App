
import React from 'react';
import { usePlayer } from '../contexts/PlayerContext';
import { Link } from 'react-router-dom';

const MiniPlayer: React.FC = () => {
  const { isPlaying, nowPlaying, togglePlay } = usePlayer();

  return (
    <div className="fixed bottom-24 left-0 right-0 z-40 animate-slide-up">
       <div className="max-w-2xl mx-auto px-4">
        <Link to="/radio" className="flex items-center bg-white/80 backdrop-blur-lg rounded-lg shadow-2xl p-2 border border-gray-200/50 hover:bg-gray-50 transition-colors duration-300">
            <img src={nowPlaying.albumArtUrl} alt="Album Art" className="w-12 h-12 rounded-md object-cover flex-shrink-0" />
            <div className="flex-grow mx-3 overflow-hidden">
                <p className="font-bold text-brand-blue truncate">{nowPlaying.title}</p>
                <p className="text-sm text-gray-600 truncate">{nowPlaying.artist}</p>
            </div>
            <button 
                onClick={(e) => { 
                    e.preventDefault(); 
                    e.stopPropagation(); 
                    togglePlay(); 
                }} 
                className="p-2 bg-gold-accent text-brand-blue rounded-full transform hover:scale-110 transition-transform flex-shrink-0"
                aria-label={isPlaying ? "Pause" : "Play"}
            >
            {isPlaying ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 00-1 1v2a1 1 0 102 0V9a1 1 0 00-1-1zm6 0a1 1 0 00-1 1v2a1 1 0 102 0V9a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
            ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" /></svg>
            )}
            </button>
        </Link>
      </div>
    </div>
  );
};

export default MiniPlayer;