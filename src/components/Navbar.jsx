import React, { useState, useRef, useEffect } from 'react';
import { 
  Volume2, 
  Mic, 
  ChevronDown, 
  BookOpen, 
  Image as ImageIcon, 
  Headphones, 
  FileText, 
  Compass, 
  HelpCircle, 
  TrendingUp, 
  Menu, 
  X, 
  User, 
  Home as HomeIcon, 
  Info, 
  PhoneCall,
  VolumeX,
  Sparkles,
  Hand,
  Brain
} from 'lucide-react';
import { audio } from '../services/audioService';

export default function Navbar({ 
  currentTab, 
  setCurrentTab, 
  onOpenAuth, 
  currentUser, 
  onLogout, 
  isVoiceListening, 
  toggleGlobalVoice,
  soundMuted,
  toggleSound
}) {
  const [featuresDropdownOpen, setFeaturesDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef(null);
  const dropdownButtonRef = useRef(null);

  // Close dropdown on click outside or escape key
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setFeaturesDropdownOpen(false);
      }
    }
    function handleKeyDown(e) {
      if (e.key === 'Escape' && featuresDropdownOpen) {
        setFeaturesDropdownOpen(false);
        if (dropdownButtonRef.current) {
          dropdownButtonRef.current.focus();
        }
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [featuresDropdownOpen]);

  const featureItems = [
    { id: 'ai-assistant', label: '1. AI Learning Assistant', icon: Sparkles, desc: 'Voice Q&A & step-by-step simple explanations' },
    { id: 'diagram-explainer', label: '2. AI Diagram Explainer', icon: ImageIcon, desc: 'Audio breakdown of labels, positions & charts' },
    { id: 'text-to-speech', label: '3. Text-to-Speech Learning', icon: Headphones, desc: 'Listen to lessons with speed & repeat controls' },
    { id: 'document-reader', label: '4. Smart Document Reader', icon: FileText, desc: 'Extract & listen to PDFs, notes & books' },
    { id: 'math-reader', label: '5. Math & Formula Reader', icon: BookOpen, desc: 'Spoken equation translator & step-by-step solver' },
    { id: 'sign-interpreter', label: '6. Sign-to-Voice & Voice-to-Sign', icon: Hand, desc: 'Deaf & mute gesture interpreter with webcam AI' },
    { id: 'neurodivergent-hub', label: '7. ADHD & Autism Adaptive Hub', icon: Brain, desc: 'Focus timer, text chunking & social stories' },
    { id: 'voice-nav-hub', label: '8. Voice Navigation Center', icon: Compass, desc: 'Hands-free voice control guide & tester' },
    { id: 'accessible-quiz', label: '9. Accessible Quizzes', icon: HelpCircle, desc: 'Audio-first quizzes with keyboard/voice answers' },
    { id: 'progress-tracker', label: '10. Learning Progress Tracker', icon: TrendingUp, desc: 'Audio performance stats & recommendations' },
  ];

  const handleNavClick = (tabId, tabName) => {
    setCurrentTab(tabId);
    setFeaturesDropdownOpen(false);
    setMobileMenuOpen(false);
    try {
      if (audio && typeof audio.playClick === 'function') audio.playClick();
      if (audio && typeof audio.speak === 'function') audio.speak(`Switched to ${tabName}`);
    } catch (e) {
      console.warn(e);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-[#1e3a8a] text-white shadow-md border-b-2 border-[#172554]">
      {/* Skip to Content Link for Screen Readers */}
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-4 focus:z-50 focus:bg-white focus:text-[#1e3a8a] focus:px-4 focus:py-2 focus:rounded-md focus:shadow-xl focus:font-bold focus:outline focus:outline-4 focus:outline-yellow-400"
      >
        Skip to main content
      </a>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo / Brand Name */}
          <div className="flex items-center space-x-3">
            <button
              onClick={() => handleNavClick('home', 'Home page')}
              className="flex items-center space-x-3 text-left focus:outline-none focus:ring-4 focus:ring-yellow-400 rounded-lg p-1 transition"
              aria-label="UniLearn Accessible Education Platform, Go to Home Page"
            >
              <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-[#1e3a8a] shadow-sm font-black text-2xl border-2 border-blue-200">
                <Volume2 className="w-7 h-7 stroke-[2.5]" aria-hidden="true" />
              </div>
              <div>
                <span className="text-2xl font-black tracking-tight text-white block leading-none">
                  Uni<span className="text-yellow-300">Learn</span>
                </span>
                <span className="text-xs font-semibold tracking-wider text-blue-200 block uppercase mt-1">
                  Voice-First Learning for the Blind
                </span>
              </div>
            </button>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2" aria-label="Main Navigation">
            {/* Home */}
            <button
              onClick={() => handleNavClick('home', 'Home')}
              className={`px-3 py-2 rounded-lg text-base font-semibold transition flex items-center space-x-2 focus:ring-4 focus:ring-yellow-400 ${
                currentTab === 'home' 
                  ? 'bg-blue-900 text-yellow-300 font-bold border border-blue-400' 
                  : 'text-white hover:bg-blue-800'
              }`}
              aria-current={currentTab === 'home' ? 'page' : undefined}
            >
              <HomeIcon className="w-4 h-4" aria-hidden="true" />
              <span>Home</span>
            </button>

            {/* About */}
            <button
              onClick={() => handleNavClick('about', 'About Us')}
              className={`px-3 py-2 rounded-lg text-base font-semibold transition flex items-center space-x-2 focus:ring-4 focus:ring-yellow-400 ${
                currentTab === 'about' 
                  ? 'bg-blue-900 text-yellow-300 font-bold border border-blue-400' 
                  : 'text-white hover:bg-blue-800'
              }`}
              aria-current={currentTab === 'about' ? 'page' : undefined}
            >
              <Info className="w-4 h-4" aria-hidden="true" />
              <span>About</span>
            </button>

            {/* Features Dropdown Menu */}
            <div className="relative" ref={dropdownRef}>
              <button
                ref={dropdownButtonRef}
                type="button"
                onClick={() => {
                  audio.playClick();
                  setFeaturesDropdownOpen(!featuresDropdownOpen);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowDown') {
                    setFeaturesDropdownOpen(true);
                  }
                }}
                className={`px-3 py-2 rounded-lg text-base font-semibold transition flex items-center space-x-1.5 focus:ring-4 focus:ring-yellow-400 ${
                  featuresDropdownOpen || featureItems.some(f => f.id === currentTab)
                    ? 'bg-blue-900 text-yellow-300 border border-blue-400' 
                    : 'text-white hover:bg-blue-800'
                }`}
                aria-expanded={featuresDropdownOpen}
                aria-haspopup="true"
                aria-label="Features Dropdown Menu with 8 accessible learning tools"
              >
                <span>Features</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${featuresDropdownOpen ? 'rotate-180 text-yellow-300' : ''}`} aria-hidden="true" />
              </button>

              {/* Dropdown Popover */}
              {featuresDropdownOpen && (
                <div 
                  className="absolute left-0 mt-2 w-80 bg-white rounded-xl shadow-2xl border-2 border-blue-200 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150 focus:outline-none"
                  role="menu"
                  aria-label="Features Submenu"
                >
                  <div className="px-4 py-2 bg-slate-50 border-b border-slate-200 mb-1">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#1e3a8a]">
                      All 8 Accessible Learning Features
                    </p>
                  </div>
                  {featureItems.map((item, idx) => {
                    const Icon = item.icon;
                    const isActive = currentTab === item.id;
                    return (
                      <button
                        key={item.id}
                        role="menuitem"
                        onClick={() => handleNavClick(item.id, item.label)}
                        className={`w-full text-left px-4 py-3 flex items-start space-x-3 transition group focus:bg-blue-50 focus:outline-none ${
                          isActive ? 'bg-blue-50 border-l-4 border-[#1e3a8a]' : 'hover:bg-slate-50'
                        }`}
                        aria-label={`${item.label}: ${item.desc}`}
                      >
                        <div className={`p-2 rounded-lg mt-0.5 ${isActive ? 'bg-[#1e3a8a] text-white' : 'bg-blue-100 text-[#1e3a8a] group-hover:bg-[#1e3a8a] group-hover:text-white'}`}>
                          <Icon className="w-4 h-4" aria-hidden="true" />
                        </div>
                        <div className="flex-1">
                          <p className={`text-sm font-bold ${isActive ? 'text-[#1e3a8a]' : 'text-slate-900 group-hover:text-[#1e3a8a]'}`}>
                            {item.label}
                          </p>
                          <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">
                            {item.desc}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Contact */}
            <button
              onClick={() => handleNavClick('contact', 'Contact Us')}
              className={`px-3 py-2 rounded-lg text-base font-semibold transition flex items-center space-x-2 focus:ring-4 focus:ring-yellow-400 ${
                currentTab === 'contact' 
                  ? 'bg-blue-900 text-yellow-300 font-bold border border-blue-400' 
                  : 'text-white hover:bg-blue-800'
              }`}
              aria-current={currentTab === 'contact' ? 'page' : undefined}
            >
              <PhoneCall className="w-4 h-4" aria-hidden="true" />
              <span>Contact</span>
            </button>
          </nav>

          {/* Action Buttons: Voice Control, Sound Toggle & Login/Signup */}
          <div className="hidden md:flex items-center space-x-3">
            {/* Sound Effects Toggle */}
            <button
              onClick={() => {
                toggleSound();
                audio.playClick();
              }}
              className="p-2.5 rounded-lg bg-blue-900 hover:bg-blue-800 text-blue-100 border border-blue-700 focus:ring-4 focus:ring-yellow-400 transition"
              title={soundMuted ? "Enable Sound Cues" : "Mute Sound Cues"}
              aria-label={soundMuted ? "Sound cues are muted. Press to enable." : "Sound cues enabled. Press to mute."}
            >
              {soundMuted ? <VolumeX className="w-5 h-5 text-red-300" /> : <Volume2 className="w-5 h-5 text-yellow-300" />}
            </button>

            {/* Voice Command Button */}
            <button
              onClick={() => {
                audio.playClick();
                toggleGlobalVoice();
              }}
              className={`px-4 py-2.5 rounded-lg font-bold text-sm flex items-center space-x-2 transition border-2 shadow-sm focus:ring-4 focus:ring-yellow-400 ${
                isVoiceListening 
                  ? 'bg-red-600 text-white border-white voice-listening-glow animate-pulse' 
                  : 'bg-blue-900 text-white hover:bg-blue-800 border-blue-400'
              }`}
              aria-pressed={isVoiceListening}
              aria-label={isVoiceListening ? "Microphone listening for voice navigation. Click to pause." : "Start Voice Navigation. Say voice commands."}
            >
              <Mic className={`w-4 h-4 ${isVoiceListening ? 'text-white animate-bounce' : 'text-yellow-300'}`} aria-hidden="true" />
              <span>{isVoiceListening ? 'Listening...' : 'Voice Command'}</span>
              <span className="text-[10px] bg-blue-950 text-blue-200 px-1.5 py-0.5 rounded uppercase font-mono">Alt+V</span>
            </button>

            {/* Login / Signup Button */}
            {currentUser ? (
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => handleNavClick('progress-tracker', 'Student Profile')}
                  className="flex items-center space-x-2 bg-blue-900 hover:bg-blue-800 text-white px-3.5 py-2 rounded-lg border border-blue-400 focus:ring-4 focus:ring-yellow-400 font-semibold text-sm"
                  aria-label={`Student Profile: ${currentUser.name}`}
                >
                  <User className="w-4 h-4 text-yellow-300" />
                  <span className="max-w-[120px] truncate">{currentUser.name}</span>
                </button>
                <button
                  onClick={onLogout}
                  className="text-xs bg-red-900/60 hover:bg-red-800 text-white px-2.5 py-2 rounded-lg border border-red-500 focus:ring-2 focus:ring-yellow-400 font-medium"
                  aria-label="Log out of account"
                >
                  Logout
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  audio.playClick();
                  onOpenAuth();
                }}
                className="bg-white hover:bg-slate-100 text-[#1e3a8a] font-bold px-4 py-2.5 rounded-lg border-2 border-white shadow-sm transition flex items-center space-x-2 focus:ring-4 focus:ring-yellow-400"
                aria-label="Open Login and Sign Up dialog"
              >
                <User className="w-4 h-4 text-[#1e3a8a]" aria-hidden="true" />
                <span>Login / Sign Up</span>
              </button>
            )}
          </div>

          {/* Mobile Menu Hamburger */}
          <div className="flex md:hidden items-center space-x-2">
            <button
              onClick={() => {
                audio.playClick();
                toggleGlobalVoice();
              }}
              className={`p-2 rounded-lg ${isVoiceListening ? 'bg-red-600 text-white animate-pulse' : 'bg-blue-900 text-yellow-300'}`}
              aria-label="Toggle voice navigation"
            >
              <Mic className="w-5 h-5" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-blue-900 text-white hover:bg-blue-800 focus:ring-4 focus:ring-yellow-400"
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-blue-950 border-t border-blue-800 px-4 pt-3 pb-6 space-y-3">
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => handleNavClick('home', 'Home')}
              className="p-3 text-left font-bold rounded-lg bg-blue-900 text-white hover:bg-blue-800"
            >
              Home
            </button>
            <button
              onClick={() => handleNavClick('about', 'About')}
              className="p-3 text-left font-bold rounded-lg bg-blue-900 text-white hover:bg-blue-800"
            >
              About
            </button>
            <button
              onClick={() => handleNavClick('contact', 'Contact')}
              className="p-3 text-left font-bold rounded-lg bg-blue-900 text-white hover:bg-blue-800"
            >
              Contact
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAuth();
              }}
              className="p-3 text-left font-bold rounded-lg bg-yellow-400 text-blue-950 hover:bg-yellow-300"
            >
              {currentUser ? 'My Profile' : 'Login / Sign Up'}
            </button>
          </div>

          <div className="pt-2 border-t border-blue-800">
            <p className="text-xs uppercase tracking-wider text-blue-300 font-bold mb-2">
              All 8 Features:
            </p>
            <div className="space-y-1">
              {featureItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id, item.label)}
                  className={`w-full text-left p-2.5 rounded-lg text-sm flex items-center space-x-2.5 ${
                    currentTab === item.id ? 'bg-blue-800 text-yellow-300 font-bold' : 'text-blue-100 hover:bg-blue-900'
                  }`}
                >
                  <item.icon className="w-4 h-4 text-blue-300" />
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
