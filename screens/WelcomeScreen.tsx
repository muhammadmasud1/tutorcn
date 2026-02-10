
import React from 'react';
import { ChevronRight, LogIn, UserPlus } from 'lucide-react';

interface WelcomeScreenProps {
  onNavigateLogin: () => void;
  onNavigateRegister: () => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onNavigateLogin, onNavigateRegister }) => {
  return (
    <div className="flex-1 flex flex-col items-center justify-between py-12 px-8 text-center bg-gradient-to-b from-[#0f0c29] to-[#1a1a2e]">
      <div className="flex-1 flex flex-col items-center justify-center space-y-10 w-full">
        {/* Logo Recreation */}
        <div className="flex flex-col items-center space-y-4">
          <div className="w-24 h-24 bg-[#C62128] rounded-[2rem] flex items-center justify-center shadow-2xl glow-red">
            <span className="text-white text-5xl font-bold">华</span>
          </div>
          <div className="flex flex-col items-center">
            <h1 className="text-4xl font-black tracking-tighter text-white">MASUD</h1>
            <p className="text-lg tracking-[0.2em] font-medium text-gray-400 mt-[-4px]">LANGUAGE LAB</p>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl font-light text-white/80">
            Master Chinese with <br />
            <span className="font-bold text-white">Masud AI Tutor</span>
          </h2>
          <p className="text-sm text-white/40 max-w-[280px] mx-auto">
            Experience the next generation of language learning with real-time audio and video conversations.
          </p>
        </div>
        
        <div className="relative">
          <img 
            src="https://picsum.photos/seed/masud/400/400" 
            alt="AI Assistant" 
            className="w-40 h-40 object-cover rounded-full border-4 border-[#C62128]/30 animate-float shadow-2xl"
          />
        </div>
      </div>

      <div className="w-full max-w-xs space-y-4">
        <button 
          onClick={onNavigateRegister}
          className="w-full flex items-center justify-between p-2 pl-4 pr-2 bg-[#C62128] hover:bg-red-500 rounded-full transition-all group shadow-lg"
        >
          <span className="font-semibold text-lg ml-4">Get Started</span>
          <div className="bg-white/20 p-3 rounded-full transition-colors">
            <UserPlus className="w-6 h-6 text-white" />
          </div>
        </button>

        <button 
          onClick={onNavigateLogin}
          className="w-full flex items-center justify-center space-x-2 p-4 glass border-white/10 hover:bg-white/10 transition-all rounded-full"
        >
          <LogIn className="w-5 h-5 text-white/60" />
          <span className="font-medium text-white/80">Already a member? Sign In</span>
        </button>
      </div>
    </div>
  );
};

export default WelcomeScreen;
