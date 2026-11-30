import React, { useState } from 'react';
import { 
  Sparkles, 
  Image as ImageIcon, 
  Headphones, 
  FileText, 
  BookOpen, 
  Compass, 
  HelpCircle, 
  TrendingUp, 
  Volume2, 
  Mic, 
  ArrowRight, 
  ShieldCheck, 
  CheckCircle,
  Play,
  User,
  Info,
  PhoneCall,
  Hand,
  Brain,
  Zap
} from 'lucide-react';
import { audio } from '../services/audioService';

export default function Home({ onNavigate, onOpenAuth, onToggleVoice, isVoiceListening }) {
  const [filterCategory, setFilterCategory] = useState('all');
  const handlePlayIntroduction = () => {
    audio.playChime();
    const introText = "Welcome to UniLearn, the voice-first learning platform built specifically for blind and visually impaired students. Here, you can ask questions with your voice, listen to step-by-step diagram descriptions, translate math formulas into spoken language, upload inaccessible documents for OCR reading, and take audio quizzes. Say Open Assistant, or press Alt plus V to begin.";
    audio.speak(introText);
  };

  const handleCardClick = (tabId, title) => {
    // Navigate immediately to ensure page always opens
    if (onNavigate) {
      onNavigate(tabId);
    }
    // Safely trigger audio cues
    try {
      if (audio && typeof audio.playClick === 'function') {
        audio.playClick();
      }
      if (audio && typeof audio.speak === 'function') {
        audio.speak(`Opening ${title}`);
      }
    } catch (err) {
      console.warn('Audio feedback failed:', err);
    }
  };

  const featureCards = [
    {
      id: 'ai-assistant',
      title: '1. AI Learning Assistant',
      desc: 'Ask questions with your voice or text. Get simple explanations, analogies, and step-by-step voice guidance.',
      icon: Sparkles,
      tag: 'Voice & Text Q&A',
      category: ['blind', 'adhd', 'autism']
    },
    {
      id: 'diagram-explainer',
      title: '2. AI Diagram Explainer',
      desc: 'Upload charts, maps, or cell diagrams. AI translates visual spatial layouts into clear directional audio.',
      icon: ImageIcon,
      tag: 'Spatial Audio',
      category: ['blind']
    },
    {
      id: 'text-to-speech',
      title: '3. Text-to-Speech Learning',
      desc: 'Natural voice lessons with synchronized word highlighting, repeat controls, and variable playback speeds.',
      icon: Headphones,
      tag: 'Audio Lessons',
      category: ['blind', 'adhd']
    },
    {
      id: 'document-reader',
      title: '4. Smart Document Reader',
      desc: 'Upload PDFs, notes, or scanned books. OCR extracts logical text and reads it in natural reading order.',
      icon: FileText,
      tag: 'Accessible OCR',
      category: ['blind', 'adhd']
    },
    {
      id: 'math-reader',
      title: '5. Math & Formula Reader',
      desc: 'Converts mathematical equations into spoken words and solves complex algebraic problems step-by-step.',
      icon: BookOpen,
      tag: 'Spoken Math',
      category: ['blind']
    },
    {
      id: 'sign-interpreter',
      title: '6. Sign-to-Voice & Voice-to-Sign Interpreter',
      desc: 'Converts live teacher speech into animated sign language, and camera hand gestures into spoken voice and subtitles.',
      icon: Hand,
      tag: 'Deaf & Mute AI',
      category: ['deaf']
    },
    {
      id: 'neurodivergent-hub',
      title: '7. ADHD & Autism Adaptive Engine',
      desc: 'Hyper-focus Pomodoro timer, textbook micro-chunker, sensory breathing tool, and predictable social story guides.',
      icon: Brain,
      tag: 'Neurodivergent Suite',
      category: ['adhd', 'autism']
    },
    {
      id: 'voice-nav-hub',
      title: '8. Voice Navigation Center',
      desc: 'Navigate every page hands-free using intuitive voice commands. Full screen-reader key support.',
      icon: Compass,
      tag: 'Hands-Free',
      category: ['blind']
    },
    {
      id: 'accessible-quiz',
      title: '9. Accessible Audio Quizzes',
      desc: 'Quizzes read aloud with instant audio feedback. Answer via voice or number keys 1 through 4.',
      icon: HelpCircle,
      tag: 'Audio Testing',
      category: ['blind', 'adhd']
    },
    {
      id: 'progress-tracker',
      title: '10. Learning Progress Tracker',
      desc: 'Tracks completed lessons and scores. Speaks personalized study recommendations aloud.',
      icon: TrendingUp,
      tag: 'Voice Analytics',
      category: ['blind', 'deaf', 'adhd', 'autism']
    }
  ];

  const filteredFeatures = filterCategory === 'all' 
    ? featureCards 
    : featureCards.filter(f => f.category.includes(filterCategory));

  return (
    <div className="space-y-16 py-8">
      
      {/* Hero Section */}
      <section 
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        aria-labelledby="hero-title"
      >
        <div className="bg-white rounded-3xl border-4 border-[#1e3a8a] p-8 sm:p-12 lg:p-16 shadow-xl relative overflow-hidden">
          
          {/* Subtle Accessible Watermark */}
          <div className="absolute right-0 bottom-0 opacity-5 pointer-events-none p-12">
            <Volume2 className="w-96 h-96 text-[#1e3a8a]" />
          </div>

          <div className="max-w-3xl space-y-6 relative z-10">
            {/* Audio Introduction Badge */}
            <div className="inline-flex items-center space-x-2 bg-blue-50 border-2 border-blue-200 text-[#1e3a8a] px-3.5 py-1.5 rounded-full text-xs font-black uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4 text-[#1e3a8a]" />
              <span>Built for Blind & Visually Impaired Students</span>
            </div>

            <h1 id="hero-title" className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.1]">
              Study Independently with <span className="text-[#1e3a8a] underline decoration-yellow-400 decoration-4">Voice-First</span> AI.
            </h1>

            <p className="text-lg sm:text-xl text-slate-700 font-medium leading-relaxed">
              No sighted assistance required. UniLearn reads textbook diagrams as spatial audio, translates complex math formulas into spoken language, and lets you navigate the entire platform using natural voice commands.
            </p>

            {/* Hero Action Buttons */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <button
                onClick={() => {
                  audio.playClick();
                  onToggleVoice();
                }}
                className={`px-7 py-4 rounded-xl font-black text-base flex items-center space-x-3 transition shadow-lg focus:ring-4 focus:ring-yellow-400 ${
                  isVoiceListening 
                    ? 'bg-red-600 text-white voice-listening-glow animate-pulse' 
                    : 'bg-[#1e3a8a] hover:bg-blue-800 text-white border-2 border-[#1e3a8a]'
                }`}
                aria-label={isVoiceListening ? "Voice command active. Click to pause." : "Start Voice Navigation. Say voice commands."}
              >
                <Mic className="w-6 h-6" />
                <span>{isVoiceListening ? 'Listening... Speak Command' : 'Start Voice Navigation'}</span>
              </button>

              <button
                onClick={handlePlayIntroduction}
                className="bg-white hover:bg-slate-50 text-[#1e3a8a] font-black px-6 py-4 rounded-xl border-2 border-[#1e3a8a] transition shadow flex items-center space-x-2 text-base focus:ring-4 focus:ring-yellow-400"
                aria-label="Listen to audio overview of UniLearn platform"
              >
                <Play className="w-5 h-5 text-[#1e3a8a]" />
                <span>Listen to Introduction</span>
              </button>

              <button
                onClick={() => handleCardClick('ai-assistant', 'AI Learning Assistant')}
                className="bg-blue-50 hover:bg-blue-100 text-[#1e3a8a] font-black px-6 py-4 rounded-xl border-2 border-blue-300 transition flex items-center space-x-2 text-base focus:ring-4 focus:ring-yellow-400 shadow-sm"
                aria-label="Ask questions to the AI Learning Assistant"
              >
                <Sparkles className="w-5 h-5 text-[#1e3a8a]" />
                <span>Ask AI Assistant</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <button
                onClick={() => {
                  audio.playClick();
                  onOpenAuth();
                }}
                className="bg-yellow-400 hover:bg-yellow-300 text-blue-950 font-black px-6 py-4 rounded-xl border-2 border-yellow-500 transition flex items-center space-x-2 text-base focus:ring-4 focus:ring-yellow-400 shadow-sm"
                aria-label="Open student login or signup form"
              >
                <User className="w-5 h-5 text-blue-950" />
                <span>Login / Register</span>
              </button>
            </div>

            {/* Quick Navigation Pills */}
            <div className="pt-2 flex flex-wrap items-center gap-3 text-xs font-bold">
              <span className="text-slate-500 uppercase tracking-wider">Quick Links:</span>
              <button
                onClick={() => handleCardClick('about', 'About UniLearn')}
                className="bg-slate-100 hover:bg-blue-100 text-slate-800 hover:text-[#1e3a8a] px-3 py-1.5 rounded-lg border border-slate-300 transition flex items-center space-x-1 focus:ring-2 focus:ring-yellow-400"
              >
                <Info className="w-3.5 h-3.5" />
                <span>About Platform</span>
              </button>
              <button
                onClick={() => handleCardClick('contact', 'Contact Support')}
                className="bg-slate-100 hover:bg-blue-100 text-slate-800 hover:text-[#1e3a8a] px-3 py-1.5 rounded-lg border border-slate-300 transition flex items-center space-x-1 focus:ring-2 focus:ring-yellow-400"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>Contact & Support</span>
              </button>
              <span className="bg-slate-100 border border-slate-300 px-2 py-1 rounded font-mono text-slate-800">
                Alt + V: Voice
              </span>
              <span className="bg-slate-100 border border-slate-300 px-2 py-1 rounded font-mono text-slate-800">
                Alt + S: Stop Audio
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 10 Core Adaptive Features Grid with Disability Profile Filters */}
      <section 
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8"
        aria-labelledby="features-section-title"
      >
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-[#1e3a8a] bg-blue-50 px-3 py-1 rounded-md border border-blue-200">
            AdaptIQ Universal Accessibility Engine
          </span>
          <h2 id="features-section-title" className="text-3xl sm:text-4xl font-black text-slate-900">
            Explore All 10 Adaptive Learning Tools
          </h2>
          <p className="text-slate-600 text-base">
            Engineered for blind, deaf, ADHD, and autistic learners. Filter by student needs or explore all tools. Tap any card to open.
          </p>

          {/* Disability Profile Filter Pills */}
          <div className="pt-3 flex flex-wrap justify-center gap-2">
            {[
              { id: 'all', label: '🌐 All Tools (10)' },
              { id: 'blind', label: '👁️ Blind & Low Vision' },
              { id: 'deaf', label: '👂 Deaf & Hard of Hearing' },
              { id: 'adhd', label: '🧠 ADHD Focus' },
              { id: 'autism', label: '🧩 Autism Spectrum' },
            ].map(f => (
              <button
                key={f.id}
                onClick={() => {
                  setFilterCategory(f.id);
                  audio.playClick();
                  audio.speak(`Filtered to ${f.label}`);
                }}
                className={`text-xs px-3.5 py-2 rounded-xl font-bold transition focus:ring-4 focus:ring-yellow-400 ${
                  filterCategory === f.id
                    ? 'bg-[#1e3a8a] text-white shadow-md'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-300'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredFeatures.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.id}
                role="button"
                tabIndex={0}
                onClick={() => handleCardClick(feat.id, feat.title)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleCardClick(feat.id, feat.title);
                  }
                }}
                className="bg-white rounded-2xl border-2 border-slate-300 hover:border-[#1e3a8a] p-6 shadow-sm hover:shadow-2xl transition-all flex flex-col justify-between group cursor-pointer text-left focus:outline-none focus:ring-4 focus:ring-yellow-400 hover:scale-[1.02]"
                aria-label={`Open Feature: ${feat.title}. Description: ${feat.desc}`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-100 text-[#1e3a8a] flex items-center justify-center group-hover:bg-[#1e3a8a] group-hover:text-white transition shadow-sm">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-bold text-[#1e3a8a] bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                      {feat.tag}
                    </span>
                  </div>

                  <h3 className="text-lg font-black text-slate-900 group-hover:text-[#1e3a8a] transition mb-2">
                    {feat.title}
                  </h3>

                  <p className="text-slate-600 text-sm leading-relaxed mb-6">
                    {feat.desc}
                  </p>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCardClick(feat.id, feat.title);
                    }}
                    className="w-full bg-[#1e3a8a] hover:bg-blue-800 text-white font-bold py-2.5 px-4 rounded-xl text-sm transition flex items-center justify-center space-x-2 border border-[#1e3a8a] shadow-sm focus:ring-4 focus:ring-yellow-400"
                    aria-label={`Open ${feat.title}`}
                  >
                    <span>Open Feature</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Why Blind Students Succeed with UniLearn Section - With Functional Action Buttons */}
      <section className="bg-blue-50/70 border-y-2 border-blue-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl">
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900">
              Why Blind Students Succeed with UniLearn
            </h2>
            <p className="text-slate-700 text-base mt-2">
              Unlike generic learning tools that rely on visual diagrams and inaccessible PDFs, UniLearn is reimagined from the ground up for auditory understanding.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-2xl border-2 border-blue-200 shadow-sm space-y-4 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-lg bg-blue-100 text-[#1e3a8a] flex items-center justify-center font-bold mb-3">
                  1
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  Auditory Spatial Diagrams
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed mt-2">
                  Images of biology cells, geography maps, and circuit diagrams are systematically deconstructed into spatial coordinates and directional flow.
                </p>
              </div>
              <button
                onClick={() => handleCardClick('diagram-explainer', 'AI Diagram Explainer')}
                className="w-full bg-blue-50 hover:bg-[#1e3a8a] text-[#1e3a8a] hover:text-white font-bold py-2.5 px-4 rounded-xl text-sm transition flex items-center justify-center space-x-2 border border-blue-300 focus:ring-4 focus:ring-yellow-400"
              >
                <span>Try Diagram Explainer</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-white p-6 rounded-2xl border-2 border-blue-200 shadow-sm space-y-4 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-lg bg-blue-100 text-[#1e3a8a] flex items-center justify-center font-bold mb-3">
                  2
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  Spoken Math Notation
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed mt-2">
                  Square roots, quadratic fractions, and algebraic equations are spoken phonetically in natural language, complete with step-by-step solving steps.
                </p>
              </div>
              <button
                onClick={() => handleCardClick('math-reader', 'Math & Formula Reader')}
                className="w-full bg-blue-50 hover:bg-[#1e3a8a] text-[#1e3a8a] hover:text-white font-bold py-2.5 px-4 rounded-xl text-sm transition flex items-center justify-center space-x-2 border border-blue-300 focus:ring-4 focus:ring-yellow-400"
              >
                <span>Try Math Reader</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-white p-6 rounded-2xl border-2 border-blue-200 shadow-sm space-y-4 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-lg bg-blue-100 text-[#1e3a8a] flex items-center justify-center font-bold mb-3">
                  3
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  True Independent Study
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed mt-2">
                  Students can navigate entire courses, answer quizzes with voice, and review personal analytics without needing sighted teachers or friends.
                </p>
              </div>
              <button
                onClick={() => handleCardClick('voice-nav-hub', 'Voice Navigation Command Center')}
                className="w-full bg-blue-50 hover:bg-[#1e3a8a] text-[#1e3a8a] hover:text-white font-bold py-2.5 px-4 rounded-xl text-sm transition flex items-center justify-center space-x-2 border border-blue-300 focus:ring-4 focus:ring-yellow-400"
              >
                <span>Try Voice Navigation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
