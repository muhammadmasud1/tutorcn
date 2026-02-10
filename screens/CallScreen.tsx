
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ChevronLeft, Mic, MicOff, Video, VideoOff, PhoneOff, Maximize2, Sparkles, BookOpen } from 'lucide-react';
import { GoogleGenAI, LiveServerMessage, Modality } from '@google/genai';
import { createPcmBlob, decode, decodeAudioData, encode } from '../services/audioUtils';
import { SYSTEM_INSTRUCTION } from '../constants';
import { UserLevel, TopicId } from '../types';

interface CallScreenProps {
  level: UserLevel;
  mode: 'audio' | 'video';
  topic?: TopicId;
  onBack: () => void;
}

const CallScreen: React.FC<CallScreenProps> = ({ level, mode, topic, onBack }) => {
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOn, setIsVideoOn] = useState(mode === 'video');
  const [status, setStatus] = useState('Connecting to Masud AI...');
  const [isAiTalking, setIsAiTalking] = useState(false);
  const [transcription, setTranscription] = useState<{user: string, ai: string}>({user: '', ai: ''});

  const videoRef = useRef<HTMLVideoElement>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const outputAudioContextRef = useRef<AudioContext | null>(null);
  const nextStartTimeRef = useRef(0);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const sessionRef = useRef<any>(null);

  const startSession = useCallback(async () => {
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      const inputCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
      const outputCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      audioContextRef.current = inputCtx;
      outputAudioContextRef.current = outputCtx;

      const stream = await navigator.mediaDevices.getUserMedia({ 
        audio: true, 
        video: mode === 'video' 
      });

      if (mode === 'video' && videoRef.current) {
        videoRef.current.srcObject = stream;
      }

      const sessionPromise = ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-12-2025',
        callbacks: {
          onopen: () => {
            setStatus(`${topic === 'pronunciation' ? 'Tones Lab' : level} Speaking Session`);
            const source = inputCtx.createMediaStreamSource(stream);
            const scriptProcessor = inputCtx.createScriptProcessor(4096, 1, 1);
            scriptProcessor.onaudioprocess = (e) => {
              if (isMuted) return;
              const inputData = e.inputBuffer.getChannelData(0);
              const pcmBlob = createPcmBlob(inputData);
              sessionPromise.then(session => {
                session.sendRealtimeInput({ media: pcmBlob });
              });
            };
            source.connect(scriptProcessor);
            scriptProcessor.connect(inputCtx.destination);
          },
          onmessage: async (message: LiveServerMessage) => {
            const base64Audio = message.serverContent?.modelTurn?.parts[0]?.inlineData?.data;
            if (base64Audio) {
              setIsAiTalking(true);
              const outCtx = outputAudioContextRef.current;
              if (outCtx) {
                nextStartTimeRef.current = Math.max(nextStartTimeRef.current, outCtx.currentTime);
                const audioBuffer = await decodeAudioData(decode(base64Audio), outCtx, 24000, 1);
                const source = outCtx.createBufferSource();
                source.buffer = audioBuffer;
                const outputNode = outCtx.createGain();
                source.connect(outputNode);
                outputNode.connect(outCtx.destination);
                source.addEventListener('ended', () => {
                  sourcesRef.current.delete(source);
                  if (sourcesRef.current.size === 0) setIsAiTalking(false);
                });
                source.start(nextStartTimeRef.current);
                nextStartTimeRef.current += audioBuffer.duration;
                sourcesRef.current.add(source);
              }
            }

            if (message.serverContent?.inputTranscription) {
                setTranscription(prev => ({ ...prev, user: message.serverContent!.inputTranscription!.text }));
            }
            if (message.serverContent?.outputTranscription) {
                setTranscription(prev => ({ ...prev, ai: message.serverContent!.outputTranscription!.text }));
            }

            if (message.serverContent?.interrupted) {
              for (const s of sourcesRef.current) { try { s.stop(); } catch {} sourcesRef.current.delete(s); }
              nextStartTimeRef.current = 0;
              setIsAiTalking(false);
            }
          },
        },
        config: {
          responseModalities: [Modality.AUDIO],
          systemInstruction: SYSTEM_INSTRUCTION(level, topic),
          inputAudioTranscription: {},
          outputAudioTranscription: {},
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } }
          }
        }
      });

      sessionRef.current = await sessionPromise;
    } catch (err) {
      console.error(err);
      setStatus("Setup Error.");
    }
  }, [mode, isMuted, level, topic]);

  useEffect(() => {
    startSession();
    return () => {
      if (sessionRef.current) sessionRef.current.close();
      if (audioContextRef.current) audioContextRef.current.close();
      if (outputAudioContextRef.current) outputAudioContextRef.current.close();
    };
  }, [startSession]);

  return (
    <div className="flex-1 flex flex-col relative overflow-hidden bg-black text-white">
      {/* Visual Content */}
      <div className="absolute inset-0 z-0">
        {mode === 'video' ? (
          <div className="w-full h-full relative">
            <video ref={videoRef} autoPlay muted playsInline className={`w-full h-full object-cover transition-opacity duration-700 ${isVideoOn ? 'opacity-100' : 'opacity-0'}`} />
            {!isVideoOn && <div className="absolute inset-0 flex items-center justify-center bg-gray-950 text-white"><Mic className="w-20 h-20 opacity-10" /></div>}
          </div>
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-b from-[#0f0c29] to-[#24243e]">
            <div className={`relative transition-all duration-700 ${isAiTalking ? 'scale-110' : 'scale-100'}`}>
                <div className={`absolute -inset-10 rounded-full bg-red-500/20 blur-3xl animate-pulse ${isAiTalking ? 'opacity-100' : 'opacity-0'}`}></div>
                <div className="w-48 h-48 rounded-full border-4 border-white/10 overflow-hidden shadow-2xl relative z-10">
                    <img src="https://picsum.photos/seed/masud/400/400" className="w-full h-full object-cover" />
                </div>
            </div>
          </div>
        )}
      </div>

      {/* Header */}
      <div className="relative z-20 p-6 flex items-center justify-between bg-gradient-to-b from-black/80 to-transparent">
        <button onClick={onBack} className="p-2 bg-white/10 hover:bg-white/20 rounded-full backdrop-blur-md transition-colors"><ChevronLeft className="w-6 h-6 text-white" /></button>
        <div className="text-center">
          <div className="flex items-center justify-center space-x-2">
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
            <h2 className="text-sm font-bold tracking-tight uppercase text-white">{status}</h2>
          </div>
          <p className="text-[10px] text-white/40 mt-1 tracking-widest uppercase">Masud Language Lab</p>
        </div>
        <div className="w-10 h-10 bg-[#C62128] rounded-xl flex items-center justify-center shadow-lg">
            <span className="text-white text-xl font-bold">华</span>
        </div>
      </div>

      {/* Feedback Panel */}
      <div className="mt-auto relative z-20 px-6 pb-36 space-y-4">
        {transcription.ai && (
            <div className="flex justify-start">
                <div className="bg-[#C62128]/20 backdrop-blur-xl px-5 py-3 rounded-2xl rounded-bl-none border border-[#C62128]/30 max-w-[90%] shadow-2xl">
                    <p className="text-xs text-red-400 mb-1 flex items-center font-bold uppercase tracking-tighter"><BookOpen className="w-3 h-3 mr-1" /> {topic || level} Feedback:</p>
                    <p className="text-sm text-white leading-relaxed">{transcription.ai}</p>
                </div>
            </div>
        )}
      </div>

      {/* Call Controls */}
      <div className="absolute bottom-0 left-0 right-0 z-30 px-6 pb-12 flex items-center justify-center space-x-6 bg-gradient-to-t from-black/80 to-transparent pt-10">
        <button onClick={() => setIsMuted(!isMuted)} className={`p-5 rounded-full backdrop-blur-xl border border-white/10 transition-all ${!isMuted ? 'bg-white/10 text-white' : 'bg-red-500/40 text-red-400'}`}>
          {!isMuted ? <Mic className="w-7 h-7" /> : <MicOff className="w-7 h-7" />}
        </button>
        
        <button onClick={onBack} className="p-6 bg-red-600 hover:bg-red-500 rounded-full shadow-[0_0_30px_rgba(220,38,38,0.5)] transition-all active:scale-90 group">
          <PhoneOff className="w-8 h-8 text-white group-hover:rotate-[135deg] transition-transform duration-300" />
        </button>

        {mode === 'video' && (
          <button onClick={() => setIsVideoOn(!isVideoOn)} className={`p-5 rounded-full backdrop-blur-xl border border-white/10 transition-all ${isVideoOn ? 'bg-white/10 text-white' : 'bg-red-500/40 text-red-400'}`}>
            {isVideoOn ? <Video className="w-7 h-7" /> : <VideoOff className="w-7 h-7" />}
          </button>
        )}
      </div>
    </div>
  );
};

export default CallScreen;
