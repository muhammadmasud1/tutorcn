
export enum AppScreen {
  WELCOME = 'WELCOME',
  LOGIN = 'LOGIN',
  REGISTER = 'REGISTER',
  DASHBOARD = 'DASHBOARD',
  CHAT = 'CHAT',
  AUDIO_CALL = 'AUDIO_CALL',
  VIDEO_CALL = 'VIDEO_CALL',
  PROFILE = 'PROFILE'
}

export enum UserLevel {
  BASIC = 'BASIC',
  INTERMEDIATE = 'INTERMEDIATE',
  ADVANCED = 'ADVANCED'
}

export type TopicId = 'daily' | 'business' | 'pronunciation' | 'grammar';

export interface User {
  id: string;
  name: string;
  email: string;
  level: UserLevel;
}

export interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
  level?: UserLevel;
  correction?: {
    original: string;
    corrected: string;
    pinyin: string;
    explanation: string;
  };
}

export interface AppNotification {
  id: string;
  type: 'reminder' | 'progress' | 'suggestion' | 'level';
  text: string;
  timestamp: Date;
  isRead: boolean;
}

export interface Conversation {
  id: string;
  title: string;
  lastMessage: string;
  date: string;
  type: 'chat' | 'audio' | 'video';
}
