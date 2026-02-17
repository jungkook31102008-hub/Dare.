
import React, { useState } from 'react';
import Onboarding from './components/Onboarding';
import Dashboard from './components/Dashboard';
import { UserProfile } from './types';

const App: React.FC = () => {
  const [user, setUser] = useState<UserProfile | null>(null);

  const handleOnboardingComplete = (profile: UserProfile) => {
    setUser(profile);
  };

  return (
    <div className="min-h-screen bg-white">
      {!user ? (
        <Onboarding onComplete={handleOnboardingComplete} />
      ) : (
        <Dashboard user={user} />
      )}
    </div>
  );
};

export default App;
