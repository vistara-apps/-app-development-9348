import React, { createContext, useContext, useState, useEffect } from 'react';

const DataContext = createContext();

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};

export const DataProvider = ({ children }) => {
  const [assets, setAssets] = useState([]);
  const [signals, setSignals] = useState([]);
  const [cotReports, setCotReports] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  // Mock data generation
  const generateMockData = () => {
    const mockAssets = [
      {
        symbol: 'BTC',
        name: 'Bitcoin',
        price: 43750,
        priceChange: 2.45,
        sentimentScore: 75,
        lastUpdated: '2 min ago'
      },
      {
        symbol: 'ETH',
        name: 'Ethereum',
        price: 2650,
        priceChange: -1.23,
        sentimentScore: 68,
        lastUpdated: '1 min ago'
      },
      {
        symbol: 'SOL',
        name: 'Solana',
        price: 98,
        priceChange: 5.67,
        sentimentScore: 82,
        lastUpdated: '3 min ago'
      },
      {
        symbol: 'ADA',
        name: 'Cardano',
        price: 0.45,
        priceChange: -0.89,
        sentimentScore: 45,
        lastUpdated: '4 min ago'
      },
      {
        symbol: 'MATIC',
        name: 'Polygon',
        price: 0.82,
        priceChange: 3.21,
        sentimentScore: 71,
        lastUpdated: '2 min ago'
      },
      {
        symbol: 'AVAX',
        name: 'Avalanche',
        price: 24.50,
        priceChange: -2.15,
        sentimentScore: 58,
        lastUpdated: '5 min ago'
      }
    ];

    const mockSignals = [
      {
        signalId: '1',
        assetSymbol: 'BTC',
        type: 'buy',
        timestamp: new Date().toISOString(),
        confidence: 85
      },
      {
        signalId: '2',
        assetSymbol: 'SOL',
        type: 'buy',
        timestamp: new Date().toISOString(),
        confidence: 78
      },
      {
        signalId: '3',
        assetSymbol: 'ETH',
        type: 'neutral',
        timestamp: new Date().toISOString(),
        confidence: 65
      }
    ];

    const mockCOTReports = [
      {
        reportDate: '2024-01-15',
        assetSymbol: 'BTC',
        reportData: {
          long: 62,
          short: 38
        },
        simplifiedSummary: 'Institutional traders increased long positions by 12% this week, showing strong bullish sentiment. Commercial hedgers reduced short positions, indicating potential upside momentum.'
      }
    ];

    setAssets(mockAssets);
    setSignals(mockSignals);
    setCotReports(mockCOTReports);
  };

  // Generate market chart data
  const getMarketData = (selectedAssets) => {
    const timePoints = ['9:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00'];
    
    return timePoints.map(time => {
      const dataPoint = { time };
      selectedAssets.forEach(asset => {
        // Generate realistic sentiment fluctuations
        const baseScore = assets.find(a => a.symbol === asset)?.sentimentScore || 50;
        const variance = Math.random() * 20 - 10; // ±10 variance
        dataPoint[asset] = Math.max(0, Math.min(100, baseScore + variance));
      });
      return dataPoint;
    });
  };

  // Get signal for specific asset
  const getSignalForAsset = (assetSymbol) => {
    return signals.find(signal => signal.assetSymbol === assetSymbol);
  };

  // Refresh data simulation
  const refreshData = async () => {
    setIsLoading(true);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Update sentiment scores with slight variations
    setAssets(prevAssets => 
      prevAssets.map(asset => ({
        ...asset,
        sentimentScore: Math.max(0, Math.min(100, 
          asset.sentimentScore + (Math.random() * 10 - 5)
        )),
        priceChange: asset.priceChange + (Math.random() * 2 - 1),
        lastUpdated: 'now'
      }))
    );
    
    setIsLoading(false);
  };

  // Initialize data on mount
  useEffect(() => {
    generateMockData();
  }, []);

  // Auto-refresh data every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      refreshData();
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const value = {
    assets,
    signals,
    cotReports,
    isLoading,
    getMarketData,
    getSignalForAsset,
    refreshData
  };

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  );
};