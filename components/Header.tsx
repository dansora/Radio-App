
import React from 'react';

interface HeaderProps {
  title: React.ReactNode;
  subtitle?: string;
}

const Header: React.FC<HeaderProps> = ({ title, subtitle }) => {
  return (
    <div className="mb-6 flex items-center gap-4">
      <div 
        className="h-16 w-16 flex-shrink-0 rounded-md shadow-md flex items-center justify-center"
        style={{
          background: `linear-gradient(30deg, #004B8D, #FFC107, #CE1126)`
        }}
      >
        <span 
          className="font-headings text-3xl font-bold text-white" 
          style={{ textShadow: '1px 1px 3px rgba(0,0,0,0.5)' }}
        >
          RVR
        </span>
      </div>
      <div>
        <h1 className="text-3xl font-headings text-gold-accent font-bold leading-tight">{title}</h1>
        {subtitle && <p className="text-sky-200 mt-1">{subtitle}</p>}
      </div>
    </div>
  );
};

export default Header;