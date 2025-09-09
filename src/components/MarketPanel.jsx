import React, { useState } from 'react';
import { TrendingUp, TrendingDown, Clock, Users } from 'lucide-react';

const MarketPanel = ({ marketData, userPositions }) => {
  const [activeTab, setActiveTab] = useState('positions');

  const tabs = [
    { id: 'positions', label: 'Positions' },
    { id: 'orderbook', label: 'Order Book' },
    { id: 'markets', label: 'Markets' }
  ];

  const mockOrderBook = {
    bids: [
      { price: 47.50, amount: 150 },
      { price: 47.25, amount: 200 },
      { price: 47.00, amount: 175 },
      { price: 46.75, amount: 300 },
    ],
    asks: [
      { price: 48.00, amount: 125 },
      { price: 48.25, amount: 180 },
      { price: 48.50, amount: 160 },
      { price: 48.75, amount: 220 },
    ]
  };

  const trendingMarkets = [
    { name: 'Bitcoin > $50k', price: 0.65, change: +5.2, volume: '$2.1M' },
    { name: 'Tesla Q4 Earnings', price: 0.42, change: -2.1, volume: '$890K' },
    { name: 'Election Outcome', price: 0.78, change: +1.8, volume: '$1.5M' },
    { name: 'Weather Forecast', price: 0.33, change: +3.4, volume: '$650K' },
  ];

  return (
    <div className="h-full flex flex-col">
      {/* Market Overview */}
      <div className="p-4 border-b border-gray-700">
        <h3 className="text-lg font-semibold text-white mb-3">Market Overview</h3>
        
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="bg-dark-100 p-3 rounded-lg">
            <div className="flex items-center space-x-2 mb-1">
              <Users className="w-4 h-4 text-primary-500" />
              <span className="text-gray-400 text-sm">Traders</span>
            </div>
            <div className="text-white font-medium">1,247</div>
          </div>
          
          <div className="bg-dark-100 p-3 rounded-lg">
            <div className="flex items-center space-x-2 mb-1">
              <Clock className="w-4 h-4 text-accent-orange" />
              <span className="text-gray-400 text-sm">Volume 24h</span>
            </div>
            <div className="text-white font-medium">$2.1M</div>
          </div>
        </div>

        <div className="bg-dark-100 p-3 rounded-lg">
          <div className="flex justify-between items-center mb-2">
            <span className="text-gray-400 text-sm">Probability</span>
            <span className="text-white font-medium">65%</span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-accent-green to-primary-500 h-2 rounded-full" 
              style={{ width: '65%' }}
            ></div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-700">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 py-3 px-4 text-sm font-medium transition-colors ${
              activeTab === tab.id
                ? 'text-primary-500 border-b-2 border-primary-500'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="flex-1 overflow-y-auto">
        {activeTab === 'positions' && (
          <div className="p-4">
            <h4 className="text-white font-medium mb-3">Your Positions</h4>
            {userPositions.length === 0 ? (
              <div className="text-gray-400 text-center py-8">
                No positions yet. Make your first trade!
              </div>
            ) : (
              <div className="space-y-3">
                {userPositions.map(position => (
                  <div key={position.id} className="bg-dark-100 p-3 rounded-lg">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <div className="text-white font-medium">{position.market}</div>
                        <div className={`text-sm ${
                          position.type === 'YES' ? 'text-accent-green' : 'text-accent-pink'
                        }`}>
                          {position.type} • ${position.amount}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-accent-green text-sm">+$12.50</div>
                        <div className="text-gray-400 text-xs">+8.3%</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'orderbook' && (
          <div className="p-4">
            <div className="space-y-4">
              {/* Asks */}
              <div>
                <h4 className="text-accent-pink font-medium mb-2">Asks</h4>
                {mockOrderBook.asks.map((ask, index) => (
                  <div key={index} className="flex justify-between items-center py-1 text-sm">
                    <span className="text-accent-pink">${ask.price}</span>
                    <span className="text-gray-400">{ask.amount}</span>
                  </div>
                ))}
              </div>

              {/* Current Price */}
              <div className="text-center py-2 border-y border-gray-700">
                <span className="text-white font-medium">${marketData.currentPrice.toFixed(2)}</span>
              </div>

              {/* Bids */}
              <div>
                <h4 className="text-accent-green font-medium mb-2">Bids</h4>
                {mockOrderBook.bids.map((bid, index) => (
                  <div key={index} className="flex justify-between items-center py-1 text-sm">
                    <span className="text-accent-green">${bid.price}</span>
                    <span className="text-gray-400">{bid.amount}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'markets' && (
          <div className="p-4">
            <h4 className="text-white font-medium mb-3">Trending Markets</h4>
            <div className="space-y-3">
              {trendingMarkets.map((market, index) => (
                <div key={index} className="bg-dark-100 p-3 rounded-lg hover:bg-gray-800 transition-colors cursor-pointer">
                  <div className="flex justify-between items-start mb-2">
                    <div className="text-white font-medium text-sm">{market.name}</div>
                    <div className={`flex items-center space-x-1 text-xs ${
                      market.change >= 0 ? 'text-accent-green' : 'text-accent-pink'
                    }`}>
                      {market.change >= 0 ? (
                        <TrendingUp className="w-3 h-3" />
                      ) : (
                        <TrendingDown className="w-3 h-3" />
                      )}
                      <span>{market.change >= 0 ? '+' : ''}{market.change}%</span>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <div className="text-primary-500 font-medium">${market.price}</div>
                    <div className="text-gray-400 text-xs">{market.volume}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MarketPanel;