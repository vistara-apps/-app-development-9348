import React, { useState } from 'react';
import { useData } from '../contexts/DataContext';
import AssetCard from './AssetCard';
import SentimentMeter from './SentimentMeter';
import SignalIndicator from './SignalIndicator';
import COTReport from './COTReport';
import MarketChart from './MarketChart';
import { LayoutGrid, List, RefreshCw, TrendingUp, Activity, Database } from 'lucide-react';

const Dashboard = ({ selectedAssets }) => {
  const { assets, refreshData, isLoading } = useData();
  const [viewMode, setViewMode] = useState('grid'); // grid or list

  const filteredAssets = assets.filter(asset => 
    selectedAssets.includes(asset.symbol)
  );

  const marketSentiment = assets.reduce((sum, asset) => sum + asset.sentimentScore, 0) / assets.length;

  return (
    <div className="space-y-8">
      {/* Dashboard Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        <div className="space-y-2">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent/20 to-accent-secondary/20 flex items-center justify-center border border-accent/30">
              <TrendingUp className="text-accent animate-pulse" size={24} />
            </div>
            <div>
              <h2 className="text-3xl font-bold font-cyber neon-text-cyan">
                MARKET DASHBOARD
              </h2>
              <div className="flex items-center space-x-2 text-sm text-text-muted font-tech">
                <Activity size={14} className="text-neon-green animate-pulse" />
                <span>Real-time sentiment and COT analysis</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
            className="cyber-button p-3 rounded-xl bg-surface-elevated/80 hover:bg-surface/80 transition-all duration-300 group"
          >
            {viewMode === 'grid' ? 
              <List size={18} className="text-text-secondary group-hover:text-accent transition-colors" /> :
              <LayoutGrid size={18} className="text-text-secondary group-hover:text-accent transition-colors" />
            }
          </button>
          <button
            onClick={refreshData}
            disabled={isLoading}
            className="cyber-button flex items-center space-x-2 px-4 py-3 rounded-xl bg-gradient-to-r from-accent/80 to-accent-secondary/80 text-black font-bold hover:shadow-neon-cyan transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <RefreshCw 
              size={16} 
              className={isLoading ? 'animate-spin' : ''} 
            />
            <span className="hidden sm:inline font-tech">REFRESH DATA</span>
          </button>
        </div>
      </div>

      {/* Market Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="glass-effect bg-surface-elevated/60 backdrop-blur-xl rounded-2xl p-6 border border-accent/20 shadow-card hover:shadow-card-hover transition-all duration-300">
            <MarketChart selectedAssets={selectedAssets} />
          </div>
        </div>
        <div className="space-y-6">
          <div className="glass-effect bg-surface-elevated/60 backdrop-blur-xl rounded-2xl p-6 border border-accent/20 shadow-card">
            <SentimentMeter 
              score={marketSentiment} 
              title="Market Sentiment"
            />
          </div>
          <div className="glass-effect bg-surface-elevated/60 backdrop-blur-xl rounded-2xl p-6 border border-accent-secondary/20 shadow-card">
            <COTReport />
          </div>
        </div>
      </div>

      {/* Asset Cards */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center border border-primary/30">
              <Database className="text-primary" size={20} />
            </div>
            <div>
              <h3 className="text-xl font-bold font-cyber text-text-primary">
                TRACKED ASSETS
              </h3>
              <p className="text-sm text-text-muted font-tech">
                {filteredAssets.length} assets currently monitored
              </p>
            </div>
          </div>
          
          {filteredAssets.length > 0 && (
            <div className="flex items-center space-x-2 text-xs font-mono bg-surface/50 px-3 py-2 rounded-lg border border-accent/20">
              <div className="w-2 h-2 bg-neon-green rounded-full animate-pulse"></div>
              <span className="text-text-secondary">LIVE DATA</span>
            </div>
          )}
        </div>
        
        {filteredAssets.length === 0 ? (
          <div className="glass-effect bg-surface-elevated/40 backdrop-blur-xl rounded-2xl p-12 border border-accent/10 text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-gradient-to-br from-accent/10 to-accent-secondary/10 flex items-center justify-center border border-accent/20">
              <Database className="text-accent/50" size={32} />
            </div>
            <p className="text-text-secondary font-tech text-lg mb-2">
              No assets selected
            </p>
            <p className="text-text-muted font-tech text-sm">
              Choose assets from the sidebar to start tracking market data
            </p>
          </div>
        ) : (
          <div className={`
            grid gap-6
            ${viewMode === 'grid' 
              ? 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3' 
              : 'grid-cols-1'
            }
          `}>
            {filteredAssets.map((asset, index) => (
              <div 
                key={asset.symbol}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <AssetCard 
                  asset={asset}
                  viewMode={viewMode}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;