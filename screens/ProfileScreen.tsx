
import React from 'react';
import { ChevronLeft, ChevronRight, Settings, Award, Clock, BookOpen, LogOut, Shield, Bell, Languages, GraduationCap, Check } from 'lucide-react';
import { UserLevel, User } from '../types';

interface ProfileScreenProps {
  level: UserLevel;
  user: User | null;
  setLevel: (level: UserLevel) => void;
  onLogout: () => void;
  onBack: () => void;
}

const ProfileScreen: React.FC<ProfileScreenProps> = ({ level, user, setLevel, onLogout, onBack }) => {
  const stats = [
    { label: 'Words Learned', value: '1,248', icon: <BookOpen className="w-5 h-5 text-blue-400" /> },
    { label: 'Daily Streak', value: '14 Days', icon: <Award className="w-5 h-5 text-yellow-400" /> },
    { label: 'Learning Time', value: '38.5h', icon: <Clock className="w-5 h-5 text-green-400" /> },
  ];

  const levels = [
    { id: UserLevel.BASIC, label: 'Basic', desc: 'Simple daily Chinese & Bangla' },
    { id: UserLevel.INTERMEDIATE, label: 'Intermediate', desc: 'Conversational fluency' },
    { id: UserLevel.ADVANCED, label: 'Advanced', desc: 'Native speed & business' },
  ];

  return (
    <div className="flex-1 flex flex-col p-6 space-y-8 overflow-y-auto bg-[#0f0c29]">
      {/* Header */}
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="p-2 hover:bg-white/5 rounded-full transition-colors backdrop-blur-md bg-white/5 border border-white/10">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h2 className="text-lg font-bold">Student Portfolio</h2>
        <div className="w-10 h-10 bg-[#C62128] rounded-xl flex items-center justify-center">
            <span className="text-white text-xl font-bold">华</span>
        </div>
      </div>

      {/* User Info */}
      <div className="flex flex-col items-center space-y-4">
        <div className="relative">
          <div className="w-32 h-32 rounded-full border-4 border-[#C62128]/30 overflow-hidden shadow-2xl glow-red bg-white/5">
            <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.name || 'Felix'}`} alt="User Avatar" className="w-full h-full object-cover" />
          </div>
          <div className="absolute -bottom-2 right-1/2 translate-x-1/2 bg-[#C62128] px-3 py-1 rounded-full border-2 border-[#0f0c29] shadow-lg flex items-center space-x-1">
             <GraduationCap className="w-3 h-3 text-white" />
             <span className="text-[10px] font-bold text-white uppercase tracking-tighter">{level}</span>
          </div>
        </div>
        <div className="text-center pt-2">
          <h1 className="text-2xl font-bold text-white">{user?.name || 'Masud Rana'}</h1>
          <p className="text-sm text-white/50 italic">{user?.email || 'student@masudlab.com'}</p>
        </div>
      </div>

      {/* Manual Level Selection */}
      <div className="space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-widest text-white/30 ml-2">Select Your Focus Level</h3>
        <div className="space-y-3">
          {levels.map((l) => (
            <button 
              key={l.id}
              onClick={() => setLevel(l.id)}
              className={`w-full glass p-4 flex items-center justify-between border-white/5 hover:border-white/20 transition-all ${level === l.id ? 'bg-white/10 border-red-500/40 shadow-[0_0_20px_rgba(198,33,40,0.1)]' : ''}`}
            >
              <div className="flex items-center space-x-4 text-left">
                <div className={`p-2 rounded-lg ${level === l.id ? 'bg-[#C62128] text-white' : 'bg-white/5 text-white/40'}`}>
                  <Languages className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold">{l.label}</p>
                  <p className="text-[10px] text-white/40">{l.desc}</p>
                </div>
              </div>
              {level === l.id && <Check className="w-5 h-5 text-red-500" />}
            </button>
          ))}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-3">
        {stats.map((stat, idx) => (
          <div key={idx} className="glass p-4 flex flex-col items-center justify-center text-center space-y-2 border-white/5 active:scale-95 transition-transform cursor-default">
            <div className="p-2 bg-white/5 rounded-lg border border-white/5">
              {stat.icon}
            </div>
            <div className="space-y-0.5">
              <p className="text-lg font-bold leading-tight">{stat.value}</p>
              <p className="text-[9px] text-white/40 uppercase tracking-tighter font-medium">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Logout */}
      <button 
        onClick={onLogout}
        className="w-full flex items-center justify-center space-x-2 p-4 glass border-red-500/20 hover:bg-red-500/10 transition-colors group mt-auto"
      >
        <LogOut className="w-5 h-5 text-red-400 group-hover:translate-x-1 transition-transform" />
        <span className="text-sm font-bold text-red-400">Exit Lab Session</span>
      </button>

      <div className="text-center pb-4">
        <p className="text-[10px] text-white/10 uppercase tracking-[0.2em] font-black">Masud Language Lab • Platinum Edition</p>
      </div>
    </div>
  );
};

export default ProfileScreen;
