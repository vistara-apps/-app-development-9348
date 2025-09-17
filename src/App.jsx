import React, { useState, useEffect } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount } from 'wagmi';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import Sidebar from './components/Sidebar';
import { DataProvider } from './contexts/DataContext';
import { Menu, X, Zap } from 'lucide-react';

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [selectedAssets, setSelectedAssets] = useState(['BTC', 'ETH', 'SOL']);
  const { address, isConnected } = useAccount();

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const handleAssetToggle = (symbol) => {
    setSelectedAssets(prev => 
      prev.includes(symbol) 
        ? prev.filter(s => s !== symbol)
        : [...prev, symbol]
    );
  };

  return (
    <DataProvider>
      <div className="min-h-screen bg-bg text-text-primary relative overflow-hidden">
        {/* Floating particles background effect */}
        <div className="floating-particles top-1/4 left-1/4"></div>
        <div className="floating-particles top-3/4 right-1/4"></div>
        <div className="floating-particles top-1/2 left-3/4"></div>
        
        {/* Mobile Menu Button */}
        <button
          onClick={toggleSidebar}
          className="lg:hidden fixed top-6 left-6 z-50 cyber-button p-3 rounded-xl bg-surface-elevated/80 backdrop-blur-sm text-text-primary border border-accent/30 hover:border-accent/60 transition-all duration-300"
        >
          {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        {/* Sidebar Container - Fixed positioning with proper alignment */}
        <aside className={`
          fixed inset-y-0 left-0 z-40 w-72 transform transition-all duration-300 ease-out
          ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0
        `}>
          <div className="h-full glass-effect bg-surface-elevated/90 backdrop-blur-xl border-r border-accent/20 shadow-neon-cyan">
            <Sidebar 
              selectedAssets={selectedAssets} 
              onAssetToggle={handleAssetToggle}
              onClose={() => setIsSidebarOpen(false)}
            />
          </div>
        </aside>

        {/* Main Content Container - Properly aligned with sidebar */}
        <div className="lg:ml-72 min-h-screen flex flex-col">
          <Header />
          <main className="flex-1 p-6 lg:p-8 space-y-8">
            <Dashboard selectedAssets={selectedAssets} />
          </main>
        </div>

        {/* Mobile Sidebar Overlay */}
        {isSidebarOpen && (
          <div 
            className="lg:hidden fixed inset-0 z-30 bg-black/60 backdrop-blur-sm animate-fade-in"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        {/* Cyberpunk corner accents */}
        <div className="fixed top-0 right-0 w-32 h-32 pointer-events-none">
          <div className="absolute top-4 right-4 w-16 h-0.5 bg-gradient-to-l from-accent to-transparent"></div>
          <div className="absolute top-4 right-4 w-0.5 h-16 bg-gradient-to-b from-accent to-transparent"></div>
        </div>
        <div className="fixed bottom-0 left-0 w-32 h-32 pointer-events-none lg:left-72">
          <div className="absolute bottom-4 left-4 w-16 h-0.5 bg-gradient-to-r from-accent-secondary to-transparent"></div>
          <div className="absolute bottom-4 left-4 w-0.5 h-16 bg-gradient-to-t from-accent-secondary to-transparent"></div>
        </div>
      </div>
    </DataProvider>
  );
}

export default App;