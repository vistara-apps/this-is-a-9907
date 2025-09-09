import React from 'react';
import { Bell, Settings, User, Search } from 'lucide-react';

const Header = ({ userBalance }) => {
  return (
    <header className="h-16 bg-dark-200 border-b border-gray-700 flex items-center justify-between px-6">
      {/* Left - Logo and Navigation */}
      <div className="flex items-center space-x-6">
        <div className="text-xl font-bold text-white">
          Prediction Market
        </div>
        
        <nav className="hidden md:flex space-x-6">
          <a href="#" className="text-gray-300 hover:text-white transition-colors">
            Markets
          </a>
          <a href="#" className="text-gray-300 hover:text-white transition-colors">
            Portfolio
          </a>
          <a href="#" className="text-gray-300 hover:text-white transition-colors">
            Leaderboard
          </a>
        </nav>
      </div>

      {/* Center - Search */}
      <div className="flex-1 max-w-md mx-8">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search markets..."
            className="w-full bg-dark-100 border border-gray-600 rounded-lg pl-10 pr-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-primary-500"
          />
        </div>
      </div>

      {/* Right - User Info */}
      <div className="flex items-center space-x-4">
        {/* Balance */}
        <div className="hidden md:flex items-center space-x-2 bg-dark-100 px-3 py-2 rounded-lg">
          <div className="w-2 h-2 bg-accent-green rounded-full"></div>
          <span className="text-accent-green font-medium">
            ${userBalance.toFixed(2)}
          </span>
        </div>

        {/* Notifications */}
        <button className="p-2 text-gray-400 hover:text-white transition-colors">
          <Bell className="w-5 h-5" />
        </button>

        {/* Settings */}
        <button className="p-2 text-gray-400 hover:text-white transition-colors">
          <Settings className="w-5 h-5" />
        </button>

        {/* Profile */}
        <button className="flex items-center space-x-2 bg-dark-100 px-3 py-2 rounded-lg hover:bg-gray-700 transition-colors">
          <User className="w-5 h-5 text-gray-400" />
          <span className="hidden md:block text-white">John Doe</span>
        </button>
      </div>
    </header>
  );
};

export default Header;