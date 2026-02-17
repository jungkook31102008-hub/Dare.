
import React, { useState } from 'react';
import { ACADEMIC_FIELDS } from '../constants';
import { UserProfile, LevelOfStudy } from '../types';

interface OnboardingProps {
  onComplete: (user: UserProfile) => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [formData, setFormData] = useState<UserProfile>({
    firstName: '',
    lastName: '',
    university: '',
    level: '' as LevelOfStudy,
    field: '',
    researchInterests: [],
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.firstName && formData.lastName && formData.university && formData.level && formData.field) {
      onComplete(formData);
    }
  };

  const inputClasses = "w-full px-5 py-4 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-black transition-all bg-white text-gray-800 font-medium placeholder:text-gray-300 appearance-none";
  const labelClasses = "block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 ml-1";

  const renderLogo = () => (
    <div className="w-16 h-16 bg-black rounded-3xl mb-8 mx-auto sm:ml-0 flex items-center justify-center shadow-2xl shadow-black/20">
      <span className="text-white font-bold text-3xl">D</span>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#fafafa] flex items-center justify-center p-4 sm:p-8">
      <div className="max-w-2xl w-full fade-in py-12 bg-white rounded-[40px] p-8 sm:p-16 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.05)] border border-gray-50">
        <div className="text-center sm:text-left mb-12">
          {renderLogo()}
          <h1 className="text-5xl font-bold mb-4 tracking-tighter text-black">Join Dare.</h1>
          <p className="text-gray-400 font-light text-xl">The global workspace for academic growth.</p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className={labelClasses}>First Name</label>
              <input
                required
                placeholder="Odina"
                className={inputClasses}
                value={formData.firstName}
                onChange={e => setFormData({...formData, firstName: e.target.value})}
              />
            </div>
            <div>
              <label className={labelClasses}>Last Name</label>
              <input
                required
                placeholder="Akhmedova"
                className={inputClasses}
                value={formData.lastName}
                onChange={e => setFormData({...formData, lastName: e.target.value})}
              />
            </div>
          </div>

          <div>
            <label className={labelClasses}>University</label>
            <input
              required
              placeholder="Embry Riddle Aeronautical University"
              className={inputClasses}
              value={formData.university}
              onChange={e => setFormData({...formData, university: e.target.value})}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className={labelClasses}>Level of Study</label>
              <div className="relative">
                <select
                  required
                  className={inputClasses}
                  value={formData.level}
                  onChange={e => setFormData({...formData, level: e.target.value as LevelOfStudy})}
                >
                  <option value="" disabled>Select Level</option>
                  <option value="Bachelor's">Bachelor's</option>
                  <option value="Master's">Master's</option>
                  <option value="PhD">PhD</option>
                </select>
                <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>

            <div>
              <label className={labelClasses}>Academic Direction</label>
              <div className="relative">
                <select
                  required
                  className={inputClasses}
                  value={formData.field}
                  onChange={e => setFormData({...formData, field: e.target.value})}
                >
                  <option value="" disabled>Select Field</option>
                  {ACADEMIC_FIELDS.map(f => (
                    <option key={f.id} value={f.name}>{f.name}</option>
                  ))}
                </select>
                <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-5 bg-black text-white rounded-[32px] font-bold text-sm tracking-widest uppercase hover:scale-[1.01] transition-all shadow-2xl shadow-black/10 active:scale-[0.99] disabled:opacity-30 disabled:cursor-not-allowed"
            disabled={!formData.firstName || !formData.lastName || !formData.university || !formData.level || !formData.field}
          >
            Launch Profile
          </button>
        </form>
      </div>
    </div>
  );
};

export default Onboarding;
