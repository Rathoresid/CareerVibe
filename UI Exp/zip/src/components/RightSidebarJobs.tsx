import React from 'react';
import { Info, TrendingUp, Crown, ArrowRight, Settings } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

export function RightSidebarJobs() {
  const chartData = [
    { name: 'High Match', value: 12, color: '#22C55E' },
    { name: 'Good Match', value: 10, color: '#3B82F6' },
    { name: 'Fair Match', value: 6, color: '#A855F7' },
  ];

  return (
    <div className="hidden xl:block w-80 shrink-0 space-y-6">
      {/* Match Settings Link */}
      <div className="flex justify-end mb-4">
        <button className="text-xs font-medium text-gray-500 flex items-center justify-end gap-1 hover:text-gray-700 transition-colors">
          Match Settings <Settings className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Your Match Overview Card */}
      <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100 mt-0!">
        <div className="flex items-center gap-2 mb-4">
          <h3 className="text-sm font-semibold text-gray-900">Your Match Overview</h3>
          <Info className="w-3.5 h-3.5 text-gray-400" />
        </div>
        
        <div className="flex items-center gap-4">
          <div className="relative w-[100px] h-[100px] shrink-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={36}
                  outerRadius={48}
                  paddingAngle={2}
                  dataKey="value"
                  strokeWidth={0}
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-xl font-bold text-gray-900 leading-none">28</span>
              <span className="text-[10px] text-gray-500 mt-0.5">Total Matches</span>
            </div>
          </div>
          
          <div className="flex-1 space-y-2">
            {chartData.map((item, i) => (
              <div key={i} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-gray-600 truncate">{item.name}</span>
                </div>
                <span className="font-medium text-gray-900">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Applications Card */}
      <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
        <p className="text-xs text-gray-600">
          Apply to <span className="font-semibold text-gray-900">25</span> more jobs to unlock unlimited applications.
        </p>
        <div className="mt-3 h-2 bg-gray-100 rounded-full overflow-hidden">
          <div className="h-full bg-orange-500 rounded-full" style={{ width: '20%' }}></div>
        </div>
        <div className="flex justify-between text-xs text-gray-400 mt-2">
          <span>5 / 25 Applications Used</span>
        </div>
      </div>

      {/* Improve Your Match Score Card */}
      <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-orange-500" />
          <h3 className="text-sm font-semibold text-gray-900">Improve Your Match Score</h3>
        </div>
        <p className="text-xs text-gray-500 mt-1">Key areas to improve for better job matches.</p>
        
        <div className="space-y-3 mt-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-900">A/B Testing</span>
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-orange-600 bg-orange-50 px-1.5 py-0.5 rounded">High Impact</span>
              <span className="text-xs font-bold text-green-600">+15%</span>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-900">Data Analytics</span>
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-orange-600 bg-orange-50 px-1.5 py-0.5 rounded">High Impact</span>
              <span className="text-xs font-bold text-green-600">+12%</span>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-900">Stakeholder Mgmt</span>
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded">Medium Impact</span>
              <span className="text-xs font-bold text-green-600">+8%</span>
            </div>
          </div>
        </div>
        <button className="text-xs font-medium text-orange-500 mt-4 flex items-center gap-1 hover:text-orange-600 transition-colors w-max">
          View All Skill Gaps <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Unlock Premium Card */}
      <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
        <div className="flex items-center gap-2 mb-3">
          <Crown className="w-4 h-4 text-orange-500" />
          <h3 className="text-sm font-semibold text-gray-900">Unlock Premium Benefits</h3>
        </div>
        <ul className="space-y-2">
          <li className="flex items-start gap-2">
            <Crown className="w-3.5 h-3.5 text-orange-500 mt-0.5 shrink-0 hidden" />
            <span className="text-orange-500 mt-0.5 text-[10px]">✔</span>
            <span className="text-xs text-gray-600">Unlimited job matches</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-orange-500 mt-0.5 text-[10px]">✔</span>
            <span className="text-xs text-gray-600">Advanced AI resume optimization</span>
          </li>
          <li className="flex items-start gap-2">
             <span className="text-orange-500 mt-0.5 text-[10px]">✔</span>
            <span className="text-xs text-gray-600">LinkedIn profile insights</span>
          </li>
          <li className="flex items-start gap-2">
             <span className="text-orange-500 mt-0.5 text-[10px]">✔</span>
            <span className="text-xs text-gray-600">Priority support</span>
          </li>
        </ul>
        <button className="mt-4 w-full bg-orange-500 hover:bg-orange-600 text-white text-sm font-medium py-2.5 rounded-lg flex items-center justify-center gap-2 transition-colors">
          Upgrade Now <ArrowRight className="w-4 h-4" />
        </button>
        <p className="text-xs text-gray-400 text-center mt-3">Starting at ₹499/month</p>
      </div>
    </div>
  );
}
