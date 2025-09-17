import React, { useState } from 'react';
import { useData } from '../contexts/DataContext';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { useAccount } from 'wagmi';
import { TrendingUp, TrendingDown, Minus, Star, X, Zap, Shield, CreditCard, Loader2 } from 'lucide-react';

const Sidebar = ({ selectedAssets, onAssetToggle, onClose }) => {
  const { assets } = useData();
  const { createSession } = usePaymentContext();
  const { isConnected } = useAccount();
  const [isUpgrading, setIsUpgrading] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState(null);

  const getSentimentIcon = (score) => {
    if (score > 60) return <TrendingUp className="text-neon-green" size={16} />;
    if (score < 40) return <TrendingDown className="text-danger" size={16} />;
    return <Minus className="text-warning" size={16} />;
  };

  const handleUpgrade = async () => {
    if (!isConnected) {
      setPaymentStatus('Please connect your wallet first');
      return;
    }

    setIsUpgrading(true);
    setPaymentStatus(null);

    try {
      const paymentResult = await createSession();
      setPaymentStatus('Payment successful! Pro features unlocked.');
      console.log('Payment completed:', paymentResult);
    } catch (error) {
      setPaymentStatus(`Payment failed: ${error.message}`);
      console.error('Payment error:', error);
    } finally {
      setIsUpgrading(false);
    }
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-accent/20">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent/20 to-accent-secondary/20 flex items-center justify-center border border-accent/30">
              <Shield className="text-accent" size={20} />
            </div>
            <div>
              <h2 className="text-lg font-bold font-cyber text-text-primary">ASSETS</h2>
              <p className="text-xs text-text-muted font-tech">TRACKING SYSTEM</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="lg:hidden cyber-button p-2 rounded-lg text-text-secondary hover:text-accent transition-colors"
          >
            <X size={18} />
          </button>
        </div>
        <p className="text-sm text-text-secondary font-tech">
          Select assets to monitor in real-time
        </p>
      </div>

      {/* Assets List */}
      <div className="flex-1 overflow-y-auto custom-scrollbar p-4">
        <div className="space-y-3">
          {assets.map((asset) => (
            <div
              key={asset.symbol}
              className={`
                group relative p-4 rounded-xl border cursor-pointer transition-all duration-300 animate-fade-in
                ${selectedAssets.includes(asset.symbol)
                  ? 'border-accent/60 bg-gradient-to-br from-accent/10 to-accent-secondary/5 shadow-neon-cyan'
                  : 'border-surface-elevated hover:border-accent/40 bg-surface/50 hover:bg-surface-elevated/80'
                }
              `}
              onClick={() => onAssetToggle(asset.symbol)}
            >
              {/* Selection indicator */}
              {selectedAssets.includes(asset.symbol) && (
                <div className="absolute top-2 right-2 w-2 h-2 bg-neon-green rounded-full animate-pulse shadow-neon-green"></div>
              )}
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center border border-primary/30 group-hover:shadow-glow transition-all duration-300">
                    <span className="text-sm font-bold font-cyber text-primary">
                      {asset.symbol.slice(0, 2)}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold font-tech text-text-primary">
                      {asset.symbol}
                    </p>
                    <p className="text-xs text-text-muted">
                      {asset.name}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  {getSentimentIcon(asset.sentimentScore)}
                  <span className="text-xs font-mono text-text-secondary bg-surface/50 px-2 py-1 rounded-md">
                    {asset.sentimentScore}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Upgrade Section with x402 Payment Integration */}
      <div className="p-4 border-t border-accent/20">
        <div className="glass-effect bg-gradient-to-br from-surface-elevated/80 to-surface/60 rounded-xl p-4 border border-accent/20">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-2">
              <Star className="text-warning animate-pulse" size={16} />
              <span className="text-sm font-semibold font-cyber text-text-primary">
                SUBSCRIPTION
              </span>
            </div>
            <div className="flex items-center space-x-1 text-xs text-neon-green font-mono bg-neon-green/10 px-2 py-1 rounded-md">
              <Zap size={12} />
              <span>FREE</span>
            </div>
          </div>
          
          <p className="text-xs text-text-muted mb-3 font-tech">
            Limited data access • Upgrade for premium signals
          </p>
          
          {paymentStatus && (
            <div className={`text-xs p-2 rounded-lg mb-3 font-tech ${
              paymentStatus.includes('successful') 
                ? 'bg-neon-green/10 text-neon-green border border-neon-green/20' 
                : 'bg-danger/10 text-danger border border-danger/20'
            }`}>
              {paymentStatus}
            </div>
          )}
          
          <button 
            onClick={handleUpgrade}
            disabled={isUpgrading}
            className="w-full cyber-button bg-gradient-to-r from-accent to-accent-secondary text-black text-sm font-bold py-3 px-4 rounded-xl hover:shadow-neon-cyan transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
          >
            {isUpgrading ? (
              <>
                <Loader2 className="animate-spin" size={16} />
                <span>Processing...</span>
              </>
            ) : (
              <>
                <CreditCard size={16} />
                <span>UPGRADE TO PRO</span>
              </>
            )}
          </button>
          
          <div className="flex items-center justify-center mt-2 text-xs text-text-muted font-tech">
            <Shield size={12} className="mr-1" />
            <span>Secured by x402 payments</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;