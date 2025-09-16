import React, { useState } from 'react';
import { useData } from '../contexts/DataContext';
import AssetCard from './AssetCard';
import SentimentMeter from './SentimentMeter';
import SignalIndicator from './SignalIndicator';
import COTReport from './COTReport';
import MarketChart from './MarketChart';
import { LayoutGrid, RefreshCw } from 'lucide-react';

const Dashboard = ({ selectedAssets }) => {
  const { assets, refreshData, isLoading } = useData();
  const [viewMode, setViewMode] = useState('grid'); // grid or list

  const filteredAssets = assets.filter(asset => 
    selectedAssets.includes(asset.symbol)
  );

  const marketSentiment = assets.reduce((sum, asset) => sum + asset.sentimentScore, 0) / assets.length;

  return (
    <div className="space-y-6">
      {/* Dashboard Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        <div>
          <h2 className="text-2xl font-bold text-text-primary">Market Dashboard</h2>
          <p className="text-text-secondary text-sm mt-1">
            Real-time sentiment and COT analysis
          </p>
        </div>
        
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
            className="p-2 rounded-md bg-surface hover:bg-gray-700 transition-colors"
          >
            <LayoutGrid size={18} className="text-text-secondary" />
          </button>
          <button
            onClick={refreshData}
            disabled={isLoading}
            className="flex items-center space-x-2 px-3 py-2 rounded-md bg-accent text-black font-medium hover:bg-accent hover:bg-opacity-90 transition-colors disabled:opacity-50"
          >
            <RefreshCw 
              size={16} 
              className={isLoading ? 'animate-spin' : ''} 
            />
            <span className="hidden sm:inline">Refresh</span>
          </button>
        </div>
      </div>

      {/* Market Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <MarketChart selectedAssets={selectedAssets} />
        </div>
        <div className="space-y-4">
          <SentimentMeter 
            score={marketSentiment} 
            title="Market Sentiment"
          />
          <COTReport />
        </div>
      </div>

      {/* Asset Cards */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-text-primary">
          Tracked Assets ({filteredAssets.length})
        </h3>
        
        {filteredAssets.length === 0 ? (
          <div className="text-center py-12 bg-surface rounded-lg border border-gray-700">
            <p className="text-text-secondary">
              No assets selected. Choose assets from the sidebar to start tracking.
            </p>
          </div>
        ) : (
          <div className={`
            grid gap-4
            ${viewMode === 'grid' 
              ? 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3' 
              : 'grid-cols-1'
            }
          `}>
            {filteredAssets.map((asset) => (
              <AssetCard 
                key={asset.symbol} 
                asset={asset}
                viewMode={viewMode}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;