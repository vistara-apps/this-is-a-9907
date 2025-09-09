import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import FeedPanel from './components/FeedPanel';
import ChartPanel from './components/ChartPanel';
import MarketPanel from './components/MarketPanel';
import { generateMockData } from './utils/mockData';

function App() {
  const [marketData, setMarketData] = useState(null);
  const [userBalance, setUserBalance] = useState(2543.67);
  const [userPositions, setUserPositions] = useState([]);

  useEffect(() => {
    // Initialize mock data
    const data = generateMockData();
    setMarketData(data);
    
    // Simulate real-time updates
    const interval = setInterval(() => {
      setMarketData(prev => ({
        ...prev,
        currentPrice: prev.currentPrice + (Math.random() - 0.5) * 2,
        chartData: prev.chartData.map(point => ({
          ...point,
          price: point.price + (Math.random() - 0.5) * 0.5
        }))
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const handleTrade = (type, amount, price) => {
    // Simulate trade execution
    const newPosition = {
      id: Date.now(),
      type,
      amount,
      price,
      timestamp: new Date(),
      market: marketData.symbol
    };
    
    setUserPositions(prev => [...prev, newPosition]);
    setUserBalance(prev => prev - amount);
  };

  if (!marketData) {
    return (
      <div className="min-h-screen bg-dark-300 flex items-center justify-center">
        <div className="text-white">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-300 text-white">
      <Header userBalance={userBalance} />
      
      <div className="flex h-[calc(100vh-64px)]">
        {/* Left Panel - Feed */}
        <div className="w-80 bg-dark-200 border-r border-gray-700 overflow-y-auto">
          <FeedPanel />
        </div>
        
        {/* Center Panel - Chart */}
        <div className="flex-1 bg-dark-100">
          <ChartPanel 
            marketData={marketData} 
            onTrade={handleTrade}
          />
        </div>
        
        {/* Right Panel - Market Data */}
        <div className="w-80 bg-dark-200 border-l border-gray-700 overflow-y-auto">
          <MarketPanel 
            marketData={marketData}
            userPositions={userPositions}
          />
        </div>
      </div>
    </div>
  );
}

export default App;