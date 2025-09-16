import React from 'react';
import { ArrowUp, ArrowDown, Minus } from 'lucide-react';

const SignalIndicator = ({ signal, size = 'md' }) => {
  if (!signal) {
    return (
      <div className="flex items-center space-x-2 text-text-secondary">
        <Minus size={size === 'sm' ? 14 : 16} />
        <span className={size === 'sm' ? 'text-xs' : 'text-sm'}>
          No Signal
        </span>
      </div>
    );
  }

  const getSignalColor = (type) => {
    switch (type) {
      case 'buy': return 'text-success';
      case 'sell': return 'text-danger';
      default: return 'text-warning';
    }
  };

  const getSignalIcon = (type) => {
    const iconSize = size === 'sm' ? 14 : 16;
    switch (type) {
      case 'buy': return <ArrowUp size={iconSize} />;
      case 'sell': return <ArrowDown size={iconSize} />;
      default: return <Minus size={iconSize} />;
    }
  };

  const getSignalLabel = (type) => {
    switch (type) {
      case 'buy': return 'BUY';
      case 'sell': return 'SELL';
      default: return 'HOLD';
    }
  };

  return (
    <div className={`
      flex items-center space-x-2 px-2 py-1 rounded-md
      ${signal.type === 'buy' ? 'bg-success bg-opacity-20' :
        signal.type === 'sell' ? 'bg-danger bg-opacity-20' :
        'bg-warning bg-opacity-20'
      }
    `}>
      <div className={getSignalColor(signal.type)}>
        {getSignalIcon(signal.type)}
      </div>
      <span className={`
        font-medium ${getSignalColor(signal.type)}
        ${size === 'sm' ? 'text-xs' : 'text-sm'}
      `}>
        {getSignalLabel(signal.type)}
      </span>
      {signal.confidence && (
        <span className={`
          text-text-secondary
          ${size === 'sm' ? 'text-xs' : 'text-xs'}
        `}>
          ({signal.confidence}%)
        </span>
      )}
    </div>
  );
};

export default SignalIndicator;