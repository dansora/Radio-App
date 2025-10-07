
import React, { useState } from 'react';
import Header from '../components/Header';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const UploadPage: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/'); // Navigate to home after logout
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) {
      setStatus('error');
      return;
    }
    // Simulate upload
    console.log('Uploading:', { file, description });
    setStatus('success');
    setFile(null);
    setDescription('');
    setTimeout(() => setStatus('idle'), 3000);
  };

  return (
    <div>
      <Header title="Încărcare Conținut" subtitle="Trimite-ne materialele tale multimedia." />
      
      <div className="max-w-lg mx-auto bg-white p-6 md:p-8 rounded-lg shadow-xl animate-slide-up text-brand-blue">
        <div className="text-right mb-4">
          <button 
            onClick={handleLogout} 
            className="text-sm font-medium text-gray-600 hover:text-brand-blue transition-colors underline focus:outline-none focus:ring-2 focus:ring-gold-accent rounded"
          >
            Deconectare
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="file-upload" className="block text-sm font-medium text-gray-700 mb-2">Fișier (Audio, Video, Imagine)</label>
            <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
              <div className="space-y-1 text-center">
                <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                  <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div className="flex text-sm text-gray-500">
                  <label htmlFor="file-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-gold-accent hover:text-yellow-300 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-offset-white focus-within:ring-gold-accent">
                    <span>Încarcă un fișier</span>
                    <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleFileChange} />
                  </label>
                  <p className="pl-1">sau trage-l aici</p>
                </div>
                <p className="text-xs text-gray-400">PNG, JPG, GIF, MP3, MP4 până la 50MB</p>
              </div>
            </div>
            {file && <p className="text-sm text-gray-600 mt-2">Fișier selectat: {file.name}</p>}
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700">Descriere</label>
            <textarea
              id="description"
              name="description"
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="mt-1 block w-full shadow-sm p-3 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gold-accent"
              placeholder="Descrie pe scurt conținutul pe care îl trimiți."
            ></textarea>
          </div>

          <div>
            <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-brand-blue bg-gold-accent hover:bg-yellow-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white focus:ring-gold-accent">
              Trimite
            </button>
          </div>
          
          {status === 'success' && <p className="text-center text-green-500">Fișier încărcat cu succes!</p>}
          {status === 'error' && <p className="text-center text-red-600">Te rugăm să selectezi un fișier.</p>}

        </form>
      </div>
    </div>
  );
};

export default UploadPage;