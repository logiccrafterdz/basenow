import React from 'react';
import { BaseLogoIcon, RefreshIcon } from './Icons';

interface HeaderProps {
  onRefresh: () => void;
}

const Header: React.FC<HeaderProps> = ({ onRefresh }) => {
  return (
    <header className="sticky top-0 z-20 bg-white/80 dark:bg-dark-bg/80 backdrop-blur-md border-b border-slate-200 dark:border-dark-border">
      <div className="max-w-3xl mx-auto px-4">
        <div className="flex justify-between items-center h-[60px]">
          <div className="flex items-center space-x-3">
            <BaseLogoIcon />
            <h1 className="text-xl font-bold text-light-text dark:text-dark-text">
              BaseNow
            </h1>
          </div>
          <button
            onClick={onRefresh}
            className="p-2 rounded-full text-light-text-secondary dark:text-dark-text-secondary hover:bg-slate-100 dark:hover:bg-dark-card focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-base-blue focus:ring-offset-white dark:focus:ring-offset-dark-bg transition-all"
            aria-label="Refresh news"
          >
            <RefreshIcon className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;