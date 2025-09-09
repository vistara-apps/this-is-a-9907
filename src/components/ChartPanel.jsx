import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';
import { TrendingUp, TrendingDown } from 'lucide-react';

const ChartPanel = ({ marketData, onTrade }) => {
  const [tradeAmount, setTradeAmount] = useState(100);
  const [selectedTimeframe, setSelectedTimeframe] = useState('1D');

  const timeframes = ['1H', '4H', '1D', '1W', '1M'];

  const handleTrade = (type) => {
    onTrade(type, tradeAmount, marketData.currentPrice);
  };

  return (
    <div className="h-full flex flex-col">
      {/* Market Header */}
      <div className="p-6 border-b border-gray-700">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-white mb-1">{marketData.name}</h1>
            <p className="text-gray-400">{marketData.description}</p>
          </div>
          
          <div className="text-right">
            <div className="text-3xl font-bold text-white mb-1">
              ${marketData.currentPrice.toFixed(2)}
            </div>
            <div className={`flex items-center space-x-1 ${
              marketData.priceChange >= 0 ? 'text-accent-green' : 'text-accent-pink'
            }`}>
              {marketData.priceChange >= 0 ? (
                <TrendingUp className="w-4 h-4" />
              ) : (
                <TrendingDown className="w-4 h-4" />
              )}
              <span>{marketData.priceChange >= 0 ? '+' : ''}{marketData.priceChange.toFixed(2)}%</span>
            </div>
          </div>
        </div>

        {/* Timeframe Selector */}
        <div className="flex space-x-2">
          {timeframes.map(tf => (
            <button
              key={tf}
              onClick={() => setSelectedTimeframe(tf)}
              className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                selectedTimeframe === tf
                  ? 'bg-primary-500 text-white'
                  : 'bg-dark-200 text-gray-400 hover:text-white'
              }`}
            >
              {tf}
            </button>
          ))}
        </div>
      </div>

      {/* Chart */}
      <div className="flex-1 p-6">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={marketData.chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis 
              dataKey="time" 
              stroke="#9CA3AF" 
              fontSize={12}
            />
            <YAxis 
              stroke="#9CA3AF" 
              fontSize={12}
              domain={['dataMin - 1', 'dataMax + 1']}
            />
            <Line
              type="monotone"
              dataKey="price"
              stroke="#0ea5e9"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4, stroke: '#0ea5e9', strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Trading Interface */}
      <div className="p-6 border-t border-gray-700 bg-dark-200">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Amount Input */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Trade Amount
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">$</span>
              <input
                type="number"
                value={tradeAmount}
                onChange={(e) => setTradeAmount(Number(e.target.value))}
                className="w-full bg-dark-100 border border-gray-600 rounded-lg pl-8 pr-4 py-3 text-white focus:outline-none focus:border-primary-500"
                placeholder="0.00"
              />
            </div>
          </div>

          {/* Trade Buttons */}
          <div className="flex space-x-3">
            <button
              onClick={() => handleTrade('YES')}
              className="flex-1 bg-accent-green hover:bg-green-600 text-white font-medium py-3 px-6 rounded-lg transition-colors"
            >
              Buy YES
            </button>
            <button
              onClick={() => handleTrade('NO')}
              className="flex-1 bg-accent-pink hover:bg-pink-600 text-white font-medium py-3 px-6 rounded-lg transition-colors"
            >
              Buy NO
            </button>
          </div>
        </div>

        {/* Quick Amount Buttons */}
        <div className="flex space-x-2 mt-4">
          {[25, 50, 100, 250, 500].map(amount => (
            <button
              key={amount}
              onClick={() => setTradeAmount(amount)}
              className="px-3 py-1 bg-dark-100 hover:bg-gray-700 text-gray-300 text-sm rounded transition-colors"
            >
              ${amount}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ChartPanel;