import React from 'react';
import { useData } from '../contexts/DataContext';
import SentimentMeter from './SentimentMeter';
import SignalIndicator from './SignalIndicator';
import { TrendingUp, TrendingDown, Clock } from 'lucide-react';

const AssetCard = ({ asset, viewMode = 'grid' }) => {
  const { getSignalForAsset } = useData();
  const signal = getSignalForAsset(asset.symbol);
  
  const priceChange = asset.priceChange || 0;
  const isPositive = priceChange >= 0;

  if (viewMode === 'list') {
    return (
      <div className="bg-surface rounded-lg border border-gray-700 p-4 hover:border-gray-600 transition-colors">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-full bg-primary bg-opacity-20 flex items-center justify-center">
              <span className="text-sm font-bold text-primary">
                {asset.symbol.slice(0, 2)}
              </span>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-text-primary">
                {asset.symbol}
              </h3>
              <p className="text-sm text-text-secondary">{asset.name}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-6">
            <div className="text-right">
              <p className="text-lg font-semibold text-text-primary">
                ${asset.price?.toLocaleString() || '0'}
              </p>
              <div className={`flex items-center space-x-1 text-sm ${
                isPositive ? 'text-success' : 'text-danger'
              }`}>
                {isPositive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                <span>{isPositive ? '+' : ''}{priceChange.toFixed(2)}%</span>
              </div>
            </div>
            
            <div className="w-20">
              <SentimentMeter 
                score={asset.sentimentScore} 
                size="sm"
                showLabel={false}
              />
            </div>
            
            <SignalIndicator signal={signal} size="sm" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-surface rounded-lg border border-gray-700 p-4 hover:border-gray-600 transition-all duration-200 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-primary bg-opacity-20 flex items-center justify-center">
            <span className="text-sm font-bold text-primary">
              {asset.symbol.slice(0, 2)}
            </span>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-text-primary">
              {asset.symbol}
            </h3>
            <p className="text-xs text-text-secondary">{asset.name}</p>
          </div>
        </div>
        <SignalIndicator signal={signal} />
      </div>

      {/* Price Info */}
      <div className="mb-4">
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-text-primary">
            ${asset.price?.toLocaleString() || '0'}
          </span>
          <div className={`flex items-center space-x-1 text-sm ${
            isPositive ? 'text-success' : 'text-danger'
          }`}>
            {isPositive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
            <span>{isPositive ? '+' : ''}{priceChange.toFixed(2)}%</span>
          </div>
        </div>
      </div>

      {/* Sentiment Meter */}
      <div className="mb-4">
        <SentimentMeter score={asset.sentimentScore} />
      </div>

      {/* Last Updated */}
      <div className="flex items-center space-x-2 text-xs text-text-secondary">
        <Clock size={12} />
        <span>Updated {asset.lastUpdated}</span>
      </div>
    </div>
  );
};

export default AssetCard;