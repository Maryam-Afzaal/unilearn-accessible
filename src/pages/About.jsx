import React, { useState } from 'react';
import { 
  Info, 
  Volume2, 
  ShieldCheck, 
  Heart, 
  Sparkles, 
  CheckCircle, 
  Users, 
  EyeOff, 
  Headphones, 
  BookOpen, 
  Award,
  Play,
  Pause,
  ArrowRight,
  Home,
  PhoneCall,
  User,
  Mic,
  Hand,
  Brain
} from 'lucide-react';
import { audio } from '../services/audioService';

export default function About({ onNavigate, onOpenAuth, onToggleVoice }) {
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  const handleReadAboutPage = () => {
    if (isPlayingAudio) {
      audio.stop();
      setIsPlayingAudio(false);
      return;
    }

    setIsPlayingAudio(true);
    audio.playChime();

    const aboutText = `About UniLearn. UniLearn is an AI-powered educational platform specifically designed for blind and visually impaired students. Our mission is to bridge the educational divide by making digital study materials fully accessible through voice, spatial audio, and screen-reader standards. Traditional platforms rely heavily on visual graphics, multi-column textbook layouts, and unannounced mathematical notations that leave blind students dependent on sighted assistants. UniLearn solves this by converting diagrams into audio spatial layouts, translating math equations into natural spoken language, and offering hands-free voice navigation so blind students can study independently and achieve academic excellence.`;

    audio.speak(aboutText, {
      onStart: () => setIsPlayingAudio(true),
      onEnd: () => setIsPlayingAudio(false),
      onError: () => setIsPlayingAudio(false)
    });
  };

  const handleFeatureClick = (tabId, title) => {
    if (onNavigate) {
      onNavigate(tabId);
    }
    try {
      if (audio && typeof audio.playClick === 'function') audio.playClick();
      if (audio && typeof audio.speak === 'function') audio.speak(`Opening ${title}`);
    } catch (e) {
      console.warn(e);
    }
  };

  const capabilities = [
    {
      id: 'ai-assistant',
      title: 'AI Adaptive Learning Assistant',
      desc: 'Learns from the student’s pace and disability profile (blind, deaf, ADHD, autism) to deliver personalized, step-by-step guidance.',
      icon: Sparkles
    },
    {
      id: 'sign-interpreter',
      title: 'Sign-to-Voice & Voice-to-Sign Interpreter',
      desc: 'Converts live classroom speech into animated sign language and translates webcam hand gestures into spoken voice and subtitles.',
      icon: Hand
    },
    {
      id: 'neurodivergent-hub',
      title: 'ADHD & Autism Adaptive Engine',
      desc: 'Hyper-focus Pomodoro timer, textbook micro-chunker, sensory breathing tool, and predictable social story guides.',
      icon: Brain
    },
    {
      id: 'diagram-explainer',
      title: 'AI Image & Diagram Explainer',
      desc: 'Translates visual textbook diagrams (cells, circuits, maps, charts) into structured audio spatial layouts detailing positions and relationships.',
      icon: EyeOff
    },
    {
      id: 'text-to-speech',
      title: 'Text-to-Speech & Speech-to-Text Engine',
      desc: 'Natural voice lessons with synchronized high-contrast text highlighting, pitch control, and speed adjustment (0.75x to 2x).',
      icon: Headphones
    },
    {
      id: 'document-reader',
      title: 'Smart Document & OCR Reader',
      desc: 'Extracts text from scanned books and multi-column PDFs, reconstructing them into a clean, logical vertical reading flow.',
      icon: BookOpen
    },
    {
      id: 'math-reader',
      title: 'Math & Equation Spoken Solver',
      desc: 'Converts complex formulas into natural spoken words and breaks down calculation steps sequentially for auditory comprehension.',
      icon: Award
    },
    {
      id: 'accessible-quiz',
      title: 'Accessible Audio Quizzes & Analytics',
      desc: 'Generates self-testing quizzes read aloud, accepts voice or keypad answers, provides spoken explanations, and tracks personal progress.',
      icon: Heart
    }
  ];

  const benefits = [
    {
      title: "1. Total Academic Independence",
      desc: "Blind students no longer need to wait for a sighted family member or volunteer to read textbook chapters, describe diagrams, or grade quizzes. They can study anytime, day or night."
    },
    {
      title: "2. Solving the Visual Diagram Barrier",
      desc: "Science, geography, and engineering rely heavily on illustrations (such as human cell anatomy or circuit schematics). UniLearn breaks these down into spatial coordinates, directions, and relationships so students can mentally map visual concepts."
    },
    {
      title: "3. Spoken Mathematics Comprehension",
      desc: "Mathematical symbols like fractions, exponents, radicals, and integrals are translated into natural verbal phrasing with step-by-step solving guidance."
    },
    {
      title: "4. Universal Screen Reader & Keyboard Harmony",
      desc: "Every button, input, dialog, and menu item is strictly tagged with WCAG 2.1 AAA semantic ARIA landmarks, clear focus rings, and earcon audio feedback."
    },
    {
      title: "5. Hands-Free Voice Navigation",
      desc: "Students who have physical fatigue or prefer conversational control can command the entire website using spoken phrases like 'Open my lessons' or 'Start quiz'."
    },
    {
      title: "6. Self-Paced Audio Learning",
      desc: "Variable playback speeds from 0.75x to 2.0x, instant repeat, and sentence-by-sentence tracking allow students to absorb complex material at their own comfort level."
    }
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-12">
      
      {/* Header Banner */}
      <div className="border-b-2 border-slate-200 pb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 bg-blue-100 text-[#1e3a8a] px-3 py-1 rounded-md text-xs font-bold uppercase mb-2">
            <Info className="w-4 h-4" />
            <span>Platform Overview & Mission</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            About UniLearn & How It Empowers Students
          </h1>
          <p className="text-slate-600 mt-2 text-base max-w-2xl">
            A comprehensive voice-first learning ecosystem designed specifically for blind and visually impaired learners to achieve equal, independent education.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={handleReadAboutPage}
            className={`px-6 py-3.5 rounded-xl font-bold flex items-center space-x-2 border-2 transition shadow focus:ring-4 focus:ring-yellow-400 ${
              isPlayingAudio 
                ? 'bg-yellow-400 text-blue-950 border-yellow-500 animate-pulse' 
                : 'bg-[#1e3a8a] text-white hover:bg-blue-800 border-[#1e3a8a]'
            }`}
            aria-label={isPlayingAudio ? "Pause reading about page" : "Listen to full About UniLearn audio overview"}
          >
            {isPlayingAudio ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
            <span>{isPlayingAudio ? 'Reading Overview...' : 'Listen to About Page'}</span>
          </button>

          {onNavigate && (
            <button
              onClick={() => {
                audio.playClick();
                onNavigate('home');
              }}
              className="px-4 py-3.5 rounded-xl font-bold flex items-center space-x-2 border-2 border-slate-300 bg-white hover:bg-slate-100 text-slate-800 transition focus:ring-4 focus:ring-yellow-400 shadow-sm"
              aria-label="Return to Home Page"
            >
              <Home className="w-4 h-4" />
              <span>Back to Home</span>
            </button>
          )}
        </div>
      </div>

      {/* Mission & Purpose */}
      <section className="bg-white rounded-3xl border-4 border-[#1e3a8a] p-6 sm:p-10 shadow-lg space-y-6">
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
          Our Mission: Universal Inclusive Education for Every Disability
        </h2>

        <div className="text-slate-800 text-base sm:text-lg leading-relaxed space-y-4 font-medium">
          <p>
            Children with disabilities often face barriers in accessing mainstream education due to a lack of adaptive learning resources. Whether it's a <strong>blind student</strong> struggling with text-based materials, a <strong>deaf or mute child</strong> finding it hard to communicate in class, or <strong>neurodivergent learners like those with autism or ADHD</strong> needing personalized guidance — existing systems fail to accommodate their needs effectively.
          </p>
          <p>
            Inspired by the belief that <em>education must be universally accessible</em>, we built this inclusive AI-powered platform designed to bridge the accessibility gap across all four dimensions of disability.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-slate-200">
          <div className="p-4 rounded-xl bg-blue-50 border border-blue-200">
            <span className="text-2xl block mb-1">🎙️</span>
            <h4 className="font-bold text-slate-900 text-sm">Sign & Voice Interpreter</h4>
            <p className="text-xs text-slate-600 mt-1">Bidirectional translation between live speech and sign language animations.</p>
          </div>
          <div className="p-4 rounded-xl bg-blue-50 border border-blue-200">
            <span className="text-2xl block mb-1">📚</span>
            <h4 className="font-bold text-slate-900 text-sm">Adaptive AI Assistant</h4>
            <p className="text-xs text-slate-600 mt-1">Learns student pace and adjusts explanations to blind, deaf, ADHD, or autistic needs.</p>
          </div>
          <div className="p-4 rounded-xl bg-blue-50 border border-blue-200">
            <span className="text-2xl block mb-1">📖</span>
            <h4 className="font-bold text-slate-900 text-sm">Auditory Spatial & Math</h4>
            <p className="text-xs text-slate-600 mt-1">Transforms visual textbook diagrams and math equations into natural spoken language.</p>
          </div>
          <div className="p-4 rounded-xl bg-blue-50 border border-blue-200">
            <span className="text-2xl block mb-1">🔒</span>
            <h4 className="font-bold text-slate-900 text-sm">Offline & Privacy-First</h4>
            <p className="text-xs text-slate-600 mt-1">Client-side processing in-browser; no private student audio or webcam video leaves the device.</p>
          </div>
        </div>
      </section>

      {/* What the Website Does - Clickable Interactive Cards */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
            What UniLearn Does (Core Capabilities)
          </h2>
          <span className="text-xs font-bold text-[#1e3a8a]">
            Tap any capability to launch it
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {capabilities.map((cap) => {
            const Icon = cap.icon;
            return (
              <div 
                key={cap.id}
                role="button"
                tabIndex={0}
                onClick={() => handleFeatureClick(cap.id, cap.title)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleFeatureClick(cap.id, cap.title);
                  }
                }}
                className="bg-white hover:bg-blue-50/40 p-6 rounded-2xl border-2 border-slate-300 hover:border-[#1e3a8a] shadow-sm hover:shadow-xl transition-all cursor-pointer flex flex-col justify-between group focus:outline-none focus:ring-4 focus:ring-yellow-400"
                aria-label={`Open ${cap.title}: ${cap.desc}`}
              >
                <div>
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-100 text-[#1e3a8a] flex items-center justify-center group-hover:bg-[#1e3a8a] group-hover:text-white transition">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-black text-slate-900 group-hover:text-[#1e3a8a] transition">
                      {cap.title}
                    </h3>
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed mb-4">
                    {cap.desc}
                  </p>
                </div>
                <div className="flex items-center text-xs font-bold text-[#1e3a8a] group-hover:underline space-x-1 pt-2 border-t border-slate-100">
                  <span>Try {cap.title}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* How It Is Beneficial for Students */}
      <section className="bg-blue-50/80 rounded-3xl border-2 border-blue-200 p-6 sm:p-10 space-y-6">
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
          How UniLearn Directly Benefits Blind Students
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {benefits.map((b, i) => (
            <div key={i} className="bg-white p-5 rounded-2xl border border-blue-200 shadow-sm space-y-2">
              <h3 className="text-base font-bold text-[#1e3a8a]">
                {b.title}
              </h3>
              <p className="text-slate-700 text-sm leading-relaxed">
                {b.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Action CTA Bar */}
      <section className="bg-[#1e3a8a] text-white rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
        <div className="space-y-2 text-center md:text-left">
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            Ready to Begin Independent Learning?
          </h2>
          <p className="text-blue-200 text-sm max-w-xl">
            Start using our AI voice assistant, test math reading, or take an audio quiz right now.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          {onOpenAuth && (
            <button
              onClick={() => {
                audio.playClick();
                onOpenAuth();
              }}
              className="bg-yellow-400 hover:bg-yellow-300 text-blue-950 font-black px-6 py-3.5 rounded-xl transition shadow flex items-center space-x-2 focus:ring-4 focus:ring-white"
            >
              <User className="w-5 h-5" />
              <span>Login / Sign Up</span>
            </button>
          )}

          {onNavigate && (
            <button
              onClick={() => {
                audio.playClick();
                onNavigate('contact');
              }}
              className="bg-blue-900 hover:bg-blue-800 text-white font-bold px-6 py-3.5 rounded-xl border border-blue-400 transition flex items-center space-x-2 focus:ring-4 focus:ring-yellow-400"
            >
              <PhoneCall className="w-5 h-5" />
              <span>Contact Support</span>
            </button>
          )}
        </div>
      </section>

    </div>
  );
}
