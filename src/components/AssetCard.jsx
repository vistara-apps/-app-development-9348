import React from 'react';
import { useData } from '../contexts/DataContext';
import SentimentMeter from './SentimentMeter';
import SignalIndicator from './SignalIndicator';
import { TrendingUp, TrendingDown, Clock, Zap } from 'lucide-react';

const AssetCard = ({ asset, viewMode = 'grid' }) => {
  const { getSignalForAsset } = useData();
  const signal = getSignalForAsset(asset.symbol);
  
  const priceChange = asset.priceChange || 0;
  const isPositive = priceChange >= 0;

  if (viewMode === 'list') {
    return (
      <div className="glass-effect bg-surface-elevated/60 backdrop-blur-xl rounded-2xl border border-accent/20 p-6 hover:border-accent/40 hover:shadow-card-hover transition-all duration-300 group">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center border border-primary/30 group-hover:shadow-glow transition-all duration-300">
              <span className="text-lg font-bold font-cyber text-primary">
                {asset.symbol.slice(0, 2)}
              </span>
            </div>
            <div>
              <h3 className="text-xl font-bold font-cyber text-text-primary">
                {asset.symbol}
              </h3>
              <p className="text-sm text-text-muted font-tech">{asset.name}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-8">
            <div className="text-right">
              <p className="text-2xl font-bold font-mono text-text-primary">
                ${asset.price?.toLocaleString() || '0'}
              </p>
              <div className={`flex items-center space-x-1 text-sm font-tech ${
                isPositive ? 'text-neon-green' : 'text-danger'
              }`}>
                {isPositive ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                <span className="font-mono">{isPositive ? '+' : ''}{priceChange.toFixed(2)}%</span>
              </div>
            </div>
            
            <div className="w-24">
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
    <div className="glass-effect bg-surface-elevated/60 backdrop-blur-xl rounded-2xl border border-accent/20 p-6 hover:border-accent/40 hover:shadow-card-hover transition-all duration-300 animate-fade-in group">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center border border-primary/30 group-hover:shadow-glow transition-all duration-300">
            <span className="text-sm font-bold font-cyber text-primary">
              {asset.symbol.slice(0, 2)}
            </span>
          </div>
          <div>
            <h3 className="text-lg font-bold font-cyber text-text-primary">
              {asset.symbol}
            </h3>
            <p className="text-xs text-text-muted font-tech">{asset.name}</p>
          </div>
        </div>
        <SignalIndicator signal={signal} />
      </div>

      {/* Price Info */}
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-3xl font-bold font-mono text-text-primary">
              ${asset.price?.toLocaleString() || '0'}
            </span>
            <div className="flex items-center space-x-2 text-xs text-text-muted font-tech">
              <Zap size={12} className="text-accent animate-pulse" />
              <span>REAL-TIME</span>
            </div>
          </div>
          <div className={`flex items-center space-x-2 px-3 py-2 rounded-lg font-tech ${
            isPositive 
              ? 'bg-neon-green/10 text-neon-green border border-neon-green/20' 
              : 'bg-danger/10 text-danger border border-danger/20'
          }`}>
            {isPositive ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
            <span className="font-mono font-bold">{isPositive ? '+' : ''}{priceChange.toFixed(2)}%</span>
          </div>
        </div>
      </div>

      {/* Sentiment Meter */}
      <div className="mb-6">
        <SentimentMeter score={asset.sentimentScore} />
      </div>

      {/* Last Updated */}
      <div className="flex items-center justify-between text-xs">
        <div className="flex items-center space-x-2 text-text-muted font-tech">
          <Clock size={12} />
          <span>Updated {asset.lastUpdated}</span>
        </div>
        <div className="w-2 h-2 bg-neon-green rounded-full animate-pulse shadow-neon-green"></div>
      </div>
      
      {/* Holographic border effect */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-accent/5 via-transparent to-accent-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
    </div>
  );
};

export default AssetCard;