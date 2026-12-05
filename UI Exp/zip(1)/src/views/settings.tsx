import { useState } from 'react';
import { cn } from '../lib/utils';

export default function SettingsView() {
  const [emailNotifs, setEmailNotifs] = useState(true);
  const [jobAlerts, setJobAlerts] = useState(true);
  const [profilePublic, setProfilePublic] = useState(false);

  const Toggle = ({ active, onChange }: { active: boolean, onChange: () => void }) => (
    <button 
      onClick={onChange}
      className={cn(
        "relative w-[44px] h-[24px] rounded-full transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-careervibe-orange",
        active ? "bg-careervibe-orange" : "bg-gray-300"
      )}
    >
      <div 
        className={cn(
          "absolute top-0.5 left-0.5 w-[20px] h-[20px] bg-white rounded-full shadow-[0_1px_2px_rgba(0,0,0,0.2)] transition-transform duration-200",
          active ? "translate-x-[20px]" : "translate-x-0"
        )}
      />
    </button>
  );

  return (
    <div className="max-w-4xl mx-auto w-full pb-10">
      <div className="mb-8">
        <div className="text-sm text-careervibe-text-tertiary mb-2">
          <span className="text-careervibe-orange hover:underline cursor-pointer">CareerVibe</span> / Settings
        </div>
        <h1 className="text-2xl font-bold text-careervibe-text-primary mt-6">Settings</h1>
      </div>

      <div className="space-y-6">
        <div className="bg-white border border-careervibe-border rounded-xl">
          <div className="p-6 border-b border-careervibe-border border-opacity-50">
            <h2 className="text-sm font-semibold text-careervibe-text-tertiary uppercase tracking-[0.05em] mb-4">
              Notifications
            </h2>
            
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-careervibe-text-primary">Email Notifications</p>
                  <p className="text-xs text-careervibe-text-tertiary mt-1">Receive weekly updates about your profile.</p>
                </div>
                <Toggle active={emailNotifs} onChange={() => setEmailNotifs(!emailNotifs)} />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-careervibe-text-primary">Job Alerts</p>
                  <p className="text-xs text-careervibe-text-tertiary mt-1">Get notified when new high-match jobs are found.</p>
                </div>
                <Toggle active={jobAlerts} onChange={() => setJobAlerts(!jobAlerts)} />
              </div>
            </div>
          </div>

          <div className="p-6 border-b border-careervibe-border border-opacity-50">
            <h2 className="text-sm font-semibold text-careervibe-text-tertiary uppercase tracking-[0.05em] mb-4">
              Privacy
            </h2>
            
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-careervibe-text-primary">Public Profile</p>
                <p className="text-xs text-careervibe-text-tertiary mt-1">Allow recruiters to find your profile.</p>
              </div>
              <Toggle active={profilePublic} onChange={() => setProfilePublic(!profilePublic)} />
            </div>
          </div>
          
          <div className="p-6">
            <h2 className="text-sm font-semibold text-careervibe-text-tertiary uppercase tracking-[0.05em] mb-4">
              Account Management
            </h2>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-careervibe-text-primary">Password Reset</p>
                  <p className="text-xs text-careervibe-text-tertiary mt-1">Send a reset link to your email.</p>
                </div>
                <button className="px-4 py-2 text-sm font-medium text-careervibe-text-secondary bg-careervibe-surface border border-careervibe-border rounded-lg hover:bg-gray-100 transition-colors">
                  Send Reset Email
                </button>
              </div>

              <div className="flex items-center justify-between pt-2">
                <div>
                  <p className="text-sm font-medium text-red-500">Clear Search History</p>
                  <p className="text-xs text-careervibe-text-tertiary mt-1">Remove all your search and job match history.</p>
                </div>
                <button className="px-4 py-2 text-sm font-medium text-red-500 bg-careervibe-surface border border-red-500 rounded-lg hover:bg-red-50 transition-colors">
                  Clear Data
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
