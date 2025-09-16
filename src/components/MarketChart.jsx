import React from 'react';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { useData } from '../contexts/DataContext';

const MarketChart = ({ selectedAssets }) => {
  const { getMarketData } = useData();
  const marketData = getMarketData(selectedAssets);

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-surface border border-gray-600 rounded-md p-3 shadow-lg">
          <p className="text-text-secondary text-sm mb-2">{label}</p>
          {payload.map((entry, index) => (
            <div key={index} className="flex items-center space-x-2">
              <div 
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: entry.color }}
              />
              <span className="text-text-primary text-sm font-medium">
                {entry.dataKey}: {entry.value}
              </span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  const colors = ['hsl(160 90% 50%)', 'hsl(220 90% 50%)', 'hsl(45 100% 50%)', 'hsl(0 100% 50%)'];

  return (
    <div className="bg-surface rounded-lg border border-gray-700 p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-text-primary">
          Market Sentiment Trends
        </h3>
        <div className="flex items-center space-x-4">
          {selectedAssets.map((asset, index) => (
            <div key={asset} className="flex items-center space-x-2">
              <div 
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: colors[index % colors.length] }}
              />
              <span className="text-sm text-text-secondary">{asset}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={marketData}>
            <XAxis 
              dataKey="time" 
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: 'hsl(0 0% 75%)' }}
            />
            <YAxis 
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: 'hsl(0 0% 75%)' }}
              domain={[0, 100]}
            />
            <Tooltip content={<CustomTooltip />} />
            {selectedAssets.map((asset, index) => (
              <Line
                key={asset}
                type="monotone"
                dataKey={asset}
                stroke={colors[index % colors.length]}
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4, fill: colors[index % colors.length] }}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default MarketChart;