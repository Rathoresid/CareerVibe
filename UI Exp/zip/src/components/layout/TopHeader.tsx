import React from 'react';
import { Search, Zap, Bell, ChevronDown } from 'lucide-react';

export function TopHeader() {
  return (
    <header className="h-16 bg-white border-b border-gray-200 sticky top-0 z-50 flex items-center justify-between px-6 shrink-0">
      {/* Left: Search Bar */}
      <div className="w-96 bg-gray-100 rounded-full flex items-center px-4 py-2">
        <Search className="w-4 h-4 text-gray-400 mr-2 shrink-0" />
        <input
          type="text"
          placeholder="Search for jobs, roles or companies..."
          className="bg-transparent border-none outline-none text-sm text-gray-900 placeholder-gray-400 w-full"
        />
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-4">
        {/* Career Credits */}
        <div className="flex items-center gap-1.5 text-sm font-medium text-gray-700">
          <Zap className="w-4 h-4 text-orange-500 fill-orange-500" />
          <span>1,000</span>
          <span className="text-xs text-gray-500 ml-0.5">Career Credits</span>
        </div>

        {/* Notifications */}
        <button className="relative p-2 hover:bg-gray-100 rounded-full transition-colors">
          <Bell className="w-5 h-5 text-gray-600" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>

        {/* User Profile */}
        <button className="flex items-center gap-3 pl-4 border-l border-gray-200 outline-none">
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-orange-200 to-orange-400 flex items-center justify-center text-white font-semibold text-sm">
            AJ
          </div>
          <div className="flex flex-col items-start leading-tight">
            <span className="text-sm font-medium text-gray-900">Alex Johnson</span>
            <span className="text-xs text-gray-500">Job Seeker</span>
          </div>
          <ChevronDown className="w-4 h-4 text-gray-400" />
        </button>
      </div>
    </header>
  );
}
