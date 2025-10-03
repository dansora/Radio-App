
import React from 'react';
import { HashRouter, Route, Routes } from 'react-router-dom';
import BottomNav from './components/BottomNav';
import HomePage from './pages/HomePage';
import RadioPage from './pages/RadioPage';
import NewsPage from './pages/NewsPage';
import UploadPage from './pages/UploadPage';
import PollsPage from './pages/PollsPage';
import ContactPage from './pages/FeedbackPage';
import LoginPage from './pages/LoginPage';

const App: React.FC = () => {
  return (
    <HashRouter>
      <div className="bg-marine-blue text-white min-h-screen font-body">
        <main className="pb-24 pt-6 px-4">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/radio" element={<RadioPage />} />
            <Route path="/news" element={<NewsPage />} />
            <Route path="/upload" element={<UploadPage />} />
            <Route path="/polls" element={<PollsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/login" element={<LoginPage />} />
          </Routes>
        </main>
        <BottomNav />
      </div>
    </HashRouter>
  );
};

export default App;
