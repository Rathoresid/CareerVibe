import { Bell, Search, Zap, ChevronDown, Menu } from 'lucide-react';
import { ViewState } from '../types';

interface HeaderProps {
  toggleSidebar: () => void;
  onViewChange: (view: ViewState) => void;
}

export default function Header({ toggleSidebar, onViewChange }: HeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-white border-b border-careervibe-border flex items-center justify-between px-4 md:px-6 z-50 shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
      <div className="flex items-center gap-4">
        <button 
          onClick={toggleSidebar}
          className="md:hidden p-2 text-careervibe-text-tertiary hover:bg-careervibe-surface rounded-lg"
        >
          <Menu size={24} />
        </button>
        <div 
          className="text-careervibe-orange font-bold text-2xl tracking-[-0.5px] cursor-pointer"
          onClick={() => onViewChange('home')}
        >
          CareerVibe
        </div>
      </div>

      <div className="hidden md:flex relative w-[40%] min-w-[300px] max-w-[600px]">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search size={18} className="text-gray-400" />
        </div>
        <input
          type="text"
          placeholder="Search for jobs, roles or companies..."
          className="block w-full h-10 pl-10 pr-4 bg-gray-50 border border-gray-200 rounded-xl text-sm placeholder-gray-400 focus:outline-none focus:border-careervibe-orange focus:ring-3 focus:ring-careervibe-orange/10 transition-all duration-200"
        />
      </div>

      <div className="flex items-center gap-6">
        <div className="hidden sm:flex items-center gap-2">
          <Zap size={20} className="text-careervibe-amber fill-careervibe-amber" />
          <div className="flex items-baseline gap-1.5">
            <span className="font-semibold text-sm text-careervibe-text-primary">1,000</span>
            <span className="text-xs text-careervibe-text-tertiary">Career Credits</span>
          </div>
        </div>

        <button className="relative p-1.5 hover:bg-gray-50 rounded-lg text-gray-500 hover:text-gray-700 transition-colors">
          <Bell size={20} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
        </button>

        <div className="flex items-center gap-2 cursor-pointer group">
          <div className="w-8 h-8 rounded-full bg-careervibe-orange flex items-center justify-center text-white font-medium text-sm">
            AJ
          </div>
          <div className="hidden lg:block text-left">
            <div className="text-sm font-semibold text-careervibe-text-primary leading-tight group-hover:text-careervibe-orange transition-colors">Alex Johnson</div>
            <div className="text-xs text-careervibe-text-tertiary">Job Seeker</div>
          </div>
          <ChevronDown size={14} className="text-gray-400 ml-1" />
        </div>
      </div>
    </header>
  );
}
