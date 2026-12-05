import React from 'react';
import { Outlet } from 'react-router-dom';
import { LeftSidebar } from './LeftSidebar';
import { TopHeader } from './TopHeader';

export function DashboardLayout() {
  return (
    <div className="flex h-screen w-full bg-gray-50 overflow-hidden">
      <LeftSidebar />
      <div className="flex-1 flex flex-col h-full min-w-0">
        <TopHeader />
        <div className="flex-1 overflow-y-auto">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
