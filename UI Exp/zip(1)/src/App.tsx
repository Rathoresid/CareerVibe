import { useState } from 'react';
import Header from './components/header';
import LeftSidebar from './components/left-sidebar';
import RightSidebar from './components/right-sidebar';
import JobMatchesView from './views/job-matches';
import DashboardHomeView from './views/dashboard-home';
import CareerPathView from './views/career-path';
import ProfileView from './views/profile';
import SettingsView from './views/settings';
import { ViewState } from './types';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewState>('home');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Helper to render main content based on view state
  const renderContent = () => {
    switch (currentView) {
      case 'home':
        return <DashboardHomeView onViewChange={setCurrentView} />;
      case 'job-matches':
        return <JobMatchesView />;
      case 'career-path':
        return <CareerPathView />;
      case 'profile':
        return <ProfileView />;
      case 'settings':
        return <SettingsView />;
      default:
        return <DashboardHomeView onViewChange={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} onViewChange={setCurrentView} />
      
      <div className="mx-auto max-w-[1440px] pt-16 flex relative">
        {/* Mobile sidebar backdrop */}
        {isSidebarOpen && (
          <div 
            className="fixed inset-0 bg-black/50 z-40 md:hidden"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}
        
        <LeftSidebar 
          currentView={currentView} 
          onViewChange={setCurrentView} 
          isOpen={isSidebarOpen}
          closeSidebar={() => setIsSidebarOpen(false)}
        />
        
        {/* Main Content Area */}
        <main className="flex-1 min-w-0 p-4 md:p-6 transition-all duration-300 md:ml-[240px] xl:mr-[320px]">
          {renderContent()}
        </main>
        
        {/* Show Right Sidebar only on dashboard/job matches/home views possibly, but the prompt says 3-column layout */}
        {/* Will hide right sidebar gracefully on smaller screens */}
        <div className="hidden xl:block w-[320px] fixed right-[calc(max(0px,(100vw-1440px)/2))] top-16 h-[calc(100vh-64px)] overflow-y-auto bg-white border-l border-gray-200">
          <div className="p-6">
            <RightSidebar />
          </div>
        </div>
      </div>
    </div>
  );
}
