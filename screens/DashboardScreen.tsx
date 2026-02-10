
import React, { useState } from 'react';
import { MessageSquare, Mic, Bell, Video, Trophy, Clock, Play, X, Sparkles, BookOpen } from 'lucide-react';
import { TOPICS, MOCK_HISTORY, MOCK_NOTIFICATIONS } from '../constants';
import { UserLevel, User, TopicId } from '../types';

interface DashboardScreenProps {
  level: UserLevel;
  user: User | null;
  onNavigateChat: () => void;
  onNavigateAudio: () => void;
  onNavigateVideo: () => void;
  onNavigateProfile: () => void;
  onNavigateTopic: (topicId: TopicId) => void;
}

const DashboardScreen: React.FC<DashboardScreenProps> = ({ 
  level, 
  user, 
  onNavigateChat, 
  onNavigateAudio, 
  onNavigateVideo, 
  onNavigateProfile,
  onNavigateTopic
}) => {
  const [showNotifications, setShowNotifications] = useState(false);

  const getProgress = () => {
    if (level === UserLevel.BASIC) return 30;
    if (level === UserLevel.INTERMEDIATE) return 65;
    return 90;
  };

  const getLevelLabel = () => {
    return level.charAt(0) + level.slice(1).toLowerCase();
  };

  return (
    <div className="flex-1 flex flex-col p-6 space-y-6 overflow-y-auto relative bg-[#0f0c29]">
      {/* Brand Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-[#C62128] rounded-xl flex items-center justify-center shadow-lg">
            <span className="text-white text-xl font-bold">华</span>
          </div>
          <div>
            <h2 className="text-lg font-black tracking-tight leading-none uppercase">MASUD</h2>
            <p className="text-[8px] tracking-[0.15em] text-white/50 leading-none mt-1 uppercase">Language Lab</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <button 
            onClick={() => setShowNotifications(true)}
            className="p-2 bg-white/5 rounded-full border border-white/10 hover:bg-white/10 transition-colors relative"
          >
            <Bell className="w-5 h-5 text-white" />
            <div className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-gray-900"></div>
          </button>
          <button onClick={onNavigateProfile} className="w-8 h-8 rounded-full overflow-hidden border border-white/20 active:scale-90 transition-transform bg-white/5">
            <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.name || 'Felix'}`} alt="User" />
          </button>
        </div>
      </div>

      <div className="space-y-1">
        <p className="text-white/40 text-xs font-medium uppercase tracking-widest">Welcome back,</p>
        <h1 className="text-2xl font-black text-white">{user?.name || 'Student'}!</h1>
      </div>

      {/* Progress Card */}
      <div className="bg-gradient-to-br from-[#C62128] to-[#8a141a] p-6 rounded-[2rem] border border-white/10 relative overflow-hidden shadow-2xl">
        <div className="relative z-10">
          <p className="text-xs text-white/80 mb-1 font-medium">Student Proficiency</p>
          <h3 className="text-2xl font-bold text-white flex items-center">
            {getLevelLabel()}
            <Sparkles className="w-4 h-4 ml-2 text-white opacity-80" />
          </h3>
          <div className="mt-4 flex items-center justify-between text-[10px] text-white/70 mb-1">
            <span>Progress to Next Rank</span>
            <span>{getProgress()}%</span>
          </div>
          <div className="w-full bg-black/20 h-2 rounded-full overflow-hidden backdrop-blur-sm">
            <div 
              className="bg-white h-full rounded-full shadow-[0_0_15px_rgba(255,255,255,0.5)] transition-all duration-1000" 
              style={{ width: `${getProgress()}%` }}
            ></div>
          </div>
        </div>
        <div className="absolute -top-4 -right-4 p-4 opacity-10">
           <span className="text-9xl font-bold leading-none text-white">华</span>
        </div>
      </div>

      {/* Main Actions */}
      <div className="grid grid-cols-2 gap-4">
        <button onClick={onNavigateChat} className="glass aspect-square flex flex-col items-center justify-center space-y-4 hover:bg-white/10 transition-all group relative overflow-hidden">
          <div className="p-4 bg-white/5 rounded-2xl border border-white/10 group-hover:border-blue-500/50 transition-colors z-10">
            <MessageSquare className="w-8 h-8 text-white group-hover:text-blue-400 transition-colors" />
          </div>
          <p className="text-sm font-bold text-center px-4 z-10 text-white">Text Lab</p>
        </button>
        <div className="flex flex-col gap-4">
          <button onClick={onNavigateAudio} className="glass flex-1 flex flex-col items-center justify-center space-y-2 hover:bg-white/10 transition-all group relative">
            <div className="p-3 bg-white/5 rounded-xl border border-white/10 group-hover:border-[#C62128]/50 transition-colors z-10">
              <Mic className="w-6 h-6 text-white group-hover:text-[#C62128] transition-colors" />
            </div>
            <p className="text-xs font-bold z-10 text-white">Audio Lab</p>
          </button>
          <button onClick={onNavigateVideo} className="glass flex-1 flex flex-col items-center justify-center space-y-2 hover:bg-white/10 transition-all group relative">
            <div className="p-3 bg-white/5 rounded-xl border border-white/10 group-hover:border-purple-500/50 transition-colors z-10">
              <Video className="w-6 h-6 text-white group-hover:text-purple-400 transition-colors" />
            </div>
            <p className="text-xs font-bold z-10 text-white">Video Lab</p>
          </button>
        </div>
      </div>

      {/* Topics */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-sm tracking-tight text-white">Level {getLevelLabel()} Paths</h3>
        </div>
        <div className="flex space-x-4 overflow-x-auto pb-2 scrollbar-hide">
          {TOPICS.map((topic) => (
            <button 
              key={topic.id} 
              onClick={() => onNavigateTopic(topic.id as TopicId)}
              className="flex flex-col items-center space-y-2 min-w-[70px] active:scale-95 transition-transform"
            >
              <div className={`w-14 h-14 ${topic.color} rounded-2xl flex items-center justify-center border border-white/5 hover:border-white/20 transition-all shadow-inner`}>
                <div className="text-white">
                  {topic.icon}
                </div>
              </div>
              <p className="text-[10px] text-white/60 font-semibold">{topic.name}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="space-y-4 pb-10">
        <h3 className="font-bold text-sm tracking-tight text-white">Recent Activity</h3>
        <div className="space-y-4">
          {MOCK_HISTORY.map((item) => (
            <div key={item.id} className="glass p-5 flex flex-col space-y-4 hover:bg-white/10 transition-all cursor-pointer group border-white/10 shadow-lg">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-4">
                  <div className={`p-4 rounded-2xl border border-white/10 shadow-xl ${item.type === 'audio' ? 'bg-red-500/10' : item.type === 'video' ? 'bg-purple-500/10' : 'bg-blue-500/10'}`}>
                    {item.type === 'audio' && <Mic className="w-6 h-6 text-red-400" />}
                    {item.type === 'video' && <Video className="w-6 h-6 text-purple-400" />}
                    {item.type === 'chat' && <MessageSquare className="w-6 h-6 text-blue-400" />}
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-white group-hover:text-[#C62128] transition-colors">{item.title}</h4>
                    <span className="flex items-center text-[10px] text-white/40 mt-1">
                      <Clock className="w-3 h-3 mr-1 text-white" /> {item.date} • {item.score}% Mastery
                    </span>
                  </div>
                </div>
                <div className="bg-white/5 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                  <Play className="w-4 h-4 text-white fill-white" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Notifications Drawer */}
      {showNotifications && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setShowNotifications(false)}></div>
          <div className="relative w-full max-w-xs h-full bg-[#0f0c29] border-l border-white/10 shadow-2xl p-6 flex flex-col animate-slide-in">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-bold flex items-center text-white">
                Notifications
                <div className="ml-2 w-5 h-5 bg-red-600 rounded-full text-[10px] flex items-center justify-center text-white">2</div>
              </h3>
              <button onClick={() => setShowNotifications(false)} className="p-2 hover:bg-white/5 rounded-full">
                <X className="w-6 h-6 text-white" />
              </button>
            </div>
            
            <div className="space-y-4 flex-1 overflow-y-auto pr-2">
              {MOCK_NOTIFICATIONS.map((n) => (
                <div key={n.id} className={`p-4 rounded-2xl border ${!n.isRead ? 'bg-white/10 border-red-500/30 shadow-[0_0_15px_rgba(198,33,40,0.1)]' : 'bg-white/5 border-white/10'} transition-all`}>
                   <div className="flex items-start space-x-3">
                      <div className={`p-2 rounded-lg ${n.type === 'level' ? 'bg-blue-500/20' : 'bg-red-500/20'}`}>
                        {n.type === 'level' ? <Trophy className="w-4 h-4 text-blue-400" /> : <Sparkles className="w-4 h-4 text-red-400" />}
                      </div>
                      <div className="flex-1">
                        <p className="text-xs font-medium text-white/90 leading-relaxed">{n.text}</p>
                        <p className="text-[10px] text-white/30 mt-2 uppercase tracking-tighter">Just Now</p>
                      </div>
                   </div>
                </div>
              ))}
            </div>
            
            <button className="w-full py-4 mt-4 bg-white/5 rounded-2xl text-[10px] font-bold uppercase tracking-widest text-white/40 border border-white/5 hover:bg-white/10 transition-all">
              Mark all as read
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardScreen;
