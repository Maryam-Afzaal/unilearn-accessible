import React, { useState } from 'react';
import { 
  Compass, 
  Mic, 
  MicOff, 
  Volume2, 
  VolumeX, 
  Sparkles, 
  CheckCircle, 
  Command, 
  Keyboard, 
  Headphones,
  ArrowRight,
  Play
} from 'lucide-react';
import { audio } from '../../services/audioService';
import FeatureHeader from '../../components/FeatureHeader';

export default function VoiceNavigationHub({ onNavigate, isVoiceListening, onToggleVoice }) {
  const [testSpeechResult, setTestSpeechResult] = useState('');
  const [isTesting, setIsTesting] = useState(false);

  const startTestMic = () => {
    setIsTesting(true);
    audio.speak('Voice practice mode active. Speak a navigation command now.', {
      onEnd: () => {
        audio.startListening({
          onResult: (interim, final) => {
            setTestSpeechResult(final || interim);
          },
          onFinal: (spoken) => {
            setTestSpeechResult(spoken);
            setIsTesting(false);
            audio.playSuccess();
            audio.speak(`Practice recognized: ${spoken}. This command works everywhere across UniLearn.`);
          },
          onError: () => setIsTesting(false),
          onEnd: () => setIsTesting(false)
        });
      }
    });
  };

  const commandGroups = [
    {
      group: "Primary Learning Features",
      commands: [
        { phrase: '"Open Assistant" or "Ask AI"', action: 'Opens AI Learning Assistant for Q&A', target: 'ai-assistant' },
        { phrase: '"Explain Diagram" or "Open Image"', action: 'Opens AI Diagram & Image Explainer', target: 'diagram-explainer' },
        { phrase: '"Read Lessons" or "Text to Speech"', action: 'Opens natural voice lesson reader', target: 'text-to-speech' },
        { phrase: '"Open Document" or "Read Notes"', action: 'Opens Smart Document & OCR Reader', target: 'document-reader' },
        { phrase: '"Open Math" or "Explain Formula"', action: 'Opens Mathematical Formula Reader', target: 'math-reader' },
        { phrase: '"Start Quiz" or "Practice Test"', action: 'Opens Accessible Audio Quizzes', target: 'accessible-quiz' },
        { phrase: '"Open Progress" or "My Tracker"', action: 'Opens Learning Progress Tracker', target: 'progress-tracker' },
      ]
    },
    {
      group: "Site Navigation & Account",
      commands: [
        { phrase: '"Go Home"', action: 'Returns to platform homepage', target: 'home' },
        { phrase: '"Open About"', action: 'Navigates to About & Accessibility info', target: 'about' },
        { phrase: '"Open Contact"', action: 'Opens accessible contact and support page', target: 'contact' },
        { phrase: '"Login" or "Sign Up"', action: 'Opens student account login modal', target: 'auth' },
      ]
    },
    {
      group: "Audio & Speech Controls",
      commands: [
        { phrase: '"Stop" or "Quiet"', action: 'Instantly silences any active audio or reading', target: 'stop' },
        { phrase: '"Help" or "What can I say"', action: 'Speaks an audio list of common commands', target: 'help' }
      ]
    }
  ];

  const handleCommandClick = (cmd) => {
    audio.playClick();
    if (cmd.target === 'stop') {
      audio.stop();
      audio.speak('Audio stopped.');
    } else if (cmd.target === 'help') {
      audio.speak('Here are commands you can say: Open Assistant, Read Lessons, Open Math, Start Quiz, or Go Home.');
    } else if (cmd.target === 'auth') {
      // Trigger login
      audio.speak('Opening login form');
    } else {
      audio.speak(`Executing command: ${cmd.phrase}. Navigating now.`);
      onNavigate(cmd.target);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      {/* Global Accessible Feature Nav Header */}
      <FeatureHeader 
        currentFeatureId="voice-nav-hub" 
        onNavigate={onNavigate} 
        onToggleVoice={onToggleVoice} 
        isVoiceListening={isVoiceListening} 
      />

      {/* Header */}
      <div className="border-b-2 border-slate-200 pb-6">
        <div className="inline-flex items-center space-x-2 bg-blue-100 text-[#1e3a8a] px-3 py-1 rounded-md text-xs font-bold uppercase mb-2">
          <Compass className="w-4 h-4" />
          <span>Feature 6: Voice Navigation Command Center</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
          Hands-Free Voice Navigation for the Blind
        </h1>
        <p className="text-slate-600 mt-2 text-base max-w-3xl">
          Students can navigate the entire platform without touching a mouse or screen. Say commands like "Open my lessons", "Read my notes", or "Start my quiz" from anywhere.
        </p>
      </div>

      {/* Interactive Voice Practice Console */}
      <div className="bg-white rounded-2xl border-4 border-[#1e3a8a] p-6 sm:p-8 shadow-lg space-y-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-black text-slate-900">
              Interactive Voice Command Practice
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Press the practice button and test any voice command below.
            </p>
          </div>

          <button
            onClick={startTestMic}
            className={`px-6 py-3.5 rounded-xl font-black text-base flex items-center space-x-3 transition shadow-md focus:ring-4 focus:ring-yellow-400 ${
              isTesting 
                ? 'bg-red-600 text-white voice-listening-glow animate-pulse' 
                : 'bg-[#1e3a8a] text-white hover:bg-blue-800'
            }`}
            aria-label={isTesting ? "Listening to your test command..." : "Test your voice command"}
          >
            {isTesting ? <Mic className="w-6 h-6 animate-bounce" /> : <Mic className="w-6 h-6" />}
            <span>{isTesting ? 'Listening to You...' : 'Practice Voice Command'}</span>
          </button>
        </div>

        {/* Live Practice Display Box */}
        <div className="p-5 rounded-xl bg-blue-50 border-2 border-blue-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1e3a8a]">
              Live Speech Recognition Output:
            </span>
            <p className="text-lg font-bold text-slate-900">
              {testSpeechResult ? `"${testSpeechResult}"` : 'Click "Practice Voice Command" and speak...'}
            </p>
          </div>

          <div className="flex items-center space-x-2 text-xs font-bold text-slate-600 bg-white px-3 py-2 rounded-lg border border-slate-300">
            <Keyboard className="w-4 h-4 text-[#1e3a8a]" />
            <span>Shortcut: Alt + V</span>
          </div>
        </div>
      </div>

      {/* Voice Commands Directory */}
      <div className="space-y-6">
        <h2 className="text-xl font-black text-slate-900">
          Complete Spoken Commands Directory
        </h2>

        {commandGroups.map((grp, i) => (
          <div key={i} className="bg-white rounded-2xl border-2 border-slate-300 p-6 shadow-sm space-y-4">
            <h3 className="text-base font-black text-[#1e3a8a] uppercase tracking-wide flex items-center space-x-2">
              <Sparkles className="w-4 h-4" />
              <span>{grp.group}</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {grp.commands.map((cmd, idx) => (
                <button
                  key={idx}
                  onClick={() => handleCommandClick(cmd)}
                  className="p-3.5 rounded-xl border-2 border-slate-200 hover:border-[#1e3a8a] bg-slate-50/60 hover:bg-blue-50/60 text-left transition flex items-center justify-between group focus:ring-4 focus:ring-yellow-400"
                  aria-label={`Command: ${cmd.phrase}. Action: ${cmd.action}`}
                >
                  <div>
                    <span className="font-bold text-slate-900 text-sm group-hover:text-[#1e3a8a] block">
                      {cmd.phrase}
                    </span>
                    <span className="text-xs text-slate-600 mt-0.5 block">
                      {cmd.action}
                    </span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#1e3a8a] group-hover:translate-x-1 transition-transform shrink-0" />
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Keyboard Accessibility Reference Box */}
      <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 space-y-4 border-2 border-slate-700">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 rounded-lg bg-blue-600 text-white">
            <Keyboard className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-black text-white">
              Keyboard & Screen Reader Shortcuts
            </h3>
            <p className="text-xs text-slate-300">
              For users with Braille displays or screen reader key navigation
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-sm">
          <div className="p-3 bg-slate-800 rounded-xl border border-slate-700">
            <span className="text-yellow-300 font-mono font-bold block text-base">Alt + V</span>
            <span className="text-slate-300 text-xs mt-1 block">Toggle Voice Command Microphone</span>
          </div>
          <div className="p-3 bg-slate-800 rounded-xl border border-slate-700">
            <span className="text-yellow-300 font-mono font-bold block text-base">Alt + S</span>
            <span className="text-slate-300 text-xs mt-1 block">Instantly Stop / Silence Any Speech</span>
          </div>
          <div className="p-3 bg-slate-800 rounded-xl border border-slate-700">
            <span className="text-yellow-300 font-mono font-bold block text-base">Tab / Shift+Tab</span>
            <span className="text-slate-300 text-xs mt-1 block">High-Contrast Focus Ring Cycling</span>
          </div>
        </div>
      </div>
    </div>
  );
}
