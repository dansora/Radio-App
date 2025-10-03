
import React, { useState } from 'react';
import Header from '../components/Header';
import { FacebookIcon, YoutubeIcon, LinkedinIcon } from '../components/icons';

const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log({ name, email, message });
    setStatus('success');
    setName('');
    setEmail('');
    setMessage('');
    setTimeout(() => setStatus('idle'), 3000);
  };

  return (
    <div>
      <Header title="Contact" subtitle="Spune-ne părerea ta sau ia legătura cu noi." />
      
      <div className="max-w-lg mx-auto animate-slide-up">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-300">Nume</label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 block w-full shadow-sm p-3 bg-marine-blue border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-gold-accent"
              required
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-300">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 block w-full shadow-sm p-3 bg-marine-blue border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-gold-accent"
              required
            />
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-gray-300">Mesaj</label>
            <textarea
              id="message"
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="mt-1 block w-full shadow-sm p-3 bg-marine-blue border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-gold-accent"
              required
            ></textarea>
          </div>
          <div>
            <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-marine-blue bg-gold-accent hover:bg-yellow-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-marine-blue focus:ring-gold-accent">
              Trimite Mesaj
            </button>
          </div>
          {status === 'success' && <p className="text-center text-green-400">Mulțumim pentru mesaj!</p>}
        </form>

        <div className="mt-10 pt-6 border-t border-gray-700">
            <h3 className="text-lg font-headings text-center text-gold-accent mb-4">Urmărește-ne</h3>
            <div className="flex justify-center space-x-6">
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                    <FacebookIcon />
                </a>
                <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                    <YoutubeIcon />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                    <LinkedinIcon />
                </a>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;