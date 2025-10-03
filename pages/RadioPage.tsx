
import React, { useState, useRef, useEffect, useCallback } from 'react';
import Header from '../components/Header';
import { generateDjBanter } from '../services/geminiService';

const RadioPage: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.75);
  const [nowPlaying, setNowPlaying] = useState({
    title: 'Flori de plastic',
    artist: 'Marius Moga',
    albumArtUrl: 'https://picsum.photos/seed/song-cover/200',
  });

  const [banterTopic, setBanterTopic] = useState('');
  const [generatedBanter, setGeneratedBanter] = useState('');
  const [isLoadingBanter, setIsLoadingBanter] = useState(false);
  
  const audioRef = useRef<HTMLAudioElement>(null);
  const streamUrl = 'https://stream.zeno.fm/355eg6c0txhvv';

  // Effect to synchronize the audio element's state with the `isPlaying` state
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      if (audio.src !== streamUrl) {
        audio.src = streamUrl;
      }
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch(error => {
          console.error("Audio play failed:", error);
          setIsPlaying(false);
        });
      }
    } else {
      audio.pause();
      audio.src = ''; 
    }
  }, [isPlaying]);

  // Effect to update volume
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
  };

  const handleGenerateBanter = useCallback(async () => {
    if (!banterTopic.trim()) return;
    setIsLoadingBanter(true);
    setGeneratedBanter('');
    try {
      const banter = await generateDjBanter(banterTopic);
      setGeneratedBanter(banter);
    } catch (error) {
      setGeneratedBanter('A apărut o eroare la generarea textului. Încearcă din nou.');
    } finally {
      setIsLoadingBanter(false);
    }
  }, [banterTopic]);

  return (
    <div>
      <Header title="Radio Live" subtitle="Muzică non-stop și emisiuni live." />
      
      <div className="max-w-md mx-auto p-6 bg-white/10 rounded-2xl shadow-2xl backdrop-blur-lg flex flex-col items-center space-y-6 animate-slide-up">
        <div className="w-48 h-48 bg-marine-blue rounded-full flex items-center justify-center shadow-lg">
          <img src={nowPlaying.albumArtUrl} alt="Coperta Album" className="w-44 h-44 rounded-full object-cover" />
        </div>
        
        <div className="text-center">
          <h2 className="text-2xl font-bold font-headings">{nowPlaying.title}</h2>
          <p className="text-gray-300 mt-1">{nowPlaying.artist}</p>
        </div>
        
        <button onClick={togglePlayPause} className="p-4 bg-gold-accent text-marine-blue rounded-full hover:bg-yellow-300 transition-colors duration-300 transform hover:scale-110">
          {isPlaying ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 00-1 1v2a1 1 0 102 0V9a1 1 0 00-1-1zm6 0a1 1 0 00-1 1v2a1 1 0 102 0V9a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" /></svg>
          )}
        </button>

        <div className="w-full flex items-center space-x-3">
            <span>Volum</span>
            <input 
                type="range" 
                min="0" 
                max="1" 
                step="0.01" 
                value={volume}
                onChange={handleVolumeChange}
                className="w-full h-2 bg-gray-600 rounded-lg appearance-none cursor-pointer accent-gold-accent"
            />
        </div>
        <audio ref={audioRef} preload="none"></audio>
      </div>

      <div className="mt-10 max-w-md mx-auto p-6 bg-white/10 rounded-2xl shadow-2xl animate-slide-up" style={{ animationDelay: '100ms' }}>
        <h3 className="text-xl font-headings font-bold text-gold-accent mb-4">Generator de Vorbe pentru DJ (AI)</h3>
        <p className="text-sm text-gray-300 mb-4">Scrie un subiect și lasă AI-ul să genereze un text scurt pe care DJ-ul l-ar putea spune în direct!</p>
        <div className="space-y-4">
          <input 
            type="text" 
            value={banterTopic}
            onChange={(e) => setBanterTopic(e.target.value)}
            placeholder="Ex: Vremea de afară, ultimul film vizionat"
            className="w-full p-3 bg-marine-blue border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-gold-accent"
          />
          <button onClick={handleGenerateBanter} disabled={isLoadingBanter} className="w-full bg-gold-accent text-marine-blue font-bold py-2 px-4 rounded-md hover:bg-yellow-300 disabled:bg-gray-500 disabled:cursor-not-allowed transition-colors">
            {isLoadingBanter ? 'Se generează...' : 'Generează Text'}
          </button>
          {generatedBanter && (
            <div className="mt-4 p-4 bg-marine-blue rounded-md border border-gray-700 animate-fade-in">
              <p className="whitespace-pre-wrap">{generatedBanter}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RadioPage;
