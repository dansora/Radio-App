
import React, { useState } from 'react';
import Header from '../components/Header';

const UploadPage: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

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
      
      <form onSubmit={handleSubmit} className="space-y-6 max-w-lg mx-auto animate-slide-up">
        <div>
          <label htmlFor="file-upload" className="block text-sm font-medium text-gray-300 mb-2">Fișier (Audio, Video, Imagine)</label>
          <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-600 border-dashed rounded-md">
            <div className="space-y-1 text-center">
              <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <div className="flex text-sm text-gray-400">
                <label htmlFor="file-upload" className="relative cursor-pointer bg-marine-blue rounded-md font-medium text-gold-accent hover:text-yellow-300 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-offset-marine-blue focus-within:ring-gold-accent">
                  <span>Încarcă un fișier</span>
                  <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleFileChange} />
                </label>
                <p className="pl-1">sau trage-l aici</p>
              </div>
              <p className="text-xs text-gray-500">PNG, JPG, GIF, MP3, MP4 până la 50MB</p>
            </div>
          </div>
          {file && <p className="text-sm text-gray-300 mt-2">Fișier selectat: {file.name}</p>}
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-300">Descriere</label>
          <textarea
            id="description"
            name="description"
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="mt-1 block w-full shadow-sm p-3 bg-marine-blue border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-gold-accent"
            placeholder="Descrie pe scurt conținutul pe care îl trimiți."
          ></textarea>
        </div>

        <div>
          <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-marine-blue bg-gold-accent hover:bg-yellow-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-marine-blue focus:ring-gold-accent">
            Trimite
          </button>
        </div>
        
        {status === 'success' && <p className="text-center text-green-400">Fișier încărcat cu succes!</p>}
        {status === 'error' && <p className="text-center text-red-400">Te rugăm să selectezi un fișier.</p>}

      </form>
    </div>
  );
};

export default UploadPage;