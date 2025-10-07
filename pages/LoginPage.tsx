
import React from 'react';
import Header from '../components/Header';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const LoginPage: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you would validate credentials.
    login();
    navigate('/upload');
  };

  return (
    <div className="flex flex-col items-center justify-center">
      <Header title="Contul Tău" subtitle="Accesează funcționalități extra." />
      
      <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-xl animate-slide-up">
        <form className="space-y-6" onSubmit={handleLogin}>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
            <input
              type="email"
              id="email"
              className="mt-1 block w-full shadow-sm p-3 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gold-accent"
              placeholder="email@exemplu.com"
            />
          </div>
          <div>
            <label htmlFor="password"className="block text-sm font-medium text-gray-700">Parolă</label>
            <input
              type="password"
              id="password"
              className="mt-1 block w-full shadow-sm p-3 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gold-accent"
              placeholder="••••••••"
            />
          </div>
          <div className="flex items-center justify-between">
            <a href="#" className="text-sm text-gold-accent hover:underline">Ai uitat parola?</a>
          </div>
          
          <div className="space-y-3 pt-2">
            <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-brand-blue bg-gold-accent hover:bg-yellow-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white focus:ring-gold-accent">
              Autentificare
            </button>
            <button type="button" className="w-full flex justify-center py-3 px-4 border border-gold-accent rounded-md shadow-sm text-sm font-medium text-gold-accent bg-transparent hover:bg-gold-accent hover:text-brand-blue focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white focus:ring-gold-accent">
              Crează cont nou
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;