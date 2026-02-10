
import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, Send, Sparkles, Mic, BookOpen, AlertCircle } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { Message, UserLevel, TopicId } from '../types';
import { SYSTEM_INSTRUCTION } from '../constants';

interface ChatScreenProps {
  level: UserLevel;
  topic?: TopicId;
  onBack: () => void;
}

const ChatScreen: React.FC<ChatScreenProps> = ({ level, topic, onBack }) => {
  const getInitialMessage = () => {
    if (topic === 'daily') return '你好！你想练习什么日常对话？我们可以练习去购物或是在餐厅点餐。';
    if (topic === 'business') return '你好。我们可以开始今天的商务汉语练习吗？你想讨论会议还是合同？';
    if (topic === 'grammar') return '你好！我是你的语法导师。你可以输入任何句子，我会帮你分析和纠正。';
    return level === UserLevel.BASIC 
      ? '你好！ (Nǐ hǎo!) - Hello! Welcome to your first lesson. How are you today? (Tumi kemon acho?)' 
      : '你好！欢迎来到 Masud Language Lab。你想今天练习什么？';
  };

  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'model',
      text: getInitialMessage(),
      timestamp: new Date(),
      level: level
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [performanceCount, setPerformanceCount] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: inputValue,
      timestamp: new Date(),
      level: level
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [...messages.slice(-6).map(m => ({
          role: m.role,
          parts: [{ text: m.text }]
        })), { role: 'user', parts: [{ text: inputValue }] }],
        config: {
          systemInstruction: SYSTEM_INSTRUCTION(level, topic),
          temperature: 0.7,
        }
      });

      const aiText = response.text || "Sorry, I couldn't understand that.";
      
      setPerformanceCount(prev => prev + 1);
      
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: aiText,
        timestamp: new Date(),
        level: level
      };

      setMessages(prev => [...prev, aiMessage]);

      if (performanceCount > 3) {
         setMessages(prev => [...prev, {
             id: 'suggestion',
             role: 'model',
             text: "✨ Masud AI Tip: You're performing exceptionally well in this topic! Keep it up.",
             timestamp: new Date()
         }]);
         setPerformanceCount(0);
      }

    } catch (error) {
      console.error("Gemini Error:", error);
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        role: 'model',
        text: "Error connecting to Masud AI. Please check your connection.",
        timestamp: new Date(),
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-gray-950/20">
      {/* Header */}
      <div className="p-6 border-b border-white/10 flex items-center justify-between bg-gray-900/40 backdrop-blur-md">
        <div className="flex items-center space-x-4">
            <button onClick={onBack} className="p-2 hover:bg-white/5 rounded-full transition-colors">
            <ChevronLeft className="w-6 h-6 text-white" />
            </button>
            <div className="flex items-center space-x-3">
            <div className="relative">
                <img src="https://picsum.photos/seed/masud/100/100" className="w-10 h-10 rounded-full border border-[#C62128]/50 shadow-lg" />
                <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 rounded-full border-2 border-gray-900"></div>
            </div>
            <div>
                <h3 className="text-sm font-bold">Masud AI Tutor</h3>
                <div className="flex items-center space-x-2">
                  <span className="text-[8px] bg-[#C62128] px-1.5 py-0.5 rounded text-white font-black uppercase tracking-tighter">{topic || level}</span>
                  <p className="text-[10px] text-green-400 font-medium">Active Session</p>
                </div>
            </div>
            </div>
        </div>
        <Sparkles className="w-5 h-5 text-[#C62128] animate-pulse" />
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-4 rounded-2xl ${
              msg.id === 'suggestion' 
                ? 'bg-blue-600/20 border border-blue-500/30 text-blue-200 text-xs italic'
                : msg.role === 'user' 
                  ? 'bg-[#C62128] rounded-tr-none text-white shadow-xl glow-red' 
                  : 'glass rounded-tl-none text-white/90 border-white/10 shadow-2xl'
            }`}>
              <div className="whitespace-pre-wrap text-sm leading-relaxed text-white">
                {msg.text}
              </div>
              <div className="text-[9px] mt-2 opacity-40 text-right text-white">
                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="glass px-4 py-3 rounded-2xl rounded-tl-none flex items-center space-x-2 border-white/5 shadow-inner">
              <div className="w-1.5 h-1.5 bg-[#C62128] rounded-full animate-bounce"></div>
              <div className="w-1.5 h-1.5 bg-[#C62128] rounded-full animate-bounce [animation-delay:0.2s]"></div>
              <div className="w-1.5 h-1.5 bg-[#C62128] rounded-full animate-bounce [animation-delay:0.4s]"></div>
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-6 pt-2 bg-gradient-to-t from-black/20 to-transparent">
        <div className="glass flex items-center p-2 pl-4 border border-white/10 focus-within:border-[#C62128]/50 transition-all shadow-2xl ring-1 ring-white/5">
          <input 
            type="text" 
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder={`Practice ${topic || level.toLowerCase()} Chinese...`}
            className="flex-1 bg-transparent border-none outline-none text-sm text-white placeholder:text-white/80 py-2"
          />
          <div className="flex items-center space-x-1">
            <button className="p-2 text-white hover:text-[#C62128] transition-colors rounded-full hover:bg-white/5">
              <Mic className="w-5 h-5 text-white" />
            </button>
            <button onClick={handleSend} className="p-2.5 bg-[#C62128] hover:bg-red-500 rounded-xl transition-all shadow-lg active:scale-95 group">
              <Send className="w-5 h-5 text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>
        </div>
        <p className="text-[8px] text-center text-white/20 mt-3 uppercase tracking-widest font-bold">
           Encrypted Session • Masud Language Lab
        </p>
      </div>
    </div>
  );
};

export default ChatScreen;
