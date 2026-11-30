import React, { useState, useEffect } from 'react';
import { 
  Brain, 
  Clock, 
  Play, 
  Pause, 
  RotateCcw, 
  Sparkles, 
  CheckCircle, 
  Heart, 
  BookOpen, 
  Sliders, 
  ShieldCheck, 
  Volume2, 
  Smile, 
  Eye, 
  Flame, 
  Award,
  Zap,
  ListOrdered,
  Layers,
  ArrowRight
} from 'lucide-react';
import { audio } from '../../services/audioService';
import { 
  AUTISM_SOCIAL_STORIES, 
  EMOTION_REGULATION_CARDS, 
  chunkTextForADHD 
} from '../../services/aiBrain';
import FeatureHeader from '../../components/FeatureHeader';

export default function NeurodivergentHub({ onNavigate, onToggleVoice, isVoiceListening }) {
  const [activeDeck, setActiveDeck] = useState('adhd'); // 'adhd' or 'autism'

  // ADHD Focus Timer State
  const [timerDuration, setTimerDuration] = useState(25 * 60); // 25 mins in seconds
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [completedSessions, setCompletedSessions] = useState(3);

  // ADHD Text Chunking State
  const defaultSampleText = "Photosynthesis is the chemical process through which green plants convert light energy into chemical energy. During this biochemical journey, cellular chlorophyll molecules inside the leaves absorb photons from the sun. Simultaneously, microscopic root hairs extract water from soil while stomata breathe in carbon dioxide.";
  const [rawText, setRawText] = useState(defaultSampleText);
  const [chunkedList, setChunkedList] = useState([]);
  const [activeReadingIndex, setActiveReadingIndex] = useState(-1);
  const [focusMaskActive, setFocusMaskActive] = useState(false);

  // Autism Spectrum State
  const [selectedStory, setSelectedStory] = useState(AUTISM_SOCIAL_STORIES[0]);
  const [selectedEmotion, setSelectedEmotion] = useState(EMOTION_REGULATION_CARDS[0]);
  const [breathingStep, setBreathingStep] = useState(0); // 0: Idle, 1: Inhale (4s), 2: Hold (7s), 3: Exhale (8s)
  const [breathingCountdown, setBreathingCountdown] = useState(4);
  const [isBreathingRunning, setIsBreathingRunning] = useState(false);

  // Initialize chunked text
  useEffect(() => {
    setChunkedList(chunkTextForADHD(rawText));
  }, []);

  // Timer Tick
  useEffect(() => {
    let timer = null;
    if (isTimerRunning && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isTimerRunning) {
      setIsTimerRunning(false);
      setCompletedSessions(prev => prev + 1);
      audio.playSuccess();
      audio.speak("Focus session completed! Great job. Take a 5-minute movement or water break.");
    }
    return () => clearInterval(timer);
  }, [isTimerRunning, timeLeft]);

  // Breathing Exercise Runner
  useEffect(() => {
    let interval = null;
    if (isBreathingRunning) {
      interval = setInterval(() => {
        setBreathingCountdown(prev => {
          if (prev <= 1) {
            // Transition between 4s Inhale -> 7s Hold -> 8s Exhale
            if (breathingStep === 1) {
              setBreathingStep(2);
              audio.playBeep(440, 'sine', 0.1, 0.1);
              return 7; // Hold
            } else if (breathingStep === 2) {
              setBreathingStep(3);
              audio.playBeep(350, 'sine', 0.1, 0.1);
              return 8; // Exhale
            } else {
              setBreathingStep(1);
              audio.playBeep(523, 'sine', 0.1, 0.1);
              return 4; // Inhale again
            }
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isBreathingRunning, breathingStep]);

  const toggleTimer = () => {
    if (isTimerRunning) {
      setIsTimerRunning(false);
      audio.playClick();
      audio.speak("Timer paused.");
    } else {
      setIsTimerRunning(true);
      audio.playChime();
      audio.speak("Focus timer started. Eliminate distractions and begin.");
    }
  };

  const resetTimer = (mins = 25) => {
    setIsTimerRunning(false);
    setTimerDuration(mins * 60);
    setTimeLeft(mins * 60);
    audio.playClick();
    audio.speak(`Timer set to ${mins} minutes.`);
  };

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleProcessChunk = () => {
    audio.playClick();
    const result = chunkTextForADHD(rawText);
    setChunkedList(result);
    audio.playSuccess();
    audio.speak(`Converted paragraph into ${result.length} bite-sized micro points.`);
  };

  const startBreathingExercise = () => {
    if (isBreathingRunning) {
      setIsBreathingRunning(false);
      setBreathingStep(0);
      audio.playClick();
      audio.speak("Breathing exercise ended.");
      return;
    }

    setIsBreathingRunning(true);
    setBreathingStep(1);
    setBreathingCountdown(4);
    audio.playSuccess();
    audio.speak("Starting 4-7-8 calming breath. Breathe in slowly through your nose.");
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      {/* Global Accessible Feature Nav Header */}
      <FeatureHeader 
        currentFeatureId="neurodivergent-hub" 
        onNavigate={onNavigate} 
        onToggleVoice={onToggleVoice} 
        isVoiceListening={isVoiceListening} 
      />

      {/* Header */}
      <div className="border-b-2 border-slate-200 pb-6">
        <div className="inline-flex items-center space-x-2 bg-blue-100 text-[#1e3a8a] px-3 py-1 rounded-md text-xs font-bold uppercase mb-2">
          <Brain className="w-4 h-4" />
          <span>AdaptIQ Assistive AI Suite</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
          Neurodivergent Adaptive Learning Engine (ADHD & Autism)
        </h1>
        <p className="text-slate-600 mt-2 text-base max-w-3xl">
          Every child's brain processes information differently. This adaptive environment provides focus pacing, text chunking, visual distraction blockers, and autism social/emotional regulation tools.
        </p>
      </div>

      {/* Deck Selector Tabs */}
      <div className="grid grid-cols-2 gap-4 bg-slate-100 p-1.5 rounded-2xl border-2 border-slate-300">
        <button
          onClick={() => {
            audio.playClick();
            setActiveDeck('adhd');
            audio.speak('Switched to ADHD Focus & Chunking Deck.');
          }}
          className={`py-3.5 px-4 rounded-xl font-black text-sm sm:text-base flex items-center justify-center space-x-2 transition focus:ring-4 focus:ring-yellow-400 ${
            activeDeck === 'adhd'
              ? 'bg-[#1e3a8a] text-white shadow-md'
              : 'text-slate-700 hover:bg-white/80'
          }`}
          aria-pressed={activeDeck === 'adhd'}
        >
          <Zap className="w-5 h-5 text-yellow-300" />
          <span>ADHD Focus & Micro-Chunking Deck</span>
        </button>

        <button
          onClick={() => {
            audio.playClick();
            setActiveDeck('autism');
            audio.speak('Switched to Autism Sensory & Social Story Deck.');
          }}
          className={`py-3.5 px-4 rounded-xl font-black text-sm sm:text-base flex items-center justify-center space-x-2 transition focus:ring-4 focus:ring-yellow-400 ${
            activeDeck === 'autism'
              ? 'bg-[#1e3a8a] text-white shadow-md'
              : 'text-slate-700 hover:bg-white/80'
          }`}
          aria-pressed={activeDeck === 'autism'}
        >
          <Heart className="w-5 h-5 text-rose-300" />
          <span>Autism Sensory & Social Story Deck</span>
        </button>
      </div>

      {/* ======================================================== */}
      {/* DECK 1: ADHD FOCUS & MICRO-CHUNKING                     */}
      {/* ======================================================== */}
      {activeDeck === 'adhd' && (
        <div className="space-y-8 animate-in fade-in duration-200">
          
          {/* Section 1: Gamified Pomodoro Focus Timer */}
          <div className="bg-white rounded-3xl border-4 border-[#1e3a8a] p-6 sm:p-8 shadow-xl space-y-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#1e3a8a] bg-blue-50 px-3 py-1 rounded-md border border-blue-200">
                  Dopamine Pacing Engine
                </span>
                <h2 className="text-2xl font-black text-slate-900 mt-1">
                  Hyper-Focus Study Burst Timer
                </h2>
                <p className="text-slate-600 text-sm">
                  Short, predictable bursts prevent executive burnout and keep engagement high.
                </p>
              </div>

              <div className="flex items-center space-x-2 bg-amber-50 border border-amber-200 text-amber-900 px-3.5 py-1.5 rounded-xl font-bold text-xs">
                <Flame className="w-4 h-4 text-amber-500" />
                <span>{completedSessions} Sessions Completed Today!</span>
              </div>
            </div>

            {/* Timer Dial & Transport */}
            <div className="bg-slate-900 text-white p-8 rounded-2xl border-4 border-slate-700 text-center space-y-6 max-w-lg mx-auto shadow-inner">
              <div className="text-6xl sm:text-7xl font-mono font-black tracking-widest text-yellow-300">
                {formatTime(timeLeft)}
              </div>

              {/* Progress bar */}
              <div className="w-full bg-slate-800 rounded-full h-3 overflow-hidden border border-slate-700">
                <div 
                  className="bg-yellow-400 h-full transition-all duration-1000"
                  style={{ width: `${((timerDuration - timeLeft) / timerDuration) * 100}%` }}
                ></div>
              </div>

              {/* Controls */}
              <div className="flex items-center justify-center space-x-3">
                <button
                  onClick={toggleTimer}
                  className={`px-8 py-3.5 rounded-xl font-black text-base flex items-center space-x-2 transition shadow-lg focus:ring-4 focus:ring-white ${
                    isTimerRunning 
                      ? 'bg-amber-400 text-slate-950 hover:bg-amber-300' 
                      : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black'
                  }`}
                >
                  {isTimerRunning ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                  <span>{isTimerRunning ? 'Pause Burst' : 'Start Focus Burst'}</span>
                </button>

                <button
                  onClick={() => resetTimer(timerDuration / 60)}
                  className="p-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-600 transition"
                  title="Reset Timer"
                >
                  <RotateCcw className="w-5 h-5" />
                </button>
              </div>

              {/* Preset Interval Buttons */}
              <div className="pt-2 flex justify-center gap-2">
                {[10, 15, 25].map(mins => (
                  <button
                    key={mins}
                    onClick={() => resetTimer(mins)}
                    className={`text-xs px-3 py-1.5 rounded-lg font-bold border transition ${
                      timerDuration === mins * 60 
                        ? 'bg-[#1e3a8a] text-white border-blue-400' 
                        : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-white'
                    }`}
                  >
                    {mins} Min Burst
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Section 2: ADHD Bionic Reading & Micro-Chunker */}
          <div className="bg-white rounded-3xl border-2 border-slate-300 p-6 sm:p-8 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-xl font-black text-slate-900">
                  Textbook Wall-of-Text Micro Chunker
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm">
                  Converts overwhelming paragraphs into digestible bite-sized bullet points with bold visual anchors.
                </p>
              </div>

              <button
                onClick={() => {
                  setFocusMaskActive(!focusMaskActive);
                  audio.playClick();
                  audio.speak(focusMaskActive ? "Distraction focus mask disabled." : "Focus mask active.");
                }}
                className={`text-xs px-3.5 py-2 rounded-xl font-bold flex items-center space-x-1.5 border transition ${
                  focusMaskActive 
                    ? 'bg-[#1e3a8a] text-white border-[#1e3a8a]' 
                    : 'bg-slate-100 text-slate-700 border-slate-300 hover:bg-slate-200'
                }`}
              >
                <Eye className="w-4 h-4" />
                <span>{focusMaskActive ? 'Focus Mask: ON' : 'Toggle Focus Mask'}</span>
              </button>
            </div>

            <div>
              <label htmlFor="adhd-chunk-input" className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Paste Any Textbook Paragraph or Assignment:
              </label>
              <textarea
                id="adhd-chunk-input"
                rows={3}
                value={rawText}
                onChange={(e) => setRawText(e.target.value)}
                className="w-full p-4 rounded-xl border-2 border-slate-300 focus:border-[#1e3a8a] text-slate-900 font-medium text-sm"
              />
              <div className="flex justify-end mt-2">
                <button
                  onClick={handleProcessChunk}
                  className="bg-[#1e3a8a] hover:bg-blue-800 text-white font-bold px-5 py-2.5 rounded-xl text-sm transition shadow flex items-center space-x-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Chunk Into Micro Points</span>
                </button>
              </div>
            </div>

            {/* Chunked Micro-Bullet Output */}
            <div className="space-y-3 pt-2" role="list">
              <span className="text-xs font-bold uppercase tracking-wider text-[#1e3a8a] block">
                Chunked Micro-Points ({chunkedList.length}):
              </span>

              {chunkedList.map((item, idx) => {
                const isSelected = activeReadingIndex === idx;
                const isDimmed = focusMaskActive && activeReadingIndex !== -1 && !isSelected;

                return (
                  <div
                    key={item.id}
                    role="listitem"
                    onClick={() => {
                      setActiveReadingIndex(idx);
                      audio.playClick();
                      audio.speak(item.fullText);
                    }}
                    className={`p-4 rounded-2xl border-2 transition cursor-pointer flex items-start space-x-3.5 ${
                      isSelected 
                        ? 'border-[#1e3a8a] bg-blue-50/90 shadow-md ring-2 ring-[#1e3a8a]' 
                        : isDimmed 
                          ? 'opacity-25 border-slate-200 bg-white' 
                          : 'border-slate-200 bg-slate-50/70 hover:bg-blue-50/40'
                    }`}
                  >
                    <span className="w-7 h-7 rounded-lg bg-[#1e3a8a] text-white font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                      {item.id}
                    </span>
                    <div className="flex-1">
                      <p className="text-base text-slate-900 leading-relaxed">
                        <strong className="text-[#1e3a8a] font-black text-lg">{item.anchor} </strong>
                        <span>{item.text}</span>
                      </p>
                      <span className="text-[11px] text-slate-500 font-medium mt-1 block">
                        Estimated read time: ~{item.estimatedSeconds}s • Click to hear voice
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* DECK 2: AUTISM SPECTRUM SENSORY & SOCIAL STORIES         */}
      {/* ======================================================== */}
      {activeDeck === 'autism' && (
        <div className="space-y-8 animate-in fade-in duration-200">
          
          {/* Section 1: Emotion Regulation & Sensory De-escalation */}
          <div className="bg-white rounded-3xl border-4 border-[#1e3a8a] p-6 sm:p-8 shadow-xl space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-rose-700 bg-rose-50 px-3 py-1 rounded-md border border-rose-200">
                  Sensory Regulation Toolkit
                </span>
                <h2 className="text-2xl font-black text-slate-900 mt-1">
                  How Am I Feeling Right Now?
                </h2>
                <p className="text-slate-600 text-sm">
                  Select your current sensory state to receive guided calming tools or a ready-made communication card for your teacher.
                </p>
              </div>

              {/* 4-7-8 Guided Breathing Toggle */}
              <button
                onClick={startBreathingExercise}
                className={`px-5 py-3 rounded-xl font-bold text-sm flex items-center space-x-2 border-2 transition shadow focus:ring-4 focus:ring-yellow-400 ${
                  isBreathingRunning 
                    ? 'bg-rose-600 text-white border-rose-700 animate-pulse' 
                    : 'bg-rose-50 text-rose-900 border-rose-300 hover:bg-rose-100'
                }`}
              >
                <Heart className="w-4 h-4 text-rose-600" />
                <span>{isBreathingRunning ? 'End Breathing' : 'Start 4-7-8 Calming Breath'}</span>
              </button>
            </div>

            {/* Guided Breathing Visual Ring */}
            {isBreathingRunning && (
              <div className="bg-rose-50 p-6 rounded-2xl border-2 border-rose-300 text-center max-w-sm mx-auto space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-rose-800">
                  {breathingStep === 1 ? 'Inhale Slowly Through Nose' : breathingStep === 2 ? 'Hold Breath Gently' : 'Exhale Smoothly Out of Mouth'}
                </span>
                <div className="text-5xl font-mono font-black text-rose-900 my-2">
                  {breathingCountdown}s
                </div>
                <p className="text-xs text-rose-700">Follow the audio tone guidance</p>
              </div>
            )}

            {/* Emotion Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
              {EMOTION_REGULATION_CARDS.map((item, idx) => {
                const isSelected = selectedEmotion.emotion === item.emotion;
                return (
                  <button
                    key={idx}
                    onClick={() => {
                      setSelectedEmotion(item);
                      audio.playClick();
                      audio.speak(`Selected: ${item.emotion}. Recommended action: ${item.sensoryAction}.`);
                    }}
                    className={`p-4 rounded-2xl border-2 text-left transition flex flex-col justify-between ${
                      isSelected 
                        ? 'border-[#1e3a8a] bg-blue-50/90 shadow ring-2 ring-[#1e3a8a]' 
                        : 'border-slate-200 bg-white hover:border-blue-300'
                    }`}
                  >
                    <div>
                      <span className="text-3xl block mb-2">{item.icon}</span>
                      <h4 className="font-bold text-slate-900 text-sm">{item.emotion}</h4>
                    </div>
                    <span className="text-[11px] text-[#1e3a8a] font-bold mt-3 block">
                      {item.sensoryAction}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Emotion Action & Teacher Card Box */}
            <div className="p-6 bg-slate-50 rounded-2xl border-2 border-slate-200 space-y-4">
              <div>
                <h4 className="font-black text-slate-900 text-base">
                  Recommended Action: {selectedEmotion.sensoryAction}
                </h4>
                <p className="text-slate-700 text-sm mt-1 leading-relaxed">
                  {selectedEmotion.guidance}
                </p>
              </div>

              {/* Ready-to-Show Teacher Communication Card */}
              <div className="p-4 bg-white rounded-xl border-2 border-dashed border-[#1e3a8a] space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#1e3a8a] block">
                  Show This Card to Your Teacher or Aide:
                </span>
                <p className="text-lg font-bold text-slate-900 italic">
                  "{selectedEmotion.teacherCardText}"
                </p>
                <div className="flex justify-end">
                  <button
                    onClick={() => {
                      audio.playSuccess();
                      audio.speak(selectedEmotion.teacherCardText);
                    }}
                    className="text-xs bg-[#1e3a8a] text-white font-bold px-3 py-1.5 rounded-lg flex items-center space-x-1"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>Speak for Me</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Autism Social Stories Engine */}
          <div className="bg-white rounded-3xl border-2 border-slate-300 p-6 sm:p-8 shadow-sm space-y-6">
            <div>
              <h3 className="text-xl font-black text-slate-900">
                Predictable Classroom Social Stories
              </h3>
              <p className="text-slate-600 text-sm">
                Social stories explain everyday school routines in clear, literal, non-ambiguous steps so expectations are completely predictable.
              </p>
            </div>

            {/* Story Picker Tabs */}
            <div className="flex flex-wrap gap-2">
              {AUTISM_SOCIAL_STORIES.map(story => {
                const isCurrent = selectedStory.id === story.id;
                return (
                  <button
                    key={story.id}
                    onClick={() => {
                      setSelectedStory(story);
                      audio.playClick();
                      audio.speak(`Loaded social story: ${story.title}`);
                    }}
                    className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border-2 transition ${
                      isCurrent 
                        ? 'bg-[#1e3a8a] text-white border-[#1e3a8a] shadow' 
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-300'
                    }`}
                  >
                    {story.title}
                  </button>
                );
              })}
            </div>

            {/* Active Story Card */}
            <div className="p-6 rounded-2xl bg-blue-50/60 border-2 border-blue-200 space-y-4">
              <div>
                <h4 className="text-xl font-black text-slate-900">
                  {selectedStory.title}
                </h4>
                <p className="text-xs text-slate-600 mt-0.5">
                  Situation: {selectedStory.situation}
                </p>
              </div>

              <div className="space-y-3">
                {selectedStory.steps.map(s => (
                  <div key={s.step} className="p-3.5 bg-white rounded-xl border border-blue-200 flex items-start space-x-3">
                    <span className="w-6 h-6 rounded-full bg-[#1e3a8a] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {s.step}
                    </span>
                    <p className="text-slate-900 text-sm font-medium leading-relaxed">
                      {s.text}
                    </p>
                  </div>
                ))}
              </div>

              <div className="p-3.5 bg-emerald-50 rounded-xl border border-emerald-200 flex items-center space-x-2 text-emerald-950 font-bold text-xs sm:text-sm">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{selectedStory.reassurance}</span>
              </div>
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
