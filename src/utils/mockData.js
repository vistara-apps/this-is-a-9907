export const generateMockData = () => {
  // Generate chart data for the last 24 hours
  const chartData = [];
  const basePrice = 47.50;
  const now = new Date();
  
  for (let i = 23; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 60 * 60 * 1000);
    const price = basePrice + (Math.random() - 0.5) * 4 + Math.sin(i / 4) * 2;
    
    chartData.push({
      time: time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      price: Number(price.toFixed(2)),
      volume: Math.floor(Math.random() * 1000) + 500
    });
  }

  return {
    symbol: 'BTC-PRED',
    name: 'Bitcoin > $50k by December',
    description: 'Will Bitcoin reach $50,000 by December 31st, 2024?',
    currentPrice: chartData[chartData.length - 1].price,
    priceChange: ((chartData[chartData.length - 1].price - chartData[0].price) / chartData[0].price) * 100,
    chartData,
    volume24h: 2100000,
    traders: 1247,
    probability: 0.65
  };
};

export const generateRealtimeUpdate = (currentData) => {
  const priceChange = (Math.random() - 0.5) * 0.5; // Small random change
  const newPrice = Math.max(0.01, currentData.currentPrice + priceChange);
  
  return {
    ...currentData,
    currentPrice: Number(newPrice.toFixed(2)),
    priceChange: ((newPrice - currentData.chartData[0].price) / currentData.chartData[0].price) * 100
  };
};