import { useState } from 'react';
import { 
  Home, 
  Target, 
  TrendingUp, 
  FileText, 
  Briefcase, 
  MessageCircle, 
  User, 
  Settings,
  ChevronDown,
  ChevronUp,
  Crown,
  Check,
  Star
} from 'lucide-react';
import { ViewState } from '../types';
import { cn } from '../lib/utils';

interface LeftSidebarProps {
  currentView: ViewState;
  onViewChange: (view: ViewState) => void;
  isOpen: boolean;
  closeSidebar: () => void;
}

export default function LeftSidebar({ currentView, onViewChange, isOpen, closeSidebar }: LeftSidebarProps) {
  const [expandedMenus, setExpandedMenus] = useState<Record<string, boolean>>({
    jobMatch: false,
    careerGrowth: false,
    resume: false
  });

  const toggleMenu = (menu: string) => {
    setExpandedMenus(prev => ({
      ...prev,
      [menu]: !prev[menu]
    }));
  };

  const navItemClass = (isActive: boolean) => cn(
    "flex items-center gap-3 w-full h-12 px-5 text-sm font-medium transition-all duration-150 cursor-pointer",
    isActive 
      ? "text-careervibe-orange bg-careervibe-orange-light border-l-[3px] border-careervibe-orange font-semibold px-[17px]" 
      : "text-careervibe-text-tertiary hover:bg-careervibe-surface hover:text-careervibe-text-primary border-l-[3px] border-transparent px-[17px]"
  );

  const subMenuItemClass = (isActive: boolean) => cn(
    "flex items-center w-full h-10 pl-12 pr-5 text-[13px] transition-colors cursor-pointer",
    isActive
      ? "text-careervibe-orange font-medium"
      : "text-careervibe-text-tertiary hover:text-careervibe-text-primary"
  );

  return (
    <aside className={cn(
      "fixed md:left-0 top-16 w-[240px] h-[calc(100vh-64px)] bg-white border-r border-gray-200 overflow-y-auto py-4 z-30 transition-transform duration-300 md:translate-x-0 flex flex-col",
      isOpen ? "translate-x-0" : "-translate-x-full"
    )}>
      <nav className="flex-1">
        <button 
          onClick={() => { onViewChange('home'); closeSidebar(); }}
          className={navItemClass(currentView === 'home')}
        >
          <Home size={20} />
          <span>Home</span>
        </button>

        {/* AI Job Match Menu */}
        <div>
          <button 
            onClick={() => toggleMenu('jobMatch')}
            className={navItemClass(currentView === 'job-matches')}
          >
            <Target size={20} />
            <span className="flex-1 text-left">AI Job Match</span>
            <ChevronDown size={16} className={cn("transition-transform", expandedMenus.jobMatch && "rotate-180")} />
          </button>
          
          {expandedMenus.jobMatch && (
            <div className="bg-white py-1">
              <button 
                onClick={() => { onViewChange('job-matches'); closeSidebar(); }}
                className={subMenuItemClass(currentView === 'job-matches')}
              >
                Job Recommendations
              </button>
              <button className={subMenuItemClass(false)}>Saved Jobs</button>
              <button className={subMenuItemClass(false)}>Application Tracker</button>
            </div>
          )}
        </div>

        {/* Career Growth Menu */}
        <div>
          <button 
            onClick={() => toggleMenu('careerGrowth')}
            className={navItemClass(currentView === 'career-path')}
          >
            <TrendingUp size={20} />
            <span className="flex-1 text-left">Career Growth</span>
            <ChevronDown size={16} className={cn("transition-transform", expandedMenus.careerGrowth && "rotate-180")} />
          </button>
          
          {expandedMenus.careerGrowth && (
            <div className="bg-white py-1">
              <button 
                onClick={() => { onViewChange('career-path'); closeSidebar(); }}
                className={subMenuItemClass(currentView === 'career-path')}
              >
                Career Path
              </button>
              <button className={subMenuItemClass(false)}>Skill Gap Analysis</button>
              <button className={subMenuItemClass(false)}>Learning Roadmap</button>
            </div>
          )}
        </div>

        {/* Resume & LinkedIn Studio Menu */}
        <div>
          <button 
            onClick={() => toggleMenu('resume')}
            className={navItemClass(false)}
          >
            <FileText size={20} />
            <span className="flex-1 text-left">Resume Studio</span>
            <ChevronDown size={16} className={cn("transition-transform", expandedMenus.resume && "rotate-180")} />
          </button>
          
          {expandedMenus.resume && (
            <div className="bg-white py-1">
              <button className={subMenuItemClass(false)}>Resume Builder</button>
              <button className={subMenuItemClass(false)}>Resume Analyzer</button>
              <button className={subMenuItemClass(false)}>LinkedIn Optimizer</button>
            </div>
          )}
        </div>

        <button className={navItemClass(false)}>
          <Briefcase size={20} />
          <span>Applications</span>
        </button>

        <button className={navItemClass(false)}>
          <MessageCircle size={20} />
          <span>AI Career Coach</span>
          <span className="ml-auto bg-green-50 text-green-600 text-[10px] font-semibold px-2 py-0.5 rounded-full">
            Free
          </span>
        </button>

        <button 
          onClick={() => { onViewChange('profile'); closeSidebar(); }}
          className={navItemClass(currentView === 'profile')}
        >
          <User size={20} />
          <span>Profile</span>
        </button>

        <button 
          onClick={() => { onViewChange('settings'); closeSidebar(); }}
          className={navItemClass(currentView === 'settings')}
        >
          <Settings size={20} />
          <span>Settings</span>
        </button>
      </nav>

      {/* Bottom Sections */}
      <div className="mt-8">
        {/* Upgrade Section */}
        <div className="bg-careervibe-orange-light rounded-xl p-4 mx-4 mb-4">
          <div className="flex items-center gap-2 mb-3">
            <Crown size={16} className="text-careervibe-orange" />
            <span className="text-sm font-semibold text-careervibe-text-primary">Upgrade for More Power</span>
          </div>
          
          <ul className="space-y-2 mb-3">
            {["Unlimited job matches", "Advanced AI analysis", "Priority support", "Resume builder access"].map((benefit, i) => (
              <li key={i} className="flex items-center gap-2 text-xs text-careervibe-text-tertiary">
                <Check size={12} className="text-careervibe-orange flex-shrink-0" />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
          
          <button className="w-full h-10 bg-careervibe-orange hover:bg-careervibe-orange-dark text-white rounded-lg text-sm font-semibold transition-colors">
            Upgrade Now
          </button>
        </div>

        {/* Career Score */}
        <div className="bg-careervibe-surface rounded-xl p-4 mx-4">
          <div className="flex items-center gap-2 mb-2">
            <Star size={16} className="text-careervibe-orange fill-careervibe-orange" />
            <span className="text-sm font-semibold text-careervibe-text-primary">Your Career Score</span>
          </div>
          
          <div className="flex items-end gap-2 mb-2">
            <span className="text-5xl font-bold text-careervibe-text-primary leading-none -tracking-tight">72</span>
            <span className="text-xs text-careervibe-text-tertiary mb-1">Looking good!</span>
          </div>
          
          <div className="h-1.5 bg-gray-200 rounded-full w-full mb-3 overflow-hidden">
            <div className="h-full bg-careervibe-orange rounded-full" style={{ width: '72%' }} />
          </div>
          
          <button className="text-xs font-semibold text-careervibe-orange hover:underline text-left">
            Improve Now
          </button>
        </div>
      </div>
    </aside>
  );
}
