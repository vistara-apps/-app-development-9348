import React from 'react';

const SentimentMeter = ({ score, title, size = 'md', showLabel = true }) => {
  const getColor = (score) => {
    if (score >= 70) return 'text-success';
    if (score >= 40) return 'text-warning';
    return 'text-danger';
  };

  const getLabel = (score) => {
    if (score >= 70) return 'Bullish';
    if (score >= 40) return 'Neutral';
    return 'Bearish';
  };

  const sizeClasses = {
    sm: 'h-2',
    md: 'h-3',
    lg: 'h-4'
  };

  const textSizes = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base'
  };

  return (
    <div className="space-y-2">
      {title && (
        <div className="flex items-center justify-between">
          <span className={`font-medium text-text-primary ${textSizes[size]}`}>
            {title}
          </span>
          {showLabel && (
            <span className={`${textSizes[size]} ${getColor(score)}`}>
              {getLabel(score)}
            </span>
          )}
        </div>
      )}
      
      <div className="space-y-1">
        <div className={`w-full bg-gray-700 rounded-full ${sizeClasses[size]}`}>
          <div
            className={`${sizeClasses[size]} rounded-full transition-all duration-300 ${
              score >= 70 ? 'bg-success' :
              score >= 40 ? 'bg-warning' : 'bg-danger'
            }`}
            style={{ width: `${score}%` }}
          />
        </div>
        {showLabel && (
          <div className="flex justify-between text-xs text-text-secondary">
            <span>Bearish</span>
            <span className={`font-medium ${getColor(score)}`}>
              {score}/100
            </span>
            <span>Bullish</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default SentimentMeter;