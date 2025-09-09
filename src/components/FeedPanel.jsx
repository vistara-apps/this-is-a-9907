import React from 'react';
import { TrendingUp, TrendingDown, MessageCircle, Heart } from 'lucide-react';

const FeedPanel = () => {
  const feedItems = [
    {
      id: 1,
      user: { name: 'Alex Chen', avatar: '👨‍💻' },
      action: 'bought',
      amount: '$150',
      market: 'Bitcoin > $50k by Dec',
      type: 'YES',
      time: '2m ago',
      likes: 12,
      comments: 3
    },
    {
      id: 2,
      user: { name: 'Sarah Kim', avatar: '👩‍🎓' },
      action: 'sold',
      amount: '$75',
      market: 'Tesla Stock +10%',
      type: 'NO',
      time: '5m ago',
      likes: 8,
      comments: 1
    },
    {
      id: 3,
      user: { name: 'Mike Ross', avatar: '👨‍⚖️' },
      action: 'predicted',
      amount: '$300',
      market: 'Election Outcome',
      type: 'YES',
      time: '10m ago',
      likes: 25,
      comments: 7
    },
    {
      id: 4,
      user: { name: 'Emma Stone', avatar: '👩‍🎨' },
      action: 'won',
      amount: '$500',
      market: 'Weather Forecast',
      type: 'YES',
      time: '15m ago',
      likes: 45,
      comments: 12
    },
    {
      id: 5,
      user: { name: 'David Park', avatar: '👨‍🔬' },
      action: 'bought',
      amount: '$200',
      market: 'Tech IPO Success',
      type: 'NO',
      time: '22m ago',
      likes: 18,
      comments: 5
    }
  ];

  return (
    <div className="p-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-white">Activity Feed</h2>
        <button className="text-primary-500 text-sm hover:text-primary-400">
          View All
        </button>
      </div>

      <div className="space-y-4">
        {feedItems.map(item => (
          <div key={item.id} className="bg-dark-100 rounded-lg p-4 hover:bg-gray-800 transition-colors">
            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 bg-gray-600 rounded-full flex items-center justify-center text-lg">
                {item.user.avatar}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-1">
                  <span className="font-medium text-white">{item.user.name}</span>
                  <span className="text-gray-400 text-sm">{item.action}</span>
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    item.type === 'YES' 
                      ? 'bg-accent-green bg-opacity-20 text-accent-green' 
                      : 'bg-accent-pink bg-opacity-20 text-accent-pink'
                  }`}>
                    {item.type}
                  </span>
                </div>
                
                <p className="text-gray-300 text-sm mb-2">{item.market}</p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-accent-green font-medium">{item.amount}</span>
                    <span className="text-gray-500 text-xs">{item.time}</span>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <button className="flex items-center space-x-1 text-gray-400 hover:text-accent-pink transition-colors">
                      <Heart className="w-4 h-4" />
                      <span className="text-xs">{item.likes}</span>
                    </button>
                    <button className="flex items-center space-x-1 text-gray-400 hover:text-primary-500 transition-colors">
                      <MessageCircle className="w-4 h-4" />
                      <span className="text-xs">{item.comments}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeedPanel;