import React, { useState } from 'react';
import { UserTypeSelection } from './components/UserTypeSelection';
import { CitizenLogin } from './components/CitizenLogin';
import { VolunteerLogin } from './components/VolunteerLogin';
import { GovernmentLogin } from './components/GovernmentLogin';
import { CitizenDashboard } from './components/CitizenDashboard';
import { VolunteerDashboard } from './components/VolunteerDashboard';
import { GovernmentDashboard } from './components/GovernmentDashboard';

type Screen = 
  | 'userTypeSelection'
  | 'citizenLogin'
  | 'volunteerLogin' 
  | 'governmentLogin'
  | 'citizenDashboard'
  | 'volunteerDashboard'
  | 'governmentDashboard';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('userTypeSelection');

  const handleUserTypeSelection = (type: 'citizen' | 'volunteer' | 'government') => {
    if (type === 'citizen') {
      setCurrentScreen('citizenLogin');
    } else if (type === 'volunteer') {
      setCurrentScreen('volunteerLogin');
    } else if (type === 'government') {
      setCurrentScreen('governmentLogin');
    }
  };

  const handleLogin = (userType: 'citizen' | 'volunteer' | 'government') => {
    if (userType === 'citizen') {
      setCurrentScreen('citizenDashboard');
    } else if (userType === 'volunteer') {
      setCurrentScreen('volunteerDashboard');
    } else if (userType === 'government') {
      setCurrentScreen('governmentDashboard');
    }
  };

  const handleBack = () => {
    setCurrentScreen('userTypeSelection');
  };

  const handleLogout = () => {
    setCurrentScreen('userTypeSelection');
  };

  return (
    <div className="min-h-screen bg-background">
      {currentScreen === 'userTypeSelection' && (
        <UserTypeSelection onSelectUserType={handleUserTypeSelection} />
      )}
      
      {currentScreen === 'citizenLogin' && (
        <CitizenLogin 
          onLogin={() => handleLogin('citizen')} 
          onBack={handleBack} 
        />
      )}
      
      {currentScreen === 'volunteerLogin' && (
        <VolunteerLogin 
          onLogin={() => handleLogin('volunteer')} 
          onBack={handleBack} 
        />
      )}
      
      {currentScreen === 'governmentLogin' && (
        <GovernmentLogin 
          onLogin={() => handleLogin('government')} 
          onBack={handleBack} 
        />
      )}
      
      {currentScreen === 'citizenDashboard' && (
        <CitizenDashboard onLogout={handleLogout} />
      )}
      
      {currentScreen === 'volunteerDashboard' && (
        <VolunteerDashboard onLogout={handleLogout} />
      )}
      
      {currentScreen === 'governmentDashboard' && (
        <GovernmentDashboard onLogout={handleLogout} />
      )}
    </div>
  );
}