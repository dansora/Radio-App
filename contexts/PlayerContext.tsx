import React, { createContext, useState, useRef, useEffect, useContext, ReactNode, useCallback } from 'react';

interface NowPlaying {
  title: string;
  artist: string;
  albumArtUrl: string;
}

interface PlayerContextType {
  isPlaying: boolean;
  volume: number;
  nowPlaying: NowPlaying;
  togglePlay: () => void;
  setVolume: (volume: number) => void;
}

const PlayerContext = createContext<PlayerContextType | undefined>(undefined);

const streamUrl = 'https://stream.zeno.fm/355eg6c0txhvv';
const defaultNowPlaying: NowPlaying = {
  title: 'RVR Radio',
  artist: 'Live Stream',
  albumArtUrl: 'https://picsum.photos/seed/radio-art/200',
};

export const PlayerProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolumeState] = useState(0.5);
  const [nowPlaying, setNowPlaying] = useState<NowPlaying>(defaultNowPlaying);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const fetchMetadata = useCallback(async () => {
    const streamId = streamUrl.split('/').pop();
    if (!streamId) return;

    try {
      // Added a timestamp for cache-busting to ensure fresh data
      const metadataUrl = `https://stream.zeno.fm/nowplaying/${streamId}?_=${new Date().getTime()}`;
      const response = await fetch(metadataUrl);
      if (!response.ok) {
        if (response.status !== 404) { // Don't log 404s as errors if metadata is just unavailable
          console.error(`Failed to fetch metadata: ${response.status}`);
        }
        return;
      }
      const data = await response.json();
      
      const fullTitle = (data.title || data.song || '').trim();
      const albumArt = data.album_art || defaultNowPlaying.albumArtUrl;
      
      let newTitle = defaultNowPlaying.title;
      let newArtist = defaultNowPlaying.artist;

      // Robustly parse title and artist
      if (fullTitle) {
          const parts = fullTitle.split(' - ');
          if (parts.length > 1) {
              newArtist = parts[0].trim();
              newTitle = parts.slice(1).join(' - ').trim();
          } else {
              newTitle = fullTitle;
              newArtist = defaultNowPlaying.artist; // Reset artist if no separator
          }
      }

      setNowPlaying(current => {
        // Only update if the title, artist, or album art has changed.
        if (current.title !== newTitle || current.artist !== newArtist || current.albumArtUrl !== albumArt) {
          return {
            title: newTitle,
            artist: newArtist,
            albumArtUrl: albumArt,
          };
        }
        return current;
      });
    } catch (error) {
      console.error("Error fetching metadata:", error);
    }
  }, []);
  
  // Metadata fetcher effect
  useEffect(() => {
    fetchMetadata();
    const intervalId = setInterval(fetchMetadata, 15000);
    return () => clearInterval(intervalId);
  }, [fetchMetadata]);

  // Audio element management
  useEffect(() => {
    // Create a single audio element instance for the app's lifecycle
    if (!audioRef.current) {
        audioRef.current = new Audio();
        audioRef.current.preload = 'none';
    }

    const audio = audioRef.current;
    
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
      // We clear the src when paused to stop buffering in the background
      audio.src = ''; 
    }
  }, [isPlaying]);
  
  // Volume control effect
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  const togglePlay = () => {
    setIsPlaying(prev => !prev);
  };

  const setVolume = (newVolume: number) => {
    setVolumeState(newVolume);
  };
  
  const value = {
    isPlaying,
    volume,
    nowPlaying,
    togglePlay,
    setVolume,
  };

  return (
    <PlayerContext.Provider value={value}>
      {children}
    </PlayerContext.Provider>
  );
};

export const usePlayer = (): PlayerContextType => {
  const context = useContext(PlayerContext);
  if (context === undefined) {
    throw new Error('usePlayer must be used within a PlayerProvider');
  }
  return context;
};