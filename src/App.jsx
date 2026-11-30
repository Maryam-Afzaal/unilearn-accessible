import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import VoiceNavIndicator from './components/VoiceNavIndicator';
import AIVoiceCoPilot from './components/AIVoiceCoPilot';
import AuthModal from './pages/AuthModal';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';

// Feature Pages
import AILearningAssistant from './pages/features/AILearningAssistant';
import AIDiagramExplainer from './pages/features/AIDiagramExplainer';
import TextToSpeechReader from './pages/features/TextToSpeechReader';
import SmartDocumentReader from './pages/features/SmartDocumentReader';
import MathFormulaReader from './pages/features/MathFormulaReader';
import SignInterpreter from './pages/features/SignInterpreter';
import NeurodivergentHub from './pages/features/NeurodivergentHub';
import VoiceNavigationHub from './pages/features/VoiceNavigationHub';
import AccessibleQuiz from './pages/features/AccessibleQuiz';
import ProgressTracker from './pages/features/ProgressTracker';

import { audio } from './services/audioService';
import { Volume2, ShieldCheck, Heart, Keyboard, Headphones } from 'lucide-react';

export default function App() {
  const [currentTab, setCurrentTab] = useState('home');
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState({
    name: 'Ali Raza',
    email: 'ali.student@unilearn.edu',
    role: 'blind_student'
  });
  const [isVoiceListening, setIsVoiceListening] = useState(false);
  const [soundMuted, setSoundMuted] = useState(false);
  const [liveAnnouncement, setLiveAnnouncement] = useState('');

  // Audio welcome on initial mount
  useEffect(() => {
    // Announce page title to screen readers
    setLiveAnnouncement('UniLearn Accessible Platform Loaded. Press Alt plus V for Voice Navigation.');
  }, []);

  const toggleGlobalVoice = () => {
    if (isVoiceListening) {
      audio.stopListening();
      setIsVoiceListening(false);
      audio.playMicStop();
      audio.speak('Voice navigation deactivated.');
    } else {
      setIsVoiceListening(true);
      audio.playMicStart();
      audio.speak('Voice navigation active. Speak a command or say help.');
    }
  };

  const toggleSound = () => {
    const nextState = !soundMuted;
    setSoundMuted(nextState);
    audio.soundEffectsEnabled = !nextState;
    if (!nextState) {
      audio.playChime();
    }
  };

  const handleNavigate = (tabId) => {
    setCurrentTab(tabId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogout = () => {
    audio.playClick();
    setCurrentUser(null);
    audio.speak('Logged out successfully.');
  };

  // Render current active view
  const renderCurrentView = () => {
    switch (currentTab) {
      case 'home':
        return (
          <Home 
            onNavigate={handleNavigate} 
            onOpenAuth={() => setAuthModalOpen(true)}
            onToggleVoice={toggleGlobalVoice}
            isVoiceListening={isVoiceListening}
          />
        );
      case 'about':
        return (
          <About 
            onNavigate={handleNavigate} 
            onOpenAuth={() => setAuthModalOpen(true)} 
            onToggleVoice={toggleGlobalVoice} 
          />
        );
      case 'contact':
        return (
          <Contact 
            onNavigate={handleNavigate} 
            onOpenAuth={() => setAuthModalOpen(true)} 
          />
        );
      case 'ai-assistant':
        return (
          <AILearningAssistant 
            onNavigate={handleNavigate} 
            onToggleVoice={toggleGlobalVoice} 
            isVoiceListening={isVoiceListening} 
          />
        );
      case 'diagram-explainer':
        return (
          <AIDiagramExplainer 
            onNavigate={handleNavigate} 
            onToggleVoice={toggleGlobalVoice} 
            isVoiceListening={isVoiceListening} 
          />
        );
      case 'text-to-speech':
        return (
          <TextToSpeechReader 
            onNavigate={handleNavigate} 
            onToggleVoice={toggleGlobalVoice} 
            isVoiceListening={isVoiceListening} 
          />
        );
      case 'document-reader':
        return (
          <SmartDocumentReader 
            onNavigate={handleNavigate} 
            onToggleVoice={toggleGlobalVoice} 
            isVoiceListening={isVoiceListening} 
          />
        );
      case 'math-reader':
        return (
          <MathFormulaReader 
            onNavigate={handleNavigate} 
            onToggleVoice={toggleGlobalVoice} 
            isVoiceListening={isVoiceListening} 
          />
        );
      case 'sign-interpreter':
        return (
          <SignInterpreter 
            onNavigate={handleNavigate} 
            onToggleVoice={toggleGlobalVoice} 
            isVoiceListening={isVoiceListening} 
          />
        );
      case 'neurodivergent-hub':
        return (
          <NeurodivergentHub 
            onNavigate={handleNavigate} 
            onToggleVoice={toggleGlobalVoice} 
            isVoiceListening={isVoiceListening} 
          />
        );
      case 'voice-nav-hub':
        return (
          <VoiceNavigationHub 
            onNavigate={handleNavigate}
            isVoiceListening={isVoiceListening}
            onToggleVoice={toggleGlobalVoice}
          />
        );
      case 'accessible-quiz':
        return (
          <AccessibleQuiz 
            onNavigate={handleNavigate} 
            onToggleVoice={toggleGlobalVoice} 
            isVoiceListening={isVoiceListening} 
          />
        );
      case 'progress-tracker':
        return (
          <ProgressTracker 
            currentUser={currentUser}
            onNavigate={handleNavigate}
            onToggleVoice={toggleGlobalVoice}
            isVoiceListening={isVoiceListening}
          />
        );
      default:
        return <Home onNavigate={handleNavigate} onOpenAuth={() => setAuthModalOpen(true)} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 font-sans selection:bg-blue-100 selection:text-[#1e3a8a]">
      
      {/* Screen Reader Live Region for Dynamic Announcements */}
      <div 
        role="status" 
        aria-live="polite" 
        className="sr-only"
      >
        {liveAnnouncement}
      </div>

      {/* Royal Blue Matte Navbar */}
      <Navbar 
        currentTab={currentTab} 
        setCurrentTab={handleNavigate}
        onOpenAuth={() => setAuthModalOpen(true)}
        currentUser={currentUser}
        onLogout={handleLogout}
        isVoiceListening={isVoiceListening}
        toggleGlobalVoice={toggleGlobalVoice}
        soundMuted={soundMuted}
        toggleSound={toggleSound}
      />

      {/* Main Page Content - Clean White Background */}
      <main id="main-content" className="flex-1 w-full pb-20 focus:outline-none" tabIndex="-1">
        {renderCurrentView()}
      </main>

      {/* Floating Global Voice Controller */}
      <VoiceNavIndicator 
        isListening={isVoiceListening}
        onToggleVoice={toggleGlobalVoice}
        onNavigate={handleNavigate}
        onOpenAuth={() => setAuthModalOpen(true)}
        currentTab={currentTab}
      />

      {/* AI Voice Audio Guide & GPS Co-Pilot for Blind Students */}
      <AIVoiceCoPilot
        currentTab={currentTab}
        onNavigate={handleNavigate}
      />

      {/* Auth Modal (2 Small Containers Side by Side) */}
      <AuthModal 
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onLoginSuccess={(user) => setCurrentUser(user)}
      />

      {/* Accessible Footer with High Contrast and Audio Accessibility Info */}
      <footer className="bg-slate-900 text-white border-t-4 border-[#1e3a8a] py-12 px-4 sm:px-6 lg:px-8 mt-auto">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center space-x-2 text-white">
              <div className="w-9 h-9 rounded-lg bg-[#1e3a8a] flex items-center justify-center text-yellow-300">
                <Volume2 className="w-5 h-5" />
              </div>
              <span className="text-xl font-black">
                Uni<span className="text-yellow-400">Learn</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Accessible digital education designed specifically for blind and visually impaired students. Voice navigation, audio spatial diagrams, and spoken mathematics.
            </p>
            <div className="flex items-center space-x-2 text-xs text-yellow-300 font-bold">
              <ShieldCheck className="w-4 h-4" />
              <span>WCAG 2.1 AAA Compliant</span>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-blue-300 mb-3">
              Platform Navigation
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li>
                <button onClick={() => handleNavigate('home')} className="hover:text-yellow-300 transition">
                  Home Page
                </button>
              </li>
              <li>
                <button onClick={() => handleNavigate('about')} className="hover:text-yellow-300 transition">
                  About UniLearn
                </button>
              </li>
              <li>
                <button onClick={() => handleNavigate('contact')} className="hover:text-yellow-300 transition">
                  Contact & Support
                </button>
              </li>
              <li>
                <button onClick={() => setAuthModalOpen(true)} className="hover:text-yellow-300 transition">
                  Student Login / Signup
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-blue-300 mb-3">
              Core Accessible Tools
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li>
                <button onClick={() => handleNavigate('ai-assistant')} className="hover:text-yellow-300 transition">
                  1. AI Learning Assistant
                </button>
              </li>
              <li>
                <button onClick={() => handleNavigate('diagram-explainer')} className="hover:text-yellow-300 transition">
                  2. AI Diagram Explainer
                </button>
              </li>
              <li>
                <button onClick={() => handleNavigate('text-to-speech')} className="hover:text-yellow-300 transition">
                  3. Text-to-Speech Reader
                </button>
              </li>
              <li>
                <button onClick={() => handleNavigate('document-reader')} className="hover:text-yellow-300 transition">
                  4. Smart Document Reader
                </button>
              </li>
              <li>
                <button onClick={() => handleNavigate('math-reader')} className="hover:text-yellow-300 transition">
                  5. Math & Formula Reader
                </button>
              </li>
              <li>
                <button onClick={() => handleNavigate('sign-interpreter')} className="hover:text-yellow-300 transition">
                  6. Sign Language Interpreter 🎙️
                </button>
              </li>
              <li>
                <button onClick={() => handleNavigate('neurodivergent-hub')} className="hover:text-yellow-300 transition">
                  7. ADHD & Autism Adaptive Hub 🧠
                </button>
              </li>
              <li>
                <button onClick={() => handleNavigate('accessible-quiz')} className="hover:text-yellow-300 transition">
                  9. Accessible Audio Quizzes
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-blue-300">
              Keyboard Accessibility
            </h4>
            <div className="space-y-2 text-xs text-slate-400">
              <p><strong className="text-white">Alt + V:</strong> Toggle Voice Navigation</p>
              <p><strong className="text-white">Alt + S:</strong> Stop Audio Playback</p>
              <p><strong className="text-white">Tab:</strong> Navigate focusable elements</p>
            </div>
            <div className="pt-2">
              <button
                onClick={() => {
                  audio.playChime();
                  audio.speak('UniLearn platform version 1.0. Designed for inclusive digital education for the visually impaired.');
                }}
                className="text-xs bg-slate-800 hover:bg-slate-700 text-blue-200 px-3 py-1.5 rounded-lg border border-slate-700 flex items-center space-x-1.5"
              >
                <Headphones className="w-3.5 h-3.5 text-yellow-300" />
                <span>Listen to Footer Summary</span>
              </button>
            </div>
          </div>

        </div>

        <div className="max-w-7xl mx-auto mt-8 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-2">
          <p>© 2026 UniLearn Accessible Education. Built with empathy for blind students.</p>
          <p className="flex items-center space-x-1">
            <span>Powered by Natural Speech Synthesis & Web Audio API</span>
          </p>
        </div>
      </footer>

    </div>
  );
}
