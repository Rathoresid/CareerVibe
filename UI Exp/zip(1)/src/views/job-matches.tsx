import { useState } from 'react';
import { Sparkles, MapPin, DollarSign, Clock, Briefcase, CheckCircle2, Heart, ChevronDown } from 'lucide-react';
import { cn } from '../lib/utils';

export default function JobMatchesView() {
  const [activeTab, setActiveTab] = useState('All Matches');
  const [activeFilter, setActiveFilter] = useState('Remote');
  const [savedJobs, setSavedJobs] = useState<Set<number>>(new Set([2]));

  const toggleSave = (id: number) => {
    const newSaved = new Set(savedJobs);
    if (newSaved.has(id)) {
      newSaved.delete(id);
    } else {
      newSaved.add(id);
    }
    setSavedJobs(newSaved);
  };

  const tabs = ['All Matches', 'High Match', 'Good Match', 'New'];
  const filters = ['Remote', 'Full-time', 'Senior Level', 'Engineering'];

  const jobs = [
    {
      id: 1,
      title: 'Senior Frontend Engineer',
      company: 'Google',
      location: 'Mountain View, CA',
      score: 95,
      scoreText: 'High Match',
      salary: '$160k-210k',
      type: 'Full-time',
      experience: '5+ years',
      workModel: 'Hybrid',
      description: 'We are looking for a Senior Frontend Engineer to build the next generation of Google Cloud Console. You will work extensively with React, TypeScript, and micro-frontends.',
      reasons: ['Strong React experience matches requirements', 'Previously worked with Next.js & TypeScript', 'Senior level matches target'],
      missingSkills: ['System Design (Scale)', 'GraphQL API'],
      logo: 'G'
    },
    {
      id: 2,
      title: 'Staff Software Engineer, UI',
      company: 'Stripe',
      location: 'San Francisco, CA',
      score: 88,
      scoreText: 'High Match',
      salary: '$180k-240k',
      type: 'Full-time',
      experience: '8+ years',
      workModel: 'Remote',
      description: 'Join the Core Interfaces team to build the foundational components used by millions of businesses. Focus on accessibility, performance, and API design.',
      reasons: ['Component library experience', 'Payment gateway knowledge', 'Focuses on performance'],
      missingSkills: ['WebGL / Canvas'],
      logo: 'S'
    },
    {
      id: 3,
      title: 'Frontend Developer (React)',
      company: 'Spotify',
      location: 'New York, NY',
      score: 72,
      scoreText: 'Good Match',
      salary: '$130k-160k',
      type: 'Full-time',
      experience: '3+ years',
      workModel: 'Hybrid',
      description: 'Help build features for the Spotify Web Player. Collaborate with designers and backend engineers to deliver seamless audio experiences.',
      reasons: ['React & Redux skills match', 'Consumer product experience'],
      missingSkills: ['Web Audio API', 'Cypress Testing'],
      logo: 'Sp'
    }
  ];

  return (
    <div className="max-w-4xl mx-auto w-full pb-10">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-careervibe-text-primary flex items-center gap-2">
          Job Recommendations
          <Sparkles size={20} className="text-careervibe-orange" />
        </h1>
        <p className="text-sm text-careervibe-text-tertiary mt-1">Based on your skills and experience</p>
      </div>

      {/* Tabs */}
      <div className="flex border-b-2 border-careervibe-border mb-4">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={cn(
              "px-4 py-2 text-sm transition-all duration-150 rounded-t-lg border-b-2 -mb-[2px]",
              activeTab === tab 
                ? "text-careervibe-text-primary border-careervibe-orange font-semibold" 
                : "text-careervibe-text-tertiary font-medium border-transparent hover:text-careervibe-text-primary"
            )}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-6 items-center">
        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={cn(
              "px-4 py-2 text-[13px] font-medium rounded-lg border transition-all duration-150",
              activeFilter === filter
                ? "bg-careervibe-orange text-white border-careervibe-orange shadow-[0_4px_6px_rgba(255,107,53,0.1)]"
                : "bg-careervibe-surface text-careervibe-text-secondary border-careervibe-border hover:bg-gray-100 hover:border-gray-300"
            )}
          >
            {filter}
          </button>
        ))}
        
        <div className="ml-auto flex items-center">
          <button className="flex items-center gap-2 px-4 py-2 text-[13px] font-medium rounded-lg border border-careervibe-border bg-careervibe-surface text-careervibe-text-secondary hover:bg-gray-100">
            Most Relevant
            <ChevronDown size={14} />
          </button>
        </div>
      </div>

      {/* Job Cards */}
      <div className="space-y-4">
        {jobs.map((job) => (
          <div key={job.id} className="bg-white border border-careervibe-border rounded-xl p-5 transition-all duration-200 hover:shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1)] hover:border-gray-300">
            <div className="flex justify-between items-start">
              
              {/* Left Side */}
              <div className="flex gap-3">
                <div className="w-12 h-12 rounded-lg bg-gray-100 border border-careervibe-border flex items-center justify-center text-xl font-bold text-gray-400">
                  {job.logo}
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-careervibe-text-primary mb-0.5">{job.title}</h2>
                  <div className="flex items-center text-sm font-medium text-careervibe-text-tertiary gap-1.5">
                    <span>{job.company}</span>
                    <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                    <span>{job.location}</span>
                  </div>
                </div>
              </div>

              {/* Right Side - Score */}
              <div className="flex items-center gap-2">
                <div className="flex flex-col items-end">
                  <span className={cn(
                    "text-2xl font-bold leading-none",
                    job.score >= 85 ? "text-careervibe-green" : "text-careervibe-blue"
                  )}>
                    {job.score}%
                  </span>
                  <span className="text-xs font-medium text-careervibe-text-tertiary">
                    {job.scoreText}
                  </span>
                </div>
              </div>
            </div>

            {/* Job Details Meta */}
            <div className="flex flex-wrap gap-4 mt-3">
              <div className="flex items-center gap-1.5 text-xs text-careervibe-text-tertiary">
                <DollarSign size={14} className="text-gray-400" />
                <span>{job.salary}</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-careervibe-text-tertiary">
                <Briefcase size={14} className="text-gray-400" />
                <span>{job.type}</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-careervibe-text-tertiary">
                <Clock size={14} className="text-gray-400" />
                <span>{job.experience}</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-careervibe-text-tertiary">
                <MapPin size={14} className="text-gray-400" />
                <span>{job.workModel}</span>
              </div>
            </div>

            {/* Description */}
            <p className="text-sm text-gray-700 mt-3 line-clamp-2 leading-relaxed">
              {job.description}
            </p>

            <div className="grid md:grid-cols-2 gap-4 mt-4">
              {/* Match Reasons */}
              <div>
                <h4 className="text-sm font-semibold text-careervibe-text-primary mb-2">Why you match</h4>
                <div className="space-y-1.5">
                  {job.reasons.map((reason, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <CheckCircle2 size={14} className="text-careervibe-green flex-shrink-0 mt-0.5" />
                      <span className="text-xs text-gray-700">{reason}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Missing Skills */}
              <div>
                <h4 className="text-sm font-semibold text-careervibe-text-primary mb-2">Skills to develop</h4>
                <div className="flex flex-wrap gap-2">
                  {job.missingSkills.map((skill, i) => (
                    <span key={i} className="px-2.5 py-1 bg-amber-50 text-amber-800 rounded-md text-xs font-medium border border-amber-100">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2 mt-5">
              <button 
                onClick={() => toggleSave(job.id)}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-colors border",
                  savedJobs.has(job.id) 
                    ? "bg-careervibe-orange-light text-careervibe-orange border-careervibe-orange" 
                    : "bg-transparent text-careervibe-text-tertiary border-careervibe-border hover:bg-gray-50 hover:text-careervibe-orange hover:border-careervibe-orange"
                )}
              >
                <Heart size={16} className={cn(savedJobs.has(job.id) && "fill-careervibe-orange")} />
                Save
              </button>
              <button className="px-4 py-2 bg-careervibe-orange hover:bg-careervibe-orange-dark text-white rounded-lg font-semibold text-sm transition-colors ml-auto">
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Resume Optimization CTA */}
      <div className="mt-8 bg-careervibe-orange-light rounded-xl p-5 md:p-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <h3 className="text-sm font-medium text-careervibe-text-secondary text-center md:text-left">
          Optimize your resume for better matches
        </h3>
        <button className="px-5 py-2.5 bg-careervibe-orange hover:bg-careervibe-orange-dark text-white rounded-lg font-semibold text-sm transition-colors whitespace-nowrap shadow-[0_4px_6px_rgba(255,107,53,0.1)]">
          Improve Resume
        </button>
      </div>
    </div>
  );
}
