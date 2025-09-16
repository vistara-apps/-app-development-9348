import React from 'react';
import { useData } from '../contexts/DataContext';
import { TrendingUp, TrendingDown, Minus, Star, X } from 'lucide-react';

const Sidebar = ({ selectedAssets, onAssetToggle, onClose }) => {
  const { assets } = useData();

  const getSentimentIcon = (score) => {
    if (score > 60) return <TrendingUp className="text-success" size={16} />;
    if (score < 40) return <TrendingDown className="text-danger" size={16} />;
    return <Minus className="text-warning" size={16} />;
  };

  return (
    <div className="h-full flex flex-col bg-surface">
      <div className="p-4 border-b border-gray-700">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-text-primary">Assets</h2>
          <button 
            onClick={onClose}
            className="lg:hidden p-1 rounded text-text-secondary hover:text-text-primary"
          >
            <X size={18} />
          </button>
        </div>
        <p className="text-sm text-text-secondary mt-1">
          Select assets to track
        </p>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar p-4">
        <div className="space-y-2">
          {assets.map((asset) => (
            <div
              key={asset.symbol}
              className={`
                p-3 rounded-md border cursor-pointer transition-all duration-200
                ${selectedAssets.includes(asset.symbol)
                  ? 'border-accent bg-accent bg-opacity-10'
                  : 'border-gray-600 hover:border-gray-500 bg-bg'
                }
              `}
              onClick={() => onAssetToggle(asset.symbol)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-full bg-primary bg-opacity-20 flex items-center justify-center">
                    <span className="text-xs font-semibold text-primary">
                      {asset.symbol.slice(0, 2)}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-text-primary">
                      {asset.symbol}
                    </p>
                    <p className="text-xs text-text-secondary">
                      {asset.name}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  {getSentimentIcon(asset.sentimentScore)}
                  <span className="text-xs text-text-secondary">
                    {asset.sentimentScore}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="p-4 border-t border-gray-700">
        <div className="bg-bg rounded-md p-3">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-text-primary">
              Subscription
            </span>
            <Star className="text-warning" size={16} />
          </div>
          <p className="text-xs text-text-secondary mb-2">
            Free Plan - Limited data
          </p>
          <button className="w-full bg-accent text-black text-sm font-medium py-2 px-3 rounded-md hover:bg-accent hover:bg-opacity-90 transition-colors">
            Upgrade to Pro
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;