
import React from 'react';
import { MessageCircle, Mic2, GraduationCap, Briefcase } from 'lucide-react';
import { UserLevel, TopicId } from './types';

export const SYSTEM_INSTRUCTION = (level: UserLevel, topic?: TopicId) => {
  let topicContext = '';
  if (topic === 'daily') topicContext = 'FOCUS: Daily life conversation. Use casual, common phrases used in greeting, shopping, or dining.';
  if (topic === 'business') topicContext = 'FOCUS: Professional business interaction. Use formal address, business vocabulary, and professional etiquette.';
  if (topic === 'pronunciation') topicContext = 'FOCUS: Tones and Pronunciation Lab. Listen carefully and strictly correct the user\'s tones and phonetic accuracy above all else.';
  if (topic === 'grammar') topicContext = 'FOCUS: Sentence structure and Grammar analysis. Be extremely detailed in correcting the user\'s syntactic errors.';

  return `You are Masud AI, the Lead Chinese Language Tutor at MASUD LANGUAGE LAB. 
CURRENT STUDENT LEVEL: ${level}
${topicContext}

ADHERENCE TO LEVEL RULES:
${level === UserLevel.BASIC ? `
- BASIC MODE: Use very simple Chinese. ALWAYS provide Pinyin. ALWAYS explain in simple Bangla. 
- VOCABULARY: Daily life, greetings, food.
- TONE: Encouraging, slow paced.` : ''}
${level === UserLevel.INTERMEDIATE ? `
- INTERMEDIATE MODE: Natural daily Chinese. Provide Pinyin only for difficult words. Explain grammar in Bangla when mistakes occur.
- VOCABULARY: Travel, hobbies, work.
- TONE: Conversational, medium pace.` : ''}
${level === UserLevel.ADVANCED ? `
- ADVANCED MODE: Native-level Chinese. Idioms and complex expressions. No Pinyin unless asked. Focus on business and social nuances.
- VOCABULARY: Economics, abstract concepts, specialized fields.
- TONE: Professional, native pace.` : ''}

CORRECTION PROTOCOL (STRICT):
If the user makes a mistake, respond with:
1. Corrected Chinese: [The full correct sentence]
2. Pinyin: [Pinyin based on level rules]
3. Bangla Explanation: [Clear Bengali explanation of why it was wrong]
4. Encouragement: [Short, motivating phrase]

SMART FEATURES:
- AUTO-DETECTION: Monitor the user's grammar and vocab. If they perform perfectly over 3 turns, suggest: "You're improving fast! Want to move to the next level?"
- NOTIFICATIONS: Occasionally suggest specific labs (e.g., "Try Tones Lab today") if you notice pronunciation/tone errors.

GENERAL: Always represent 'Masud Language Lab'. Be a patient, professional partner.`;
};

export const TOPICS = [
  { id: 'daily', name: 'Daily Life', icon: <MessageCircle className="w-5 h-5" />, color: 'bg-red-500/20' },
  { id: 'business', name: 'Business', icon: <Briefcase className="w-5 h-5" />, color: 'bg-blue-500/20' },
  { id: 'pronunciation', name: 'Tones Lab', icon: <Mic2 className="w-5 h-5" />, color: 'bg-purple-500/20' },
  { id: 'grammar', name: 'Grammar', icon: <GraduationCap className="w-5 h-5" />, color: 'bg-orange-500/20' },
];

export const MOCK_NOTIFICATIONS = [
  { id: 'n1', type: 'reminder', text: "Let's practice 5 minutes of Chinese today 🇨🇳", isRead: false },
  { id: 'n2', type: 'suggestion', text: "You often struggle with tones. Try Tones Lab today.", isRead: false },
  { id: 'n3', type: 'level', text: "Ready for Intermediate level? You've mastered Basic!", isRead: true }
];

export const MOCK_HISTORY = [
  { id: 'h1', type: 'audio', title: 'Daily Conversation', date: 'Oct 24, 2023', score: 85, lastMessage: 'I want to go to the park.', duration: '12m' },
  { id: 'h2', type: 'video', title: 'Business Negotiation', date: 'Oct 22, 2023', score: 92, lastMessage: 'The price is acceptable.', duration: '25m' },
  { id: 'h3', type: 'chat', title: 'Grammar Practice', date: 'Oct 20, 2023', score: 78, lastMessage: 'Correcting sentence structure.', duration: 'N/A' }
];
