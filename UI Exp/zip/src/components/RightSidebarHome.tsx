import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

export function RightSidebarHome() {
  return (
    <div className="hidden xl:block w-80 shrink-0 space-y-6">
      {/* Profile Strength Card */}
      <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
        <h3 className="text-sm font-semibold text-gray-900">Profile Strength</h3>
        <div className="flex items-start gap-4 mt-3">
          <div className="relative flex items-center justify-center w-14 h-14 shrink-0">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="28"
                cy="28"
                r="25"
                stroke="#E5E7EB"
                strokeWidth="6"
                fill="transparent"
              />
              <circle
                cx="28"
                cy="28"
                r="25"
                stroke="#22C55E"
                strokeWidth="6"
                fill="transparent"
                strokeDasharray={157}
                strokeDashoffset={157 - (157 * 35) / 100}
                className="transition-all duration-1000 ease-in-out"
              />
            </svg>
            <span className="absolute text-xs font-bold text-gray-900">35%</span>
          </div>
          <div className="flex flex-col">
            <p className="text-xs text-gray-600 leading-relaxed">
              Your profile is missing some key information.
            </p>
            <button className="text-xs font-medium text-orange-500 mt-2 flex items-center gap-1 hover:text-orange-600 w-max transition-colors">
              Complete Profile <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* AI Tip Card */}
      <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
        <div className="flex items-center gap-2 mb-2">
          <div className="text-purple-500">
            <Sparkles className="w-4 h-4 fill-current" />
          </div>
          <h3 className="text-sm font-semibold text-gray-900">AI Tip for You</h3>
        </div>
        <p className="text-xs text-gray-600 leading-relaxed">
          Complete your profile and upload your resume to get accurate job matches.
        </p>
        <button className="text-xs font-medium text-orange-500 mt-3 flex items-center gap-1 hover:text-orange-600 w-max transition-colors">
          See How It Works <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* AI Career Coach Card */}
      <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
        <div className="flex items-center mb-2">
          <Sparkles className="w-4 h-4 text-green-500 mr-2" />
          <h3 className="text-sm font-semibold text-gray-900">AI Career Coach</h3>
          <span className="bg-green-100 text-green-700 text-xs font-medium px-2 py-0.5 rounded-full ml-auto">
            Free
          </span>
        </div>
        <p className="text-xs text-gray-600 mt-2">
          Ask anything about your career and get AI-powered guidance.
        </p>
        <button className="mt-4 w-full bg-green-500 hover:bg-green-600 text-white text-sm font-medium py-2.5 rounded-lg flex items-center justify-center gap-2 transition-colors">
          Start Chatting <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Top Roles Card */}
      <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Top Roles for You</h3>
        <ul className="space-y-3">
          <li className="flex items-center justify-between">
            <span className="text-sm text-gray-900">Product Manager</span>
            <span className="bg-green-100 text-green-700 text-xs font-medium px-2 py-0.5 rounded-full">
              High Match
            </span>
          </li>
          <li className="flex items-center justify-between">
            <span className="text-sm text-gray-900">Business Analyst</span>
            <span className="bg-green-100 text-green-700 text-xs font-medium px-2 py-0.5 rounded-full">
              High Match
            </span>
          </li>
          <li className="flex items-center justify-between">
            <span className="text-sm text-gray-900">Project Manager</span>
            <span className="bg-blue-100 text-blue-700 text-xs font-medium px-2 py-0.5 rounded-full">
              Good Match
            </span>
          </li>
        </ul>
        <button className="text-xs font-medium text-orange-500 mt-4 flex items-center gap-1 hover:text-orange-600 transition-colors w-max">
          View All Matches <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
