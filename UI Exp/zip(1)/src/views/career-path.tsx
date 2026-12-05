import { useState } from 'react';
import { Target, CheckCircle2, ArrowRight } from 'lucide-react';
import { cn } from '../lib/utils';

export default function CareerPathView() {
  const [targetRole, setTargetRole] = useState('');
  const [analyzed, setAnalyzed] = useState(true); // For demo purposes, we can show it immediately or mock analyzing
  
  const suggestedRoles = ['Solutions Architect', 'Product Manager', 'Technical Lead', 'Data Scientist'];

  return (
    <div className="max-w-4xl mx-auto w-full pb-10">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-careervibe-text-primary mb-2">
          Career Path Simulator & Gap Analysis
        </h1>
        <p className="text-sm text-careervibe-text-tertiary">
          Explore transition pathways to target roles. Enter a dream job title to get an automated skill gap analysis, a personalized learning roadmap, and immediate next steps.
        </p>
      </div>

      <div className="mb-10">
        <div className="flex gap-3 mb-4">
          <input 
            type="text"
            value={targetRole}
            onChange={(e) => setTargetRole(e.target.value)}
            placeholder="e.g. Solutions Architect, Product Manager, Technical Lead, Data Scientist..."
            className="flex-1 h-12 px-4 bg-white border border-careervibe-border rounded-lg text-sm text-careervibe-text-primary focus:outline-none focus:border-careervibe-orange focus:ring-2 focus:ring-careervibe-orange/20 transition-all"
          />
          <button 
            className={cn(
              "px-6 h-12 rounded-lg font-semibold text-sm transition-colors",
              targetRole.length > 2 
                ? "bg-careervibe-orange text-white hover:bg-careervibe-orange-dark shadow-[0_4px_6px_rgba(255,107,53,0.1)]" 
                : "bg-gray-400 text-white cursor-not-allowed"
            )}
            onClick={() => setAnalyzed(true)}
          >
            Analyze
          </button>
        </div>
        
        <div className="flex flex-wrap gap-2">
          {suggestedRoles.map((role) => (
            <button
              key={role}
              onClick={() => { setTargetRole(role); setAnalyzed(true); }}
              className="px-3.5 py-1.5 bg-careervibe-orange-light border border-careervibe-orange text-careervibe-orange rounded-full text-[13px] font-medium hover:bg-careervibe-orange hover:text-white transition-colors"
            >
              {role}
            </button>
          ))}
        </div>
      </div>

      {analyzed && (
        <div className="space-y-6">
          {/* Target Role Card */}
          <div className="bg-white border border-careervibe-border rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="text-[10px] font-semibold text-careervibe-text-tertiary tracking-[0.05em] uppercase mb-1">
              TARGET CAREER PATH
            </div>
            <h2 className="text-xl font-bold text-careervibe-text-primary mb-6">
              {targetRole || 'Solutions Architect'}
            </h2>
            
            <div className="flex flex-wrap gap-x-8 gap-y-4">
              <div>
                <div className="text-2xl font-bold text-careervibe-green">45%</div>
                <div className="text-xs text-careervibe-text-tertiary mt-1">Match Score</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-careervibe-text-primary">2-3 months</div>
                <div className="text-xs text-careervibe-text-tertiary mt-1">Transition Time</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-careervibe-text-primary">High</div>
                <div className="text-xs text-careervibe-text-tertiary mt-1">Demand Level</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-careervibe-text-primary">$70k-$130k</div>
                <div className="text-xs text-careervibe-text-tertiary mt-1">Salary Range</div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Transferable Strengths */}
            <div className="bg-white border border-careervibe-border rounded-xl p-6">
              <h3 className="text-base font-bold text-careervibe-text-primary mb-1">
                Your Transferable Strengths
              </h3>
              <p className="text-sm text-careervibe-text-tertiary mb-4">
                Great! You already have these key skills matching the target role profile:
              </p>
              
              <ul className="space-y-3">
                {['JavaScript / TypeScript', 'React Frontend Development', 'RESTful API Integration', 'Git Version Control'].map((skill, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-careervibe-green" />
                    <span className="text-[13px] text-careervibe-text-secondary">{skill}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Immediate Action Plan */}
            <div className="bg-white border border-careervibe-border rounded-xl p-6">
              <h3 className="text-base font-bold text-careervibe-text-primary mb-4">
                Immediate Action Plan
              </h3>
              
              <div className="space-y-3">
                {[
                  'Learn Cloud Architecture fundamentals (AWS/Google Cloud).',
                  'Study large-scale system design patterns.',
                  'Build a sample project integrating microservices.'
                ].map((action, i) => (
                  <div key={i} className="flex items-start gap-3 bg-careervibe-surface rounded-lg p-4">
                    <div className="w-6 h-6 rounded-full bg-careervibe-orange text-white flex items-center justify-center text-xs font-semibold flex-shrink-0">
                      {i + 1}
                    </div>
                    <span className="text-[13px] text-careervibe-text-secondary pt-0.5">{action}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
