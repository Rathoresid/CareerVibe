import React from 'react';
import { 
  Sparkles, 
  SlidersHorizontal, 
  ChevronDown, 
  Bookmark, 
  CheckCircle2, 
  ArrowRight,
  Zap
} from 'lucide-react';
import { RightSidebarJobs } from '../components/RightSidebarJobs';

export default function JobsPage() {
  const jobs = [
    {
      id: 1,
      title: 'Senior Product Manager',
      company: 'Stripe',
      location: 'Bangalore, India',
      type: 'On-site',
      level: 'Mid-Senior Level',
      salary: '₹25L - ₹45L PA',
      posted: '2 days ago',
      applicants: '120 applicants',
      description: 'Lead product strategy and build impactful solutions for millions of businesses worldwide.',
      score: 94,
      logoColor: 'bg-green-600',
      logoText: 'S',
      matchReasons: ['Strong in Product Strategy', 'Experience in SaaS', 'Leadership & Team Mgmt'],
      missingSkills: ['A/B Testing', 'Data Analytics'],
      isFullTime: true
    },
    {
      id: 2,
      title: 'Product Manager',
      company: 'Amazon',
      location: 'Hyderabad, India',
      type: 'Hybrid',
      level: 'Mid Level',
      salary: '₹20L - ₹35L PA',
      posted: '1 day ago',
      applicants: '86 applicants',
      description: 'Drive product roadmap and customer-centric solutions for a market-leading platform.',
      score: 91,
      logoColor: 'bg-[#232F3E]',
      logoText: 'a',
      matchReasons: ['Problem Solving Skills', 'Product Roadmapping', 'Customer Focused'],
      missingSkills: ['AWS', 'Data Modeling'],
      isFullTime: true
    },
    {
      id: 3,
      title: 'Associate Product Manager',
      company: 'Microsoft',
      location: 'Noida, India',
      type: 'Hybrid',
      level: 'Entry-Mid Level',
      salary: '₹15L - ₹25L PA',
      posted: '3 days ago',
      applicants: '64 applicants',
      description: 'Work with cross-functional teams to build products that empower millions of users.',
      score: 87,
      isImageLogo: true, // Will use custom render for Microsoft
      matchReasons: ['Analytical Thinking', 'Communication', 'Product Sense'],
      missingSkills: ['Excel (Advanced)', 'Stakeholder Mgmt'],
      isFullTime: true
    }
  ];

  return (
    <div className="flex h-full w-full">
      <div className="flex-1 overflow-y-auto p-6">
        <div className="max-w-3xl mx-auto">
          {/* Page Header */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
              AI Job Match <Sparkles className="w-6 h-6 text-orange-500 fill-orange-500/20" />
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Personalized job matches based on your skills, experience and career goals.
            </p>
          </div>

          {/* Tab Navigation */}
          <div className="flex items-center gap-6 border-b border-gray-200 mb-6">
            <div className="text-sm font-medium text-orange-600 border-b-2 border-orange-500 pb-3 cursor-pointer">
              Best Matches (28)
            </div>
            <div className="text-sm font-medium text-gray-500 hover:text-gray-700 pb-3 cursor-pointer transition-colors">
              High Match (45)
            </div>
            <div className="text-sm font-medium text-gray-500 hover:text-gray-700 pb-3 cursor-pointer transition-colors">
              Good Match (68)
            </div>
            <div className="text-sm font-medium text-gray-500 hover:text-gray-700 pb-3 cursor-pointer transition-colors">
              Explore All
            </div>
          </div>

          {/* Filter Bar */}
          <div className="flex items-center gap-3 mb-6 flex-wrap">
            <button className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors shadow-sm">
              <SlidersHorizontal className="w-4 h-4" />
              All Filters
            </button>
            <div className="flex items-center gap-2 flex-wrap">
              {['Experience', 'Location', 'Remote', 'Salary', 'Company Size'].map(filter => (
                <button key={filter} className="px-3 py-1.5 bg-white border border-gray-200 rounded-full text-xs font-medium text-gray-600 hover:bg-gray-50 transition-colors shadow-sm">
                  {filter}
                </button>
              ))}
            </div>
            <div className="ml-auto text-sm text-gray-600 flex items-center gap-1 cursor-pointer hover:text-gray-900 transition-colors">
              Sort by: <span className="font-medium text-gray-900">Best Match</span> <ChevronDown className="w-4 h-4" />
            </div>
          </div>

          {/* Job Cards */}
          <div className="space-y-4">
            {jobs.map((job) => (
              <div key={job.id} className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-4">
                    {/* Company Logo */}
                    {job.isImageLogo ? (
                      <div className="w-12 h-12 rounded-lg bg-white border border-gray-200 flex flex-wrap p-2 shadow-sm shrink-0 items-center justify-center">
                        <div className="w-full h-full grid grid-cols-2 grid-rows-2 gap-0.5">
                          <div className="bg-[#F25022]"></div>
                          <div className="bg-[#7FBA00]"></div>
                          <div className="bg-[#00A4EF]"></div>
                          <div className="bg-[#FFB900]"></div>
                        </div>
                      </div>
                    ) : (
                      <div className={`w-12 h-12 rounded-lg ${job.logoColor} flex items-center justify-center text-white font-bold text-xl shadow-sm shrink-0`}>
                        {job.logoText}
                      </div>
                    )}
                    
                    <div>
                      <h2 className="text-base font-semibold text-gray-900">{job.title}</h2>
                      <div className="flex items-center gap-2 mt-1 text-xs text-gray-500">
                        <span className="font-medium text-gray-900 flex items-center gap-1">
                          {job.company} 
                          <span className="w-3 h-3 bg-blue-500 text-white rounded-full flex items-center justify-center text-[8px] font-bold">✓</span>
                        </span>
                        <span>•</span>
                        <span>{job.location}</span>
                        <span>•</span>
                        <span>{job.type}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex flex-col items-end mr-3">
                      <div className="flex items-center gap-2">
                        <span className="text-xl font-bold text-green-600">{job.score}%</span>
                        <div className="relative w-8 h-8">
                           <svg className="w-full h-full transform -rotate-90">
                            <circle cx="16" cy="16" r="14" stroke="#E5E7EB" strokeWidth="3" fill="transparent" />
                            <circle cx="16" cy="16" r="14" stroke="#22C55E" strokeWidth="3" fill="transparent" strokeDasharray={88} strokeDashoffset={88 - (88 * job.score) / 100} />
                          </svg>
                        </div>
                      </div>
                      <span className="text-xs text-gray-400 mt-1">Match Score</span>
                    </div>
                    <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-400 group">
                      <Bookmark className="w-5 h-5 group-hover:text-gray-600" />
                    </button>
                  </div>
                </div>

                {/* Details Pills */}
                <div className="mt-4 flex items-center gap-3 text-xs text-gray-600 font-medium">
                  {job.isFullTime && <span className="bg-gray-100 px-2.5 py-1 rounded-md">Full-time</span>}
                  <span className="bg-gray-100 px-2.5 py-1 rounded-md">{job.level}</span>
                  <span className="bg-gray-100 px-2.5 py-1 rounded-md">{job.salary}</span>
                </div>

                {/* Description */}
                <p className="mt-3 text-sm text-gray-600 leading-relaxed">
                  {job.description}
                </p>

                {/* Footer */}
                <div className="mt-4 flex items-center justify-between text-xs text-gray-400">
                  <div className="flex items-center gap-1.5">
                    <span>Posted {job.posted}</span>
                    <span>•</span>
                    <span>{job.applicants}</span>
                  </div>
                  <button className="text-sm font-medium text-orange-500 flex items-center gap-1 hover:text-orange-600 transition-colors">
                    View Details <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Match Analysis */}
                <div className="mt-5 pt-4 border-t border-gray-100 grid grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-xs font-semibold text-gray-900 mb-2">Why it's a match</h4>
                    <ul className="space-y-1.5">
                      {job.matchReasons.map((reason, i) => (
                        <li key={i} className="flex items-center gap-2 text-xs text-gray-600">
                          <CheckCircle2 className="w-3.5 h-3.5 text-green-500 shrink-0" />
                          <span>{reason}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-gray-900 mb-2">Missing Skills</h4>
                    <ul className="space-y-1.5 flex flex-wrap gap-x-4 gap-y-1.5">
                      {job.missingSkills.map((skill, i) => (
                        <li key={i} className="text-xs font-medium text-orange-600">
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom CTA Banner */}
          <div className="mt-8 bg-orange-50 border border-orange-100 rounded-xl p-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="bg-orange-100 p-2 rounded-lg">
                <Zap className="w-6 h-6 text-orange-500 fill-orange-500" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-gray-900">Want even better matches?</h4>
                <p className="text-xs text-gray-500 mt-1">Optimize your resume to increase your match score and unlock more opportunities.</p>
              </div>
            </div>
            <div className="flex items-center gap-4 w-full md:w-auto shrink-0">
              <span className="text-xs text-orange-600 font-medium">120 Credits</span>
              <button className="bg-orange-500 hover:bg-orange-600 text-white text-sm font-medium px-5 py-2.5 rounded-lg flex items-center justify-center gap-2 transition-colors w-full md:w-auto">
                Optimize Resume with AI <Sparkles className="w-4 h-4 fill-current" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Right Sidebar */}
      <div className="p-6 pl-0">
        <RightSidebarJobs />
      </div>
    </div>
  );
}
