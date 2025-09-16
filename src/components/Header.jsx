import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Bell, Settings } from 'lucide-react';

const Header = () => {
  return (
    <header className="bg-surface border-b border-gray-700 px-4 py-3 lg:px-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <h1 className="text-xl font-bold text-text-primary lg:block hidden">
            COT Signals
          </h1>
          <span className="text-sm text-text-secondary hidden sm:block">
            Navigate Markets with Sentiment & COT Data
          </span>
        </div>
        
        <div className="flex items-center space-x-3">
          <button className="p-2 rounded-md bg-bg hover:bg-gray-700 transition-colors">
            <Bell size={18} className="text-text-secondary" />
          </button>
          <button className="p-2 rounded-md bg-bg hover:bg-gray-700 transition-colors">
            <Settings size={18} className="text-text-secondary" />
          </button>
          <ConnectButton />
        </div>
      </div>
    </header>
  );
};

export default Header;