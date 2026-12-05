import { UploadCloud, Linkedin, Target, Activity, TrendingUp, Compass } from 'lucide-react';
import { ViewState } from '../types';

export default function DashboardHomeView({ onViewChange }: { onViewChange: (view: ViewState) => void }) {
  return (
    <div className="max-w-4xl mx-auto w-full pb-10">
      <div className="mb-8">
        <h1 className="text-[32px] font-bold text-careervibe-text-primary mb-2 flex items-center gap-3">
          Welcome to CareerVibe, Alex! <span className="text-3xl">👋</span>
        </h1>
        <p className="text-base text-careervibe-text-tertiary max-w-2xl text-[16px]">
          Let's kickstart your career journey with AI-powered insights and the best opportunities.
        </p>
      </div>

      <div className="bg-white border border-careervibe-border rounded-[16px] p-8 shadow-[0_1px_3px_rgba(0,0,0,0.1)] text-center mb-10">
        <h2 className="text-[20px] font-bold text-careervibe-text-primary mb-2">
          Let's find your perfect match
        </h2>
        <p className="text-sm text-careervibe-text-tertiary">
          Upload your resume and our AI will find jobs that match your skills, experience and career goals.
        </p>

        <div className="mt-8 border-2 border-dashed border-gray-300 rounded-xl p-10 bg-white hover:bg-gray-50 transition-colors cursor-pointer group flex flex-col items-center justify-center">
          <UploadCloud size={32} className="text-careervibe-orange mb-4 group-hover:scale-110 transition-transform" />
          <p className="text-sm font-medium text-careervibe-text-secondary mb-1">
            Drag & drop your resume here
          </p>
          <p className="text-xs text-gray-400 mb-4">
            or click to browse - PDF, DOCX, or TXT - Max 10MB
          </p>
          
          <div className="flex gap-2 justify-center">
            <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-md text-xs font-medium">PDF</span>
            <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-md text-xs font-medium">DOCX</span>
            <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-md text-xs font-medium">TXT</span>
          </div>
        </div>

        <div className="mt-6 flex justify-center">
          <button className="flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors px-4 py-2 hover:bg-blue-50 rounded-lg">
            <Linkedin size={18} className="fill-blue-600" />
            Import from LinkedIn
          </button>
        </div>
      </div>

      <div>
        <h3 className="text-[20px] font-bold text-careervibe-text-primary mb-6">
          What you'll get after upload
        </h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white border border-careervibe-border rounded-xl p-5 text-center">
            <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-4">
              <Target size={24} className="text-careervibe-green" />
            </div>
            <h4 className="text-sm font-semibold text-careervibe-text-primary mb-1.5">AI Job Matches</h4>
            <p className="text-xs text-careervibe-text-tertiary">Curated roles tailored to your unique profile.</p>
          </div>
          
          <div className="bg-white border border-careervibe-border rounded-xl p-5 text-center">
            <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center mx-auto mb-4">
              <Activity size={24} className="text-careervibe-blue" />
            </div>
            <h4 className="text-sm font-semibold text-careervibe-text-primary mb-1.5">Match Score</h4>
            <p className="text-xs text-careervibe-text-tertiary">See exactly why you're a fit for every job.</p>
          </div>
          
          <button 
            className="bg-white border border-careervibe-border rounded-xl p-5 text-center hover:border-careervibe-orange transition-colors"
            onClick={() => onViewChange('career-path')}
          >
            <div className="w-12 h-12 rounded-full bg-orange-50 flex items-center justify-center mx-auto mb-4">
              <TrendingUp size={24} className="text-careervibe-orange" />
            </div>
            <h4 className="text-sm font-semibold text-careervibe-text-primary mb-1.5">Skill Gap Insights</h4>
            <p className="text-xs text-careervibe-text-tertiary">Know what to learn to land your dream role.</p>
          </button>
          
          <div className="bg-white border border-careervibe-border rounded-xl p-5 text-center">
            <div className="w-12 h-12 rounded-full bg-purple-50 flex items-center justify-center mx-auto mb-4">
              <Compass size={24} className="text-careervibe-purple" />
            </div>
            <h4 className="text-sm font-semibold text-careervibe-text-primary mb-1.5">Career Guidance</h4>
            <p className="text-xs text-careervibe-text-tertiary">Actionable steps to accelerate your growth.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
