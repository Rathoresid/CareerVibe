export default function ProfileView() {
  return (
    <div className="max-w-4xl mx-auto w-full pb-10">
      <div className="mb-8">
        <div className="text-sm text-careervibe-text-tertiary mb-2">
          <span className="text-careervibe-orange hover:underline cursor-pointer">CareerVibe</span> / Profile
        </div>
        
        <div className="flex items-center gap-6 mt-6">
          <div className="w-16 h-16 rounded-full bg-careervibe-orange flex items-center justify-center text-2xl font-bold text-white">
            AJ
          </div>
          <div>
            <h1 className="text-2xl font-bold text-careervibe-text-primary">Alex Johnson</h1>
            <p className="text-sm text-careervibe-text-tertiary">alex.johnson@example.com</p>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="bg-white border border-careervibe-border rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-careervibe-text-tertiary uppercase tracking-[0.05em]">
              Personal Information
            </h2>
            <button className="px-4 py-1.5 text-sm font-medium text-careervibe-orange border border-careervibe-orange rounded-lg hover:bg-careervibe-orange-light transition-colors">
              Edit
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-xs text-careervibe-text-tertiary mb-1">Full Name</p>
              <p className="text-sm text-careervibe-text-secondary">Alex Johnson</p>
            </div>
            <div>
              <p className="text-xs text-careervibe-text-tertiary mb-1">Location</p>
              <p className="text-sm text-careervibe-text-secondary">San Francisco, CA</p>
            </div>
            <div>
              <p className="text-xs text-careervibe-text-tertiary mb-1">Current Role</p>
              <p className="text-sm text-careervibe-text-secondary">Frontend Developer</p>
            </div>
            <div>
              <p className="text-xs text-careervibe-text-tertiary mb-1">Years of Experience</p>
              <p className="text-sm text-careervibe-text-secondary">4 Years</p>
            </div>
          </div>
        </div>

        <div className="bg-white border border-careervibe-border rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-careervibe-text-tertiary uppercase tracking-[0.05em]">
              Career Settings
            </h2>
            <button className="px-4 py-1.5 text-sm font-medium text-careervibe-orange border border-careervibe-orange rounded-lg hover:bg-careervibe-orange-light transition-colors">
              Edit
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-xs text-careervibe-text-tertiary mb-1">Target Roles</p>
              <div className="flex flex-wrap gap-2 mt-1">
                <span className="px-2 py-1 bg-gray-100 rounded text-xs text-careervibe-text-secondary">Frontend Engineer</span>
                <span className="px-2 py-1 bg-gray-100 rounded text-xs text-careervibe-text-secondary">UI Developer</span>
              </div>
            </div>
            <div>
              <p className="text-xs text-careervibe-text-tertiary mb-1">Work Preferences</p>
              <p className="text-sm text-careervibe-text-secondary">Remote, Hybrid</p>
            </div>
          </div>
        </div>

        <div className="bg-white border border-red-500 rounded-xl p-6">
          <h2 className="text-sm font-semibold text-red-500 uppercase tracking-[0.05em] mb-2">
            Danger Zone
          </h2>
          <p className="text-sm text-careervibe-text-secondary mb-4">
            Once you delete your account, there is no going back. Please be certain.
          </p>
          <button className="px-4 py-2 text-sm font-medium text-white bg-red-500 rounded-lg hover:bg-red-600 transition-colors">
            Delete Account
          </button>
        </div>
      </div>
    </div>
  );
}
