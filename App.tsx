
import React, { useState, useEffect } from 'react';
import WelcomeScreen from './screens/WelcomeScreen';
import DashboardScreen from './screens/DashboardScreen';
import ChatScreen from './screens/ChatScreen';
import CallScreen from './screens/CallScreen';
import ProfileScreen from './screens/ProfileScreen';
import LoginScreen from './screens/LoginScreen';
import RegisterScreen from './screens/RegisterScreen';
import { AppScreen, UserLevel, User, TopicId } from './types';

const App: React.FC = () => {
  const [screen, setScreen] = useState<AppScreen>(AppScreen.WELCOME);
  const [user, setUser] = useState<User | null>(null);
  const [level, setLevel] = useState<UserLevel>(UserLevel.INTERMEDIATE);
  const [activeTopic, setActiveTopic] = useState<TopicId | undefined>(undefined);

  useEffect(() => {
    const savedUser = localStorage.getItem('masud_lab_user');
    if (savedUser) {
      const parsed = JSON.parse(savedUser);
      setUser(parsed);
      setLevel(parsed.level || UserLevel.INTERMEDIATE);
      setScreen(AppScreen.DASHBOARD);
    }
  }, []);

  const handleAuth = (userData: User) => {
    setUser(userData);
    setLevel(userData.level);
    localStorage.setItem('masud_lab_user', JSON.stringify(userData));
    setScreen(AppScreen.DASHBOARD);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('masud_lab_user');
    setScreen(AppScreen.WELCOME);
  };

  const navigate = (newScreen: AppScreen, topic?: TopicId) => {
    setActiveTopic(topic);
    setScreen(newScreen);
  };

  const renderScreen = () => {
    switch (screen) {
      case AppScreen.WELCOME:
        return <WelcomeScreen 
          onNavigateLogin={() => navigate(AppScreen.LOGIN)} 
          onNavigateRegister={() => navigate(AppScreen.REGISTER)} 
        />;
      case AppScreen.LOGIN:
        return <LoginScreen 
          onBack={() => navigate(AppScreen.WELCOME)} 
          onLoginSuccess={handleAuth} 
          onNavigateRegister={() => navigate(AppScreen.REGISTER)}
        />;
      case AppScreen.REGISTER:
        return <RegisterScreen 
          onBack={() => navigate(AppScreen.WELCOME)} 
          onRegisterSuccess={handleAuth} 
          onNavigateLogin={() => navigate(AppScreen.LOGIN)}
        />;
      case AppScreen.DASHBOARD:
        return <DashboardScreen 
          level={level}
          user={user}
          onNavigateChat={() => navigate(AppScreen.CHAT)} 
          onNavigateAudio={() => navigate(AppScreen.AUDIO_CALL)} 
          onNavigateVideo={() => navigate(AppScreen.VIDEO_CALL)}
          onNavigateProfile={() => navigate(AppScreen.PROFILE)}
          onNavigateTopic={(topicId) => {
            if (topicId === 'pronunciation') {
              navigate(AppScreen.AUDIO_CALL, topicId);
            } else {
              navigate(AppScreen.CHAT, topicId);
            }
          }}
        />;
      case AppScreen.CHAT:
        return <ChatScreen level={level} topic={activeTopic} onBack={() => navigate(AppScreen.DASHBOARD)} />;
      case AppScreen.AUDIO_CALL:
        return <CallScreen level={level} mode="audio" topic={activeTopic} onBack={() => navigate(AppScreen.DASHBOARD)} />;
      case AppScreen.VIDEO_CALL:
        return <CallScreen level={level} mode="video" onBack={() => navigate(AppScreen.DASHBOARD)} />;
      case AppScreen.PROFILE:
        return <ProfileScreen 
          level={level} 
          user={user}
          setLevel={(newLevel) => {
            setLevel(newLevel);
            if(user) {
              const updated = { ...user, level: newLevel };
              setUser(updated);
              localStorage.setItem('masud_lab_user', JSON.stringify(updated));
            }
          }} 
          onLogout={handleLogout}
          onBack={() => navigate(AppScreen.DASHBOARD)} 
        />;
      default:
        return <WelcomeScreen 
          onNavigateLogin={() => navigate(AppScreen.LOGIN)} 
          onNavigateRegister={() => navigate(AppScreen.REGISTER)} 
        />;
    }
  };

  return (
    <div className="h-screen w-full relative overflow-hidden flex flex-col items-center justify-center p-4 md:p-0">
      <div className="w-full max-w-md h-full md:h-[844px] md:max-h-[90vh] bg-transparent relative flex flex-col shadow-[0_0_100px_rgba(0,0,0,0.5)] md:border md:border-white/10 md:rounded-[3rem] overflow-hidden">
        {renderScreen()}
      </div>
    </div>
  );
};

export default App;
