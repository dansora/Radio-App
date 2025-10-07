
import React from 'react';
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom';
import BottomNav from './components/BottomNav';
import HomePage from './pages/HomePage';
import RadioPage from './pages/RadioPage';
import NewsPage from './pages/NewsPage';
import UploadPage from './pages/UploadPage';
import PollsPage from './pages/PollsPage';
import ContactPage from './pages/FeedbackPage';
import LoginPage from './pages/LoginPage';
import { PlayerProvider, usePlayer } from './contexts/PlayerContext';
import MiniPlayer from './components/MiniPlayer';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

const AppContent: React.FC = () => {
  const location = useLocation();
  // We consume the player context here to ensure this component re-renders when isPlaying changes.
  const player = usePlayer();
  // Show the mini player if we're not on the radio page AND music is playing.
  const showMiniPlayer = location.pathname !== '/radio' && player.isPlaying;

  return (
    <div className="bg-marine-blue text-white min-h-screen font-body">
      {/* Adjust bottom padding to make space for the mini player when it's visible */}
      <main className={`pt-6 px-4 transition-all duration-300 ${showMiniPlayer ? 'pb-48' : 'pb-28'}`}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/radio" element={<RadioPage />} />
          <Route path="/news" element={<NewsPage />} />
          <Route path="/upload" element={
            <ProtectedRoute>
              <UploadPage />
            </ProtectedRoute>
          } />
          <Route path="/polls" element={<PollsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/login" element={<LoginPage />} />
        </Routes>
      </main>
      {showMiniPlayer && <MiniPlayer />}
      <BottomNav />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <PlayerProvider>
        <HashRouter>
          <AppContent />
        </HashRouter>
      </PlayerProvider>
    </AuthProvider>
  );
};

export default App;