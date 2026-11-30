import React from 'react';
import { Home, Mic, ArrowLeft } from 'lucide-react';
import { audio } from '../services/audioService';

export default function FeatureHeader({ currentFeatureId, onNavigate, onToggleVoice, isVoiceListening }) {
  const featureList = [
    { id: 'ai-assistant', label: '1. Assistant' },
    { id: 'diagram-explainer', label: '2. Diagrams' },
    { id: 'text-to-speech', label: '3. Text to Speech' },
    { id: 'document-reader', label: '4. Documents' },
    { id: 'math-reader', label: '5. Math' },
    { id: 'sign-interpreter', label: '6. Sign Interpreter 🎙️' },
    { id: 'neurodivergent-hub', label: '7. ADHD & Autism 🧠' },
    { id: 'voice-nav-hub', label: '8. Voice Hub' },
    { id: 'accessible-quiz', label: '9. Quizzes' },
    { id: 'progress-tracker', label: '10. Progress' },
  ];

  const handleNav = (tabId, label) => {
    if (onNavigate) {
      onNavigate(tabId);
    }
    try {
      if (audio && typeof audio.playClick === 'function') audio.playClick();
      if (audio && typeof audio.speak === 'function') audio.speak(`Navigating to ${label}`);
    } catch (e) {
      console.warn(e);
    }
  };

  return (
    <div className="bg-slate-50 border-2 border-slate-200 rounded-2xl p-3 sm:p-4 mb-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-3">
      {/* Back to Home & Voice Nav Shortcut */}
      <div className="flex items-center space-x-2 shrink-0">
        <button
          onClick={() => handleNav('home', 'Home Page')}
          className="bg-white hover:bg-slate-100 text-slate-800 font-bold px-3.5 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm flex items-center space-x-1.5 focus:ring-4 focus:ring-yellow-400 transition shadow-sm"
          aria-label="Return to Home Page"
        >
          <ArrowLeft className="w-4 h-4 text-[#1e3a8a]" />
          <span>Back to Home</span>
        </button>

        {onToggleVoice && (
          <button
            onClick={() => {
              audio.playClick();
              onToggleVoice();
            }}
            className={`px-3.5 py-2 rounded-xl font-bold text-xs sm:text-sm flex items-center space-x-1.5 border transition focus:ring-4 focus:ring-yellow-400 ${
              isVoiceListening 
                ? 'bg-red-600 text-white border-red-700 animate-pulse' 
                : 'bg-blue-50 text-[#1e3a8a] border-blue-200 hover:bg-blue-100'
            }`}
            aria-label="Toggle voice navigation microphone"
          >
            <Mic className="w-4 h-4" />
            <span>{isVoiceListening ? 'Listening...' : 'Voice Nav'}</span>
          </button>
        )}
      </div>

      {/* Quick Jump Pills for All Features */}
      <div className="flex items-center space-x-1.5 overflow-x-auto py-1 scrollbar-none" aria-label="Quick Switch Between All Accessible Features">
        <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider hidden xl:inline mr-1">
          Switch Tool:
        </span>
        {featureList.map((item) => {
          const isActive = currentFeatureId === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleNav(item.id, item.label)}
              className={`text-xs px-2.5 py-1.5 rounded-lg font-bold shrink-0 transition focus:ring-2 focus:ring-yellow-400 ${
                isActive 
                  ? 'bg-[#1e3a8a] text-white shadow-sm' 
                  : 'bg-white text-slate-700 hover:bg-blue-50 hover:text-[#1e3a8a] border border-slate-200'
              }`}
              aria-current={isActive ? 'true' : undefined}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
