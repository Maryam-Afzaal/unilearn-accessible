import React, { useEffect, useState } from 'react';
import { Mic, MicOff, Volume2, VolumeX, Sparkles, X, HelpCircle, Navigation } from 'lucide-react';
import { audio } from '../services/audioService';

export default function VoiceNavIndicator({ 
  isListening, 
  onToggleVoice, 
  onNavigate, 
  onOpenAuth,
  currentTab 
}) {
  const [transcript, setTranscript] = useState('');
  const [recognizedCommand, setRecognizedCommand] = useState('');
  const [showHelpModal, setShowHelpModal] = useState(false);

  useEffect(() => {
    // Keyboard Shortcuts:
    // Alt + V : Toggle Voice Command
    // Alt + S : Stop all speech immediately
    // Alt + H : Open Voice Help
    function handleKeyDown(e) {
      if (e.altKey && (e.key === 'v' || e.key === 'V')) {
        e.preventDefault();
        onToggleVoice();
      }
      if (e.altKey && (e.key === 's' || e.key === 'S')) {
        e.preventDefault();
        audio.stop();
        audio.playBeep(300, 'sine', 0.1, 0.1);
      }
      if (e.altKey && (e.key === 'h' || e.key === 'H')) {
        e.preventDefault();
        setShowHelpModal(prev => !prev);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onToggleVoice]);

  useEffect(() => {
    if (!isListening) {
      audio.stopListening();
      return;
    }

    const started = audio.startListening({
      onResult: (interim, final) => {
        setTranscript(final || interim);
      },
      onFinal: (spokenText) => {
        setTranscript(spokenText);
        processVoiceCommand(spokenText);
      },
      onError: (err) => {
        console.warn('Voice recognition error:', err);
      },
      onEnd: () => {
        // Automatically restart if user hasn't explicitly toggled off
      }
    });

    if (!started) {
      // Browser didn't support or permission denied
    }

    return () => {
      audio.stopListening();
    };
  }, [isListening]);

  const processVoiceCommand = (rawText) => {
    const text = rawText.toLowerCase().trim();
    setRecognizedCommand(text);

    if (text.includes('stop') || text.includes('quiet') || text.includes('silent') || text.includes('chup')) {
      audio.stop();
      audio.playBeep(350, 'sine', 0.1);
      return;
    }

    if (text.includes('home') || text.includes('main page')) {
      audio.speak('Navigating to Home');
      onNavigate('home');
      return;
    }

    if (text.includes('about') || text.includes('who are you') || text.includes('platform info')) {
      audio.speak('Navigating to About UniLearn');
      onNavigate('about');
      return;
    }

    if (text.includes('contact') || text.includes('support') || text.includes('help desk')) {
      audio.speak('Navigating to Contact Page');
      onNavigate('contact');
      return;
    }

    if (text.includes('assistant') || text.includes('ai') || text.includes('ask') || text.includes('question')) {
      audio.speak('Opening AI Learning Assistant');
      onNavigate('ai-assistant');
      return;
    }

    if (text.includes('diagram') || text.includes('image') || text.includes('chart') || text.includes('picture')) {
      audio.speak('Opening AI Diagram and Image Explainer');
      onNavigate('diagram-explainer');
      return;
    }

    if (text.includes('speech') || text.includes('text to speech') || text.includes('read lesson')) {
      audio.speak('Opening Text to Speech Learning Reader');
      onNavigate('text-to-speech');
      return;
    }

    if (text.includes('document') || text.includes('pdf') || text.includes('notes') || text.includes('book')) {
      audio.speak('Opening Smart Document Reader');
      onNavigate('document-reader');
      return;
    }

    if (text.includes('math') || text.includes('formula') || text.includes('equation') || text.includes('algebra')) {
      audio.speak('Opening Math and Formula Reader');
      onNavigate('math-reader');
      return;
    }

    if (text.includes('voice') || text.includes('navigation hub') || text.includes('command center')) {
      audio.speak('Opening Voice Navigation Center');
      onNavigate('voice-nav-hub');
      return;
    }

    if (text.includes('sign') || text.includes('interpreter') || text.includes('deaf') || text.includes('gesture')) {
      audio.speak('Opening Sign to Voice and Voice to Sign Interpreter');
      onNavigate('sign-interpreter');
      return;
    }

    if (text.includes('adhd') || text.includes('autism') || text.includes('neuro') || text.includes('focus')) {
      audio.speak('Opening ADHD and Autism Adaptive Hub');
      onNavigate('neurodivergent-hub');
      return;
    }

    if (text.includes('quiz') || text.includes('test') || text.includes('exam') || text.includes('questions')) {
      audio.speak('Opening Accessible Quiz');
      onNavigate('accessible-quiz');
      return;
    }

    if (text.includes('progress') || text.includes('score') || text.includes('tracker') || text.includes('report')) {
      audio.speak('Opening Learning Progress Tracker');
      onNavigate('progress-tracker');
      return;
    }

    if (text.includes('login') || text.includes('sign in') || text.includes('signup') || text.includes('register')) {
      audio.speak('Opening Login and Registration form');
      onOpenAuth();
      return;
    }

    if (text.includes('help') || text.includes('commands') || text.includes('what can i say')) {
      audio.speak('Here are voice commands: Say open assistant, open diagram, read lesson, open document, open math, start quiz, open progress, or go home.');
      setShowHelpModal(true);
      return;
    }

    // Default unrecognized
    audio.speak(`I heard: ${text}. Say help to hear all voice commands.`);
  };

  const speakCurrentStatus = () => {
    audio.speak(`Voice navigation is active. You are currently on the ${currentTab} page. Speak any command or say help.`);
  };

  return (
    <>
      {/* Floating Accessible Voice Banner / Bar */}
      <div 
        className="fixed bottom-4 right-4 z-40 max-w-md w-full px-3"
        role="region"
        aria-label="Voice Navigation Controller"
      >
        <div className={`p-4 rounded-2xl shadow-2xl border-2 transition-all ${
          isListening 
            ? 'bg-white border-[#1e3a8a] text-slate-900 shadow-blue-500/20' 
            : 'bg-[#1e3a8a] border-white text-white'
        }`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <button
                onClick={onToggleVoice}
                className={`w-12 h-12 rounded-xl flex items-center justify-center transition focus:ring-4 focus:ring-yellow-400 ${
                  isListening 
                    ? 'bg-red-600 text-white voice-listening-glow animate-pulse' 
                    : 'bg-white text-[#1e3a8a]'
                }`}
                aria-label={isListening ? "Voice navigation listening. Click to stop." : "Start Voice Navigation"}
              >
                {isListening ? <Mic className="w-6 h-6" /> : <MicOff className="w-6 h-6" />}
              </button>
              <div>
                <p className={`text-sm font-black ${isListening ? 'text-[#1e3a8a]' : 'text-white'}`}>
                  {isListening ? 'Voice Command Active' : 'Voice Navigation Ready'}
                </p>
                <p className={`text-xs ${isListening ? 'text-slate-600' : 'text-blue-200'}`}>
                  {isListening ? 'Listening... Speak a command' : 'Press Alt+V or click to speak'}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-1.5">
              <button
                onClick={() => {
                  audio.stop();
                  audio.playClick();
                }}
                className={`p-2 rounded-lg font-bold text-xs flex items-center space-x-1 border focus:ring-2 focus:ring-yellow-400 ${
                  isListening ? 'bg-red-50 text-red-700 border-red-300 hover:bg-red-100' : 'bg-blue-900 text-blue-200 border-blue-700 hover:bg-blue-800'
                }`}
                title="Stop speech (Alt+S)"
                aria-label="Stop reading voice immediately"
              >
                <VolumeX className="w-4 h-4" />
                <span className="hidden sm:inline">Stop Audio</span>
              </button>

              <button
                onClick={() => setShowHelpModal(true)}
                className={`p-2 rounded-lg text-xs font-bold border focus:ring-2 focus:ring-yellow-400 ${
                  isListening ? 'bg-slate-100 text-[#1e3a8a] border-slate-300' : 'bg-blue-900 text-yellow-300 border-blue-700'
                }`}
                title="Voice Commands Help"
                aria-label="Open voice commands guide"
              >
                <HelpCircle className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Real-time Voice Transcript Live Region */}
          {isListening && (
            <div 
              className="mt-3 pt-2.5 border-t border-slate-200 flex items-center justify-between text-xs"
              aria-live="polite"
            >
              <span className="font-semibold text-slate-500">Heard:</span>
              <span className="font-bold text-[#1e3a8a] truncate max-w-[280px]">
                {transcript || 'Say "Open Assistant", "Start Quiz", "Math"...'}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Voice Commands Help Modal */}
      {showHelpModal && (
        <div 
          className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-labelledby="voice-help-title"
          aria-modal="true"
        >
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 border-4 border-[#1e3a8a] shadow-2xl relative">
            <button
              onClick={() => setShowHelpModal(false)}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 focus:ring-4 focus:ring-yellow-400"
              aria-label="Close voice help"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center space-x-3 mb-4">
              <div className="p-3 rounded-xl bg-blue-100 text-[#1e3a8a]">
                <Navigation className="w-6 h-6" />
              </div>
              <div>
                <h3 id="voice-help-title" className="text-xl font-black text-slate-900">
                  Voice Commands Cheat Sheet
                </h3>
                <p className="text-xs text-slate-500">Speak any of these commands anytime</p>
              </div>
            </div>

            <div className="space-y-2 text-sm max-h-72 overflow-y-auto pr-1">
              <div className="p-2.5 rounded-lg bg-blue-50 border border-blue-200">
                <span className="font-bold text-[#1e3a8a]">"Open Assistant"</span>
                <p className="text-xs text-slate-600">Asks questions to AI, explains topics simply</p>
              </div>
              <div className="p-2.5 rounded-lg bg-blue-50 border border-blue-200">
                <span className="font-bold text-[#1e3a8a]">"Open Diagram" / "Explain Image"</span>
                <p className="text-xs text-slate-600">Describes cell anatomy, water cycle, charts with audio</p>
              </div>
              <div className="p-2.5 rounded-lg bg-blue-50 border border-blue-200">
                <span className="font-bold text-[#1e3a8a]">"Read Lesson" / "Text to speech"</span>
                <p className="text-xs text-slate-600">Reads educational text with play/pause and speed control</p>
              </div>
              <div className="p-2.5 rounded-lg bg-blue-50 border border-blue-200">
                <span className="font-bold text-[#1e3a8a]">"Open Document" / "Read PDF"</span>
                <p className="text-xs text-slate-600">Extracts and reads uploaded notes and textbook pages</p>
              </div>
              <div className="p-2.5 rounded-lg bg-blue-50 border border-blue-200">
                <span className="font-bold text-[#1e3a8a]">"Open Math" / "Explain Formula"</span>
                <p className="text-xs text-slate-600">Translates math notation into spoken natural language</p>
              </div>
              <div className="p-2.5 rounded-lg bg-blue-50 border border-blue-200">
                <span className="font-bold text-[#1e3a8a]">"Start Quiz"</span>
                <p className="text-xs text-slate-600">Starts interactive audio quiz with voice answers</p>
              </div>
              <div className="p-2.5 rounded-lg bg-blue-50 border border-blue-200">
                <span className="font-bold text-[#1e3a8a]">"Stop" / "Quiet"</span>
                <p className="text-xs text-slate-600">Immediately halts any audio or speech playback</p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-200 flex justify-between items-center">
              <span className="text-xs text-slate-500 font-mono">Shortcut: Alt + V</span>
              <button
                onClick={() => {
                  audio.playClick();
                  setShowHelpModal(false);
                }}
                className="bg-[#1e3a8a] text-white px-5 py-2 rounded-lg font-bold text-sm hover:bg-blue-800 focus:ring-4 focus:ring-yellow-400"
              >
                Got It
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
