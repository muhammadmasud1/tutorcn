
import React, { useState } from 'react';
import { ChevronLeft, User as UserIcon, Mail, Lock, UserPlus, ArrowRight } from 'lucide-react';
import { User, UserLevel } from '../types';

interface RegisterScreenProps {
  onBack: () => void;
  onRegisterSuccess: (user: User) => void;
  onNavigateLogin: () => void;
}

const RegisterScreen: React.FC<RegisterScreenProps> = ({ onBack, onRegisterSuccess, onNavigateLogin }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    setTimeout(() => {
      if (name && email && password) {
        if (password.length < 6) {
          setError('Password must be at least 6 characters');
          setIsLoading(false);
          return;
        }

        const newUser: User = {
          id: Math.random().toString(36).substr(2, 9),
          name: name,
          email: email,
          level: UserLevel.BASIC
        };
        onRegisterSuccess(newUser);
      } else {
        setError('Please fill in all fields');
        setIsLoading(false);
      }
    }, 1500);
  };

  return (
    <div className="flex-1 flex flex-col p-8 bg-gradient-to-b from-[#0f0c29] to-[#1a1a2e]">
      <button onClick={onBack} className="self-start p-2 hover:bg-white/5 rounded-full mb-8 transition-colors">
        <ChevronLeft className="w-6 h-6 text-white" />
      </button>

      <div className="space-y-2 mb-10">
        <h1 className="text-3xl font-black text-white">Join the Lab</h1>
        <p className="text-white/40">Start your journey to Mandarin mastery today</p>
      </div>

      <form onSubmit={handleRegister} className="space-y-6">
        <div className="space-y-4">
          <div className="glass flex items-center p-4 border-white/10 focus-within:border-[#C62128]/50 transition-all ring-1 ring-white/5">
            <UserIcon className="w-5 h-5 text-white mr-4" />
            <input 
              type="text" 
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="bg-transparent flex-1 outline-none text-sm text-white placeholder:text-white/80"
              required
            />
          </div>

          <div className="glass flex items-center p-4 border-white/10 focus-within:border-[#C62128]/50 transition-all ring-1 ring-white/5">
            <Mail className="w-5 h-5 text-white mr-4" />
            <input 
              type="email" 
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-transparent flex-1 outline-none text-sm text-white placeholder:text-white/80"
              required
            />
          </div>

          <div className="glass flex items-center p-4 border-white/10 focus-within:border-[#C62128]/50 transition-all ring-1 ring-white/5">
            <Lock className="w-5 h-5 text-white mr-4" />
            <input 
              type="password" 
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="bg-transparent flex-1 outline-none text-sm text-white placeholder:text-white/80"
              required
            />
          </div>
        </div>

        {error && <p className="text-red-400 text-xs font-bold text-center px-2">{error}</p>}

        <button 
          disabled={isLoading}
          type="submit"
          className="w-full py-4 bg-[#C62128] hover:bg-red-500 text-white font-bold rounded-2xl transition-all shadow-xl shadow-[#C62128]/20 flex items-center justify-center space-x-2 active:scale-[0.98] disabled:opacity-50"
        >
          {isLoading ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
          ) : (
            <>
              <span>Create Account</span>
              <UserPlus className="w-5 h-5 text-white" />
            </>
          )}
        </button>
      </form>

      <div className="mt-auto text-center space-y-4">
        <p className="text-white/40 text-sm">
          Already have an account? 
          <button onClick={onNavigateLogin} className="text-[#C62128] font-bold ml-2 hover:underline">Sign In</button>
        </p>
      </div>
    </div>
  );
};

// Fix: Add missing default export for RegisterScreen
export default RegisterScreen;
