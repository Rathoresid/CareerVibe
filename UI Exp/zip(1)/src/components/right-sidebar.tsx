import { PieChart, Pie, Cell } from 'recharts';
import { PieChart as PieChartIcon, TrendingUp, Crown, Check } from 'lucide-react';

export default function RightSidebar() {
  const chartData = [
    { name: 'High Match', value: 45, color: '#22C55E' },
    { name: 'Good Match', value: 35, color: '#3B82F6' },
    { name: 'Fair Match', value: 20, color: '#F59E0B' },
  ];

  return (
    <div className="flex flex-col h-full w-full">
      {/* Panel 1: Match Overview */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-4">
          <PieChartIcon size={16} className="text-careervibe-orange" />
          <h3 className="text-base font-semibold text-careervibe-text-primary">Match Overview</h3>
        </div>
        
        <div className="relative w-[120px] h-[120px] mx-auto mb-4">
          <PieChart width={120} height={120}>
            <Pie
              data={chartData}
              cx={55}
              cy={55}
              innerRadius={45}
              outerRadius={58}
              paddingAngle={2}
              dataKey="value"
              stroke="none"
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-2xl font-bold text-careervibe-text-primary">142</span>
            <span className="text-xs text-careervibe-text-tertiary">matches</span>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          {chartData.map((item, i) => (
            <div key={i} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-[2px]" style={{ backgroundColor: item.color }} />
                <span className="text-xs text-careervibe-text-tertiary">{item.name}</span>
              </div>
              <span className="text-xs font-semibold text-careervibe-text-secondary">{item.value}%</span>
            </div>
          ))}
        </div>
      </div>

      {/* Panel 2: Application Progress */}
      <div className="bg-careervibe-surface rounded-xl p-4 mb-6">
        <h3 className="text-sm font-semibold text-careervibe-text-primary mb-3">Application Progress</h3>
        <div className="h-2 bg-gray-200 rounded-full w-full mb-3 overflow-hidden">
          <div className="h-full bg-careervibe-green rounded-full" style={{ width: '20%' }} />
        </div>
        <p className="text-center text-xs text-careervibe-text-tertiary">2 of 10 applications viewed</p>
      </div>

      {/* Panel 3: Improve Your Match Score */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-3">
          <TrendingUp size={16} className="text-careervibe-orange" />
          <h3 className="text-base font-semibold text-careervibe-text-primary">Improve Your Match Score</h3>
        </div>
        
        <div className="space-y-3 mb-3">
          {[
            { skill: 'System Design', impact: 'Learn System Design', boost: '+12%' },
            { skill: 'React Performance', impact: 'Optimize React apps', boost: '+8%' },
            { skill: 'GraphQL', impact: 'API development', boost: '+5%' }
          ].map((item, i) => (
            <div key={i} className="flex items-center justify-between">
              <div>
                <div className="text-sm font-medium text-careervibe-text-secondary">{item.skill}</div>
                <div className="text-xs text-careervibe-text-tertiary">{item.impact}</div>
              </div>
              <div className="text-xs font-semibold text-careervibe-green">{item.boost}</div>
            </div>
          ))}
        </div>
        
        <button className="text-xs font-semibold text-careervibe-orange hover:underline">
          View All
        </button>
      </div>

      {/* Panel 4: Premium Benefits Card */}
      <div className="bg-careervibe-orange-light rounded-xl p-4 mt-auto">
        <div className="flex items-center gap-2 mb-3">
          <Crown size={16} className="text-careervibe-orange" />
          <h3 className="text-base font-semibold text-careervibe-text-primary">Premium Benefits</h3>
        </div>
        
        <ul className="space-y-2 mb-4">
          {["Unlimited AI analysis", "Priority job matching", "Resume builder", "Career coaching"].map((benefit, i) => (
            <li key={i} className="flex items-start gap-2 text-[13px] text-careervibe-text-secondary">
              <Check size={14} className="text-careervibe-green flex-shrink-0 mt-0.5" />
              <span>{benefit}</span>
            </li>
          ))}
        </ul>
        
        <button className="w-full bg-careervibe-orange hover:bg-careervibe-orange-dark text-white rounded-lg py-2.5 px-4 text-sm font-semibold transition-colors mb-2">
          Upgrade to Premium
        </button>
        <p className="text-xs text-center text-careervibe-text-tertiary">
          Starting at $9.99/month
        </p>
      </div>
    </div>
  );
}
