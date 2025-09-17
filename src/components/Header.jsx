import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Bell, Settings, Activity, Zap } from 'lucide-react';

const Header = () => {
  return (
    <header className="glass-effect bg-surface-elevated/80 backdrop-blur-xl border-b border-accent/20 px-6 py-4 lg:px-8 shadow-lg">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <Zap className="w-8 h-8 text-accent animate-pulse" />
              <div className="absolute inset-0 w-8 h-8 text-accent/30 animate-ping">
                <Zap className="w-8 h-8" />
              </div>
            </div>
            <div>
              <h1 className="text-2xl font-bold font-cyber neon-text-cyan lg:block hidden">
                COT SIGNALS
              </h1>
              <div className="hidden lg:flex items-center space-x-2 text-xs text-text-muted">
                <Activity size={12} className="text-neon-green animate-pulse" />
                <span className="font-tech">MARKET INTELLIGENCE SYSTEM</span>
              </div>
            </div>
          </div>
          <div className="hidden xl:block">
            <span className="text-sm text-text-secondary font-tech">
              Navigate Markets with Sentiment & COT Data
            </span>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          <button className="cyber-button p-3 rounded-xl bg-surface/50 hover:bg-surface/80 transition-all duration-300 group">
            <Bell size={18} className="text-text-secondary group-hover:text-accent transition-colors" />
            <div className="absolute -top-1 -right-1 w-2 h-2 bg-neon-green rounded-full animate-pulse shadow-neon-green"></div>
          </button>
          <button className="cyber-button p-3 rounded-xl bg-surface/50 hover:bg-surface/80 transition-all duration-300 group">
            <Settings size={18} className="text-text-secondary group-hover:text-accent transition-colors" />
          </button>
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-accent/20 to-accent-secondary/20 rounded-xl blur-sm"></div>
            <div className="relative">
              <ConnectButton />
            </div>
          </div>
        </div>
      </div>
      
      {/* Animated border line */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent to-transparent opacity-50"></div>
    </header>
  );
};

export default Header;