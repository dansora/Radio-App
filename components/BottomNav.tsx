import React from 'react';
import { NavLink } from 'react-router-dom';
import { HomeIcon, RadioIcon, NewspaperIcon, CloudArrowUpIcon, ChartBarIcon, ChatBubbleLeftEllipsisIcon } from './icons';

interface NavItem {
  path: string;
  label?: string;
  icon: React.ReactElement;
}

const navItems: NavItem[] = [
  { path: '/', label: 'Acasă', icon: <HomeIcon /> },
  { path: '/radio', icon: <RadioIcon /> },
  { path: '/news', label: 'Știri', icon: <NewspaperIcon /> },
  { path: '/upload', label: 'Încărcare', icon: <CloudArrowUpIcon /> },
  { path: '/polls', label: 'Sondaje', icon: <ChartBarIcon /> },
  { path: '/contact', label: 'Contact', icon: <ChatBubbleLeftEllipsisIcon /> },
];

const BottomNav: React.FC = () => {
  const activeLinkClass = 'text-gold-accent';
  const inactiveLinkClass = 'text-gray-400 hover:text-white';

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-marine-blue border-t border-gray-700 bg-opacity-90 backdrop-blur-sm">
      <div className="flex justify-around max-w-2xl mx-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end
            className={({ isActive }) =>
              `flex flex-col items-center justify-center w-full pt-3 pb-2 text-xs transition-colors duration-200 ${
                isActive ? activeLinkClass : inactiveLinkClass
              }`
            }
          >
            <div className={`w-6 h-6 ${item.label ? 'mb-1' : ''}`}>{item.icon}</div>
            {item.label && <span>{item.label}</span>}
          </NavLink>
        ))}
      </div>
    </nav>
  );
};

export default BottomNav;