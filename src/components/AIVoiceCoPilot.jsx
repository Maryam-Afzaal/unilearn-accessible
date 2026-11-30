import React, { useState, useEffect, useRef } from 'react';
import { 
  Mic, 
  MicOff, 
  Volume2, 
  VolumeX, 
  Sparkles, 
  X, 
  HelpCircle, 
  Navigation, 
  Keyboard, 
  Compass, 
  ArrowRight,
  Send,
  MessageSquare
} from 'lucide-react';
import { audio } from '../services/audioService';
import { processVoiceAssistantQuery, PAGE_ORIENTATION_GUIDE } from '../services/aiBrain';

export default function AIVoiceCoPilot({ currentTab, onNavigate }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [aiReply, setAiReply] = useState('');
  const [continuousMode, setContinuousMode] = useState(true);
  const [manualText, setManualText] = useState('');
  const [activePageInfo, setActivePageInfo] = useState(PAGE_ORIENTATION_GUIDE.home);

  useEffect(() => {
    const info = PAGE_ORIENTATION_GUIDE[currentTab] || PAGE_ORIENTATION_GUIDE.home;
    setActivePageInfo(info);
  }, [currentTab]);

  // Global Keyboard Shortcuts:
  // Alt + A: Open & Talk to AI Guide
  // Alt + S: Stop speaking immediately
  // Alt + W: "Where am I?" Audio Orientation
  // Spacebar (when not typing in an input): activate microphone!
  useEffect(() => {
    function handleKeyDown(e) {
      const activeTag = document.activeElement ? document.activeElement.tagName.toLowerCase() : '';
      const isInput = activeTag === 'input' || activeTag === 'textarea' || document.activeElement.isContentEditable;

      // Alt + A : Talk to Voice AI Guide
      if (e.altKey && (e.key === 'a' || e.key === 'A')) {
        e.preventDefault();
        setIsOpen(true);
        startListeningSession();
      }

      // Alt + S : Stop speech immediately
      if (e.altKey && (e.key === 's' || e.key === 'S')) {
        e.preventDefault();
        audio.stop();
        setIsSpeaking(false);
        setIsListening(false);
        audio.playBeep(300, 'sine', 0.1, 0.1);
      }

      // Alt + W : "Where am I?" Audio Orientation
      if (e.altKey && (e.key === 'w' || e.key === 'W')) {
        e.preventDefault();
        announceOrientation();
      }

      // Spacebar activation for blind users (only when outside text inputs)
      if (e.code === 'Space' && !isInput && !isOpen) {
        e.preventDefault();
        setIsOpen(true);
        startListeningSession();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, currentTab]);

  const announceOrientation = () => {
    const info = PAGE_ORIENTATION_GUIDE[currentTab] || PAGE_ORIENTATION_GUIDE.home;
    const speech = `${info.orientation} Keyboard controls for this page: ${info.keyboardGuide}`;
    setAiReply(speech);
    audio.playChime();
    audio.speak(speech, {
      onStart: () => setIsSpeaking(true),
      onEnd: () => setIsSpeaking(false)
    });
  };

  const startListeningSession = () => {
    if (isListening) {
      audio.stopListening();
      setIsListening(false);
      return;
    }

    audio.stop();
    setIsSpeaking(false);
    setIsListening(true);
    setTranscript('');

    audio.speak("I am listening. Ask any question, or say 'Where am I?' or 'Which key to press?'", {
      onEnd: () => {
        audio.startListening({
          onResult: (interim, final) => {
            setTranscript(final || interim);
          },
          onFinal: (spoken) => {
            setTranscript(spoken);
            setIsListening(false);
            handleUserQuery(spoken);
          },
          onError: () => setIsListening(false),
          onEnd: () => setIsListening(false)
        });
      }
    });
  };

  const handleUserQuery = (spokenText) => {
    if (!spokenText.trim()) return;

    audio.playSuccess();
    const result = processVoiceAssistantQuery(spokenText, currentTab);
    setAiReply(result.reply);

    // If result is navigation, perform navigation immediately
    if (result.action === 'navigate' && result.target) {
      if (onNavigate) {
        onNavigate(result.target);
      }
    } else if (result.action === 'stop_audio') {
      audio.stop();
      setIsSpeaking(false);
      return;
    }

    // Speak the response aloud clearly
    audio.speak(result.reply, {
      onStart: () => setIsSpeaking(true),
      onEnd: () => {
        setIsSpeaking(false);
        // If continuous mode is enabled, wait 1.2s and listen for next question
        if (continuousMode) {
          setTimeout(() => {
            if (isOpen) {
              startListeningSession();
            }
          }, 1200);
        }
      },
      onError: () => setIsSpeaking(false)
    });
  };

  const handleManualSubmit = (e) => {
    e.preventDefault();
    if (!manualText.trim()) return;
    setTranscript(manualText);
    handleUserQuery(manualText);
    setManualText('');
  };

  return (
    <>
      {/* Floating Omnipresent Voice AI Companion Trigger Orb */}
      <div className="fixed bottom-6 left-6 z-50">
        <button
          onClick={() => {
            if (!isOpen) {
              setIsOpen(true);
              startListeningSession();
            } else {
              setIsOpen(false);
              audio.stop();
              audio.stopListening();
              setIsListening(false);
              setIsSpeaking(false);
            }
          }}
          className={`relative p-4 rounded-full shadow-2xl border-4 transition-all focus:outline-none focus:ring-4 focus:ring-yellow-400 flex items-center justify-center ${
            isListening 
              ? 'bg-red-600 text-white border-white voice-listening-glow animate-pulse scale-110' 
              : isSpeaking 
                ? 'bg-yellow-400 text-blue-950 border-blue-900 animate-bounce' 
                : 'bg-[#1e3a8a] text-white border-white hover:bg-blue-800 hover:scale-105'
          }`}
          aria-label={
            isOpen 
              ? "Close Voice AI Guide" 
              : "Open Voice AI Guide and Audio GPS (Press Spacebar or Alt+A)"
          }
          title="Voice AI Assistant & Audio GPS (Spacebar or Alt+A)"
        >
          <div className="flex items-center space-x-2">
            <Mic className={`w-7 h-7 ${isListening ? 'animate-bounce' : ''}`} />
          </div>
          
          {/* Badge indicator */}
          <span className="absolute -top-2 -right-2 bg-yellow-400 text-blue-950 font-black text-[10px] px-2 py-0.5 rounded-full uppercase shadow border border-blue-900">
            AI Guide
          </span>
        </button>
      </div>

      {/* Expanded Voice AI Co-Pilot Console Window */}
      {isOpen && (
        <div 
          className="fixed bottom-24 left-6 z-50 w-96 max-w-[calc(100vw-3rem)] bg-white rounded-3xl border-4 border-[#1e3a8a] shadow-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-200"
          role="dialog"
          aria-label="Noor Voice AI Audio Guide and Screen Orientation"
        >
          {/* Top Banner */}
          <div className="bg-[#1e3a8a] text-white p-4 flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center text-yellow-300">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-black leading-none">
                  AI Voice Audio Guide
                </h3>
                <span className="text-[11px] text-blue-200 block mt-0.5">
                  Audio GPS & Navigation Co-Pilot
                </span>
              </div>
            </div>

            <button
              onClick={() => {
                audio.playClick();
                audio.stop();
                setIsOpen(false);
                setIsListening(false);
                setIsSpeaking(false);
              }}
              className="p-1.5 rounded-lg bg-blue-900 hover:bg-blue-800 text-blue-200 hover:text-white transition focus:ring-2 focus:ring-yellow-400"
              aria-label="Close Voice Assistant dialog"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Current Page Orientation Pill */}
          <div className="px-4 py-2 bg-blue-50 border-b border-blue-200 flex items-center justify-between text-xs font-bold text-[#1e3a8a]">
            <span className="flex items-center space-x-1.5 truncate">
              <Compass className="w-4 h-4 shrink-0 text-[#1e3a8a]" />
              <span className="truncate">Current: {activePageInfo.title}</span>
            </span>
            <button
              onClick={announceOrientation}
              className="underline hover:text-blue-950 shrink-0 text-[11px] font-semibold"
              aria-label="Listen to screen location and keyboard keys"
            >
              Where am I?
            </button>
          </div>

          {/* Dialog & Response Area */}
          <div className="p-4 space-y-3 max-h-72 overflow-y-auto">
            {/* User Heard Query */}
            {transcript && (
              <div className="p-3 bg-slate-100 rounded-xl text-xs text-slate-800 space-y-1">
                <span className="font-bold text-slate-500 uppercase tracking-wider block">
                  You Asked:
                </span>
                <p className="font-semibold text-slate-900 text-sm">
                  "{transcript}"
                </p>
              </div>
            )}

            {/* AI Answer & Keyboard Navigation Advice */}
            <div className="p-3.5 bg-blue-50/80 rounded-xl border border-blue-200 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-xs uppercase tracking-wider text-[#1e3a8a] flex items-center space-x-1">
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>{isSpeaking ? 'AI Speaking Aloud...' : 'AI Guide Guidance:'}</span>
                </span>
                {isSpeaking && (
                  <button
                    onClick={() => {
                      audio.stop();
                      setIsSpeaking(false);
                    }}
                    className="text-[10px] font-bold text-red-700 bg-red-100 px-2 py-0.5 rounded hover:bg-red-200"
                  >
                    Silence
                  </button>
                )}
              </div>

              <p className="text-sm font-medium text-slate-900 leading-relaxed">
                {aiReply || "I am ready. Ask me any question, ask 'Where am I?', or ask 'What key to press?'"}
              </p>
            </div>

            {/* Quick Action Suggestion Prompts */}
            <div className="pt-1 flex flex-wrap gap-1.5">
              {[
                { label: "📍 Where am I?", q: "Where am I and what page is this?" },
                { label: "⌨️ What key to press?", q: "Which keyboard button should I press?" },
                { label: "❓ How does photosynthesis work?", q: "How does photosynthesis work?" },
                { label: "🎯 Take me to quiz", q: "Take me to accessible quiz" }
              ].map((btn, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setTranscript(btn.q);
                    handleUserQuery(btn.q);
                  }}
                  className="text-[11px] font-bold bg-slate-100 hover:bg-blue-100 text-slate-800 hover:text-[#1e3a8a] px-2.5 py-1 rounded-lg border border-slate-200 transition text-left"
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>

          {/* Bottom Action Deck */}
          <div className="p-3 bg-slate-50 border-t border-slate-200 space-y-2.5">
            {/* Push to talk big button */}
            <button
              onClick={startListeningSession}
              className={`w-full py-3 rounded-xl font-black text-sm flex items-center justify-center space-x-2 transition shadow focus:ring-4 focus:ring-yellow-400 ${
                isListening 
                  ? 'bg-red-600 text-white animate-pulse' 
                  : 'bg-[#1e3a8a] hover:bg-blue-800 text-white'
              }`}
              aria-label={isListening ? "Listening to your voice..." : "Tap to speak question"}
            >
              <Mic className="w-4 h-4" />
              <span>{isListening ? 'Listening... Speak Now' : 'Tap & Speak Question'}</span>
            </button>

            {/* Manual text input fallback */}
            <form onSubmit={handleManualSubmit} className="flex gap-2">
              <input
                type="text"
                value={manualText}
                onChange={(e) => setManualText(e.target.value)}
                placeholder="Or type any question here..."
                className="flex-1 px-3 py-1.5 rounded-lg border border-slate-300 text-xs text-slate-900 font-medium"
              />
              <button
                type="submit"
                className="bg-slate-200 hover:bg-slate-300 text-slate-800 p-2 rounded-lg text-xs font-bold"
                aria-label="Send typed question"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>

            {/* Continuous Dialogue Toggle */}
            <div className="flex items-center justify-between text-[11px] text-slate-600 pt-1">
              <label className="flex items-center space-x-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={continuousMode}
                  onChange={(e) => setContinuousMode(e.target.checked)}
                  className="rounded text-[#1e3a8a] focus:ring-yellow-400"
                />
                <span className="font-semibold">Keep conversation open</span>
              </label>

              <span className="font-mono text-slate-500">
                Alt+A / Spacebar
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
