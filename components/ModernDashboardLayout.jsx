"use client";

import React, { useState, useRef } from 'react';
import { Search, Zap, Bell, ChevronDown, Menu, Sparkles, Home, TrendingUp, FileText, Briefcase, MessageSquare, User, Settings as SettingsIcon, Crown, CheckCircle2, ArrowRight, X } from 'lucide-react';

/**
 * ModernDashboardLayout - Integrates reference design with existing functionality
 * This wraps the existing app logic with the new UI from the reference designs
 */
export default function ModernDashboardLayout({
  // User and auth
  user,
  onSignOut,

  // Navigation
  activeTab,
  setActiveTab,
  onNavigate,

  // State
  profile,
  jobs,
  savedJobs,

  // Children (main content)
  children,

  // Theme
  isDark = false,
  toggleTheme,

  // Other props
  credits = 1000,
}) {
  const [showLeftDrawer, setShowLeftDrawer] = useState(false);
  const [showRightDrawer, setShowRightDrawer] = useState(false);
  const [avatarMenuOpen, setAvatarMenuOpen] = useState(false);
  const menuRef = useRef(null);

  const displayName = user?.displayName || user?.email?.split("@")[0] || "User";
  const initials = displayName
    .split(" ")
    .map((w) => w[0])
    .join("")
    .substring(0, 2)
    .toUpperCase();

  // Navigation items matching reference design
  const navItems = [
    { name: 'Home', id: 'find', icon: Home },
    { name: 'AI Job Match', id: 'find', icon: Sparkles },
    { name: 'Career Growth', id: 'career', icon: TrendingUp },
    { name: 'Resume & LinkedIn Studio', id: 'resume', icon: FileText },
    { name: 'Applications', id: 'applied', icon: Briefcase },
    { name: 'AI Career Coach', id: 'coach', icon: MessageSquare, badge: 'Free' },
    { name: 'Profile', id: 'profile', icon: User, isRoute: true },
    { name: 'Settings', id: 'settings', icon: SettingsIcon, isRoute: true },
  ];

  const handleNavClick = (item) => {
    if (item.isRoute) {
      onNavigate?.(item.id);
    } else {
      setActiveTab?.(item.id);
    }
    setShowLeftDrawer(false);
  };

  return (
    <div className="flex h-screen w-full bg-gray-50 overflow-hidden">
      {/* TOP HEADER */}
      <header className="fixed top-0 left-0 right-0 h-16 bg-white border-b border-gray-200 z-50 flex items-center justify-between px-4 md:px-6 shadow-sm">
        {/* Mobile Menu Button */}
        <button
          onClick={() => setShowLeftDrawer(true)}
          className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors mr-2"
        >
          <Menu className="w-5 h-5 text-gray-600" />
        </button>

        {/* Logo */}
        <div className="flex items-center cursor-pointer" onClick={() => window.location.href = '/'}>
          <Sparkles className="text-orange-500 w-6 h-6 mr-2" />
          <span className="text-xl font-bold text-gray-900 hidden sm:inline">CareerVibe</span>
        </div>

        {/* Search Bar - Desktop */}
        <div className="hidden md:flex w-full max-w-md bg-gray-100 rounded-full items-center px-4 py-2 mx-4">
          <Search className="w-4 h-4 text-gray-400 mr-2 shrink-0" />
          <input
            type="text"
            placeholder="Search for jobs, roles or companies..."
            className="bg-transparent border-none outline-none text-sm text-gray-900 placeholder-gray-400 w-full"
          />
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2 md:gap-4">
          {/* Career Credits */}
          <div className="hidden sm:flex items-center gap-1.5 text-sm font-medium text-gray-700">
            <Zap className="w-4 h-4 text-orange-500 fill-orange-500" />
            <span className="hidden lg:inline">{credits?.toLocaleString()}</span>
          </div>

          {/* Notifications */}
          <button className="relative p-2 hover:bg-gray-100 rounded-full transition-colors">
            <Bell className="w-5 h-5 text-gray-600" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
          </button>

          {/* User Profile Dropdown */}
          <div className="relative" ref={menuRef}>
            <button
              onClick={() => setAvatarMenuOpen(!avatarMenuOpen)}
              className="flex items-center gap-2 md:gap-3 pl-2 md:pl-4 border-l border-gray-200 outline-none hover:bg-gray-50 rounded-lg transition-colors py-1 pr-2"
            >
              <div className="w-8 h-8 md:w-9 md:h-9 rounded-full bg-gradient-to-tr from-orange-200 to-orange-400 flex items-center justify-center text-white font-semibold text-sm">
                {initials}
              </div>
              <div className="hidden lg:flex flex-col items-start leading-tight">
                <span className="text-sm font-medium text-gray-900">{displayName}</span>
                <span className="text-xs text-gray-500">Job Seeker</span>
              </div>
              <ChevronDown className="w-4 h-4 text-gray-400 hidden md:block" />
            </button>

            {/* Dropdown Menu */}
            {avatarMenuOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-50">
                <button
                  onClick={() => {
                    onNavigate?.('profile');
                    setAvatarMenuOpen(false);
                  }}
                  className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                >
                  <User className="w-4 h-4" />
                  Profile
                </button>
                <button
                  onClick={() => {
                    onNavigate?.('settings');
                    setAvatarMenuOpen(false);
                  }}
                  className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                >
                  <SettingsIcon className="w-4 h-4" />
                  Settings
                </button>
                <hr className="my-1 border-gray-200" />
                <button
                  onClick={() => {
                    onSignOut?.();
                    setAvatarMenuOpen(false);
                  }}
                  className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* LEFT SIDEBAR - Desktop */}
      <aside className="hidden lg:block fixed left-0 top-16 w-64 h-[calc(100vh-4rem)] bg-white border-r border-gray-200 overflow-y-auto z-40">
        <div className="flex flex-col h-full">
          {/* Navigation */}
          <div className="flex-1 py-4 px-3 space-y-1">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              const Icon = item.icon;
              return (
                <button
                  key={item.name}
                  onClick={() => handleNavClick(item)}
                  className={`w-full flex items-center px-3 py-2.5 rounded-lg transition-colors group ${
                    isActive
                      ? 'bg-orange-50 text-orange-600 border-l-[3px] border-orange-500'
                      : 'text-gray-600 hover:bg-gray-50 border-l-[3px] border-transparent'
                  }`}
                >
                  <Icon className={`w-5 h-5 mr-3 ${isActive ? 'text-orange-600' : 'text-gray-400 group-hover:text-gray-600'}`} />
                  <span className="text-sm font-medium flex-1 text-left">{item.name}</span>
                  {item.badge && (
                    <span className="bg-green-100 text-green-700 text-xs font-medium px-2 py-0.5 rounded-full ml-auto">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}

            {/* Premium Card */}
            <div className="mx-1 mt-4 p-4 rounded-xl border border-orange-200 bg-orange-50/50">
              <div className="flex items-center text-sm font-semibold text-gray-900 mb-3">
                <Crown className="w-4 h-4 text-orange-500 mr-2" />
                Upgrade for More Power
              </div>
              <ul className="space-y-2 text-xs text-gray-600 mb-4">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-orange-500 mt-0.5 shrink-0" />
                  <span>Unlimited AI Matches</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-orange-500 mt-0.5 shrink-0" />
                  <span>Advanced Resume Optimization</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-orange-500 mt-0.5 shrink-0" />
                  <span>LinkedIn Profile Insights</span>
                </li>
              </ul>
              <button className="w-full bg-orange-500 hover:bg-orange-600 text-white text-sm font-medium py-2 rounded-lg flex items-center justify-center gap-2 transition-colors">
                Upgrade Now <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Career Growth Widget */}
          <div className="mt-auto p-4 border-t border-gray-200 shrink-0">
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Your Career Growth</h3>
            <div className="flex items-center gap-4">
              <div className="relative flex items-center justify-center w-12 h-12">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="24" cy="24" r="20" stroke="#E5E7EB" strokeWidth="8" fill="transparent" />
                  <circle cx="24" cy="24" r="20" stroke="#22C55E" strokeWidth="8" fill="transparent" strokeDasharray={125.6} strokeDashoffset={125.6 - (125.6 * 35) / 100} className="transition-all duration-1000" />
                </svg>
                <span className="absolute text-xs font-bold text-gray-900">35%</span>
              </div>
              <div className="flex flex-col">
                <span className="text-xs text-gray-500 mb-1">Complete your profile</span>
                <button className="text-xs text-orange-500 font-medium flex items-center gap-1 hover:text-orange-600 transition-colors">
                  Improve Now <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* LEFT SIDEBAR - Mobile Drawer */}
      {showLeftDrawer && (
        <>
          <div className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden" onClick={() => setShowLeftDrawer(false)} />
          <aside className="fixed left-0 top-0 bottom-0 w-80 bg-white z-50 lg:hidden overflow-y-auto">
            <div className="flex items-center justify-between px-6 h-16 border-b border-gray-200">
              <div className="flex items-center">
                <Sparkles className="text-orange-500 w-6 h-6 mr-2" />
                <span className="text-xl font-bold text-gray-900">CareerVibe</span>
              </div>
              <button onClick={() => setShowLeftDrawer(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>
            <div className="py-4 px-3 space-y-1">
              {navItems.map((item) => {
                const isActive = activeTab === item.id;
                const Icon = item.icon;
                return (
                  <button
                    key={item.name}
                    onClick={() => handleNavClick(item)}
                    className={`w-full flex items-center px-3 py-2.5 rounded-lg transition-colors ${
                      isActive ? 'bg-orange-50 text-orange-600' : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <Icon className={`w-5 h-5 mr-3 ${isActive ? 'text-orange-600' : 'text-gray-400'}`} />
                    <span className="text-sm font-medium">{item.name}</span>
                    {item.badge && (
                      <span className="bg-green-100 text-green-700 text-xs font-medium px-2 py-0.5 rounded-full ml-auto">
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </aside>
        </>
      )}

      {/* MAIN CONTENT */}
      <main className="flex-1 lg:ml-64 mt-16 overflow-y-auto">
        <div className="p-6">
          {children}
        </div>
      </main>
    </div>
  );
}
