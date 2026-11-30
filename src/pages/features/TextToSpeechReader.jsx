import React, { useState, useEffect, useRef } from 'react';
import { 
  Headphones, 
  Play, 
  Pause, 
  RotateCcw, 
  Volume2, 
  VolumeX, 
  FastForward, 
  FileText, 
  Check, 
  Sliders, 
  Sparkles,
  BookOpen
} from 'lucide-react';
import { audio } from '../../services/audioService';
import FeatureHeader from '../../components/FeatureHeader';

const PRELOADED_LESSONS = [
  {
    id: 'bio-cell',
    title: 'Biology Lesson: The Building Blocks of Living Things',
    text: "All living organisms on planet Earth are made up of tiny living units known as cells. Inside each cell, microscopic structures called organelles work together like organs in a human body. The nucleus contains genetic instructions encoded in DNA. Mitochondria break down nutrients to produce chemical fuel called adenosine triphosphate or ATP. Finally, the cell membrane wraps around the cell to regulate the entry and exit of minerals and water."
  },
  {
    id: 'phys-waves',
    title: 'Physics Lesson: The Nature of Sound Waves',
    text: "Sound is a mechanical pressure wave produced by vibrating matter. When a guitar string vibrates, it compresses adjacent air molecules into ripples of high and low pressure. These longitudinal sound waves travel through gases, liquids, and solids. They cannot travel through empty vacuum because there are no atoms to collide and transmit the vibration."
  },
  {
    id: 'chem-atoms',
    title: 'Chemistry Lesson: Atomic Structure and Electron Shells',
    text: "Atoms are the primary building blocks of all physical matter. At the core of every atom lies a dense nucleus composed of positively charged protons and neutral neutrons. Surrounding this nucleus are concentric energy shells where negatively charged electrons orbit at near-light speeds. Chemical reactions occur when atoms share or transfer valence electrons to achieve stability."
  }
];

export default function TextToSpeechReader({ onNavigate, onToggleVoice, isVoiceListening }) {
  const [selectedLesson, setSelectedLesson] = useState(PRELOADED_LESSONS[0]);
  const [customText, setCustomText] = useState(PRELOADED_LESSONS[0].text);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1.0);
  const [activeSentenceIndex, setActiveSentenceIndex] = useState(-1);
  const [availableVoices, setAvailableVoices] = useState([]);
  const [selectedVoiceUri, setSelectedVoiceUri] = useState('');

  const sentences = customText
    .split(/(?<=[.?!])\s+/)
    .filter(s => s.trim().length > 0);

  useEffect(() => {
    const voices = audio.getVoicesList();
    setAvailableVoices(voices);
    if (audio.selectedVoice) {
      setSelectedVoiceUri(audio.selectedVoice.voiceURI);
    }
  }, []);

  const handlePlay = (fromBeginning = false) => {
    if (isPaused && !fromBeginning) {
      audio.resume();
      setIsPaused(false);
      setIsPlaying(true);
      return;
    }

    audio.stop();
    setIsPlaying(true);
    setIsPaused(false);
    audio.playChime();

    // Start reading with sentence tracking
    let currentSentence = 0;
    setActiveSentenceIndex(0);

    const speakSentence = (idx) => {
      if (idx >= sentences.length) {
        setIsPlaying(false);
        setActiveSentenceIndex(-1);
        audio.playSuccess();
        return;
      }

      setActiveSentenceIndex(idx);
      audio.speak(sentences[idx], {
        rate: playbackSpeed,
        onEnd: () => {
          speakSentence(idx + 1);
        },
        onError: () => {
          setIsPlaying(false);
          setActiveSentenceIndex(-1);
        }
      });
    };

    speakSentence(0);
  };

  const handlePause = () => {
    audio.pause();
    setIsPaused(true);
    setIsPlaying(false);
    audio.playBeep(400, 'sine', 0.1);
  };

  const handleStop = () => {
    audio.stop();
    setIsPlaying(false);
    setIsPaused(false);
    setActiveSentenceIndex(-1);
    audio.playBeep(350, 'sine', 0.1);
  };

  const handleRepeat = () => {
    audio.playClick();
    handlePlay(true);
  };

  const handleSpeedChange = (speed) => {
    setPlaybackSpeed(speed);
    audio.setRate(speed);
    audio.playClick();
    if (isPlaying) {
      // Re-trigger from current active sentence with new rate
      const resumeIndex = Math.max(0, activeSentenceIndex);
      audio.stop();
      
      const speakNext = (idx) => {
        if (idx >= sentences.length) {
          setIsPlaying(false);
          setActiveSentenceIndex(-1);
          return;
        }
        setActiveSentenceIndex(idx);
        audio.speak(sentences[idx], {
          rate: speed,
          onEnd: () => speakNext(idx + 1)
        });
      };
      speakNext(resumeIndex);
    }
  };

  const handleSelectLesson = (lesson) => {
    audio.stop();
    setIsPlaying(false);
    setIsPaused(false);
    setActiveSentenceIndex(-1);
    setSelectedLesson(lesson);
    setCustomText(lesson.text);
    audio.playClick();
    audio.speak(`Loaded lesson: ${lesson.title}`);
  };

  const handleVoiceChange = (e) => {
    const uri = e.target.value;
    setSelectedVoiceUri(uri);
    audio.setVoice(uri);
    audio.playClick();
    audio.speak('Voice profile updated.');
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      {/* Global Accessible Feature Nav Header */}
      <FeatureHeader 
        currentFeatureId="text-to-speech" 
        onNavigate={onNavigate} 
        onToggleVoice={onToggleVoice} 
        isVoiceListening={isVoiceListening} 
      />

      {/* Header */}
      <div className="border-b-2 border-slate-200 pb-6">
        <div className="inline-flex items-center space-x-2 bg-blue-100 text-[#1e3a8a] px-3 py-1 rounded-md text-xs font-bold uppercase mb-2">
          <Headphones className="w-4 h-4" />
          <span>Feature 3: Text-to-Speech Learning</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
          Natural Voice Reading with Synced Highlighting
        </h1>
        <p className="text-slate-600 mt-2 text-base max-w-3xl">
          Listen to lessons, study notes, or paste your own assignments. Control speech speed, repeat key paragraphs, and change voices with accessible audio controls.
        </p>
      </div>

      {/* Preset Lessons Tabs */}
      <div className="bg-white rounded-2xl border-2 border-slate-300 p-5 shadow-sm">
        <p className="text-xs font-bold uppercase tracking-wider text-[#1e3a8a] mb-3">
          Choose a Preloaded Audio Lesson:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {PRELOADED_LESSONS.map((lesson) => {
            const isCurrent = selectedLesson.id === lesson.id;
            return (
              <button
                key={lesson.id}
                onClick={() => handleSelectLesson(lesson)}
                className={`p-3.5 rounded-xl border-2 text-left transition focus:ring-4 focus:ring-yellow-400 ${
                  isCurrent 
                    ? 'border-[#1e3a8a] bg-blue-50 font-bold shadow' 
                    : 'border-slate-200 hover:border-blue-300 bg-white'
                }`}
                aria-pressed={isCurrent}
                aria-label={`Load lesson: ${lesson.title}`}
              >
                <div className="flex items-center space-x-2 text-[#1e3a8a] mb-1">
                  <BookOpen className="w-4 h-4" />
                  <span className="text-xs font-bold">Lesson</span>
                </div>
                <h3 className="text-sm text-slate-900 font-bold line-clamp-2">
                  {lesson.title}
                </h3>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Text-to-Speech Player Console */}
      <div className="bg-white rounded-2xl border-4 border-[#1e3a8a] shadow-lg overflow-hidden">
        
        {/* Matte Royal Blue Controls Deck */}
        <div className="bg-[#1e3a8a] text-white p-6 sm:p-8 space-y-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            
            {/* Primary Transport Buttons */}
            <div className="flex items-center space-x-4">
              <button
                onClick={() => isPlaying ? handlePause() : handlePlay()}
                className={`px-6 py-3.5 rounded-xl font-black text-base flex items-center space-x-3 transition shadow-lg focus:ring-4 focus:ring-yellow-400 ${
                  isPlaying 
                    ? 'bg-yellow-400 text-blue-950 animate-pulse ring-4 ring-yellow-200' 
                    : 'bg-white text-[#1e3a8a] hover:bg-blue-50'
                }`}
                aria-label={isPlaying ? "Pause speech reading" : "Start speech reading"}
              >
                {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-0.5" />}
                <span>{isPlaying ? 'Pause' : isPaused ? 'Resume' : 'Play Lesson'}</span>
              </button>

              <button
                onClick={handleRepeat}
                className="p-3.5 rounded-xl bg-blue-900 hover:bg-blue-800 text-white border border-blue-400 focus:ring-4 focus:ring-yellow-400 transition"
                title="Repeat from beginning"
                aria-label="Repeat lesson from the beginning"
              >
                <RotateCcw className="w-5 h-5" />
              </button>

              <button
                onClick={handleStop}
                className="p-3.5 rounded-xl bg-red-950/80 hover:bg-red-900 text-white border border-red-500 focus:ring-4 focus:ring-yellow-400 transition"
                title="Stop audio playback"
                aria-label="Stop audio reading"
              >
                <VolumeX className="w-5 h-5" />
              </button>
            </div>

            {/* Playback Speed Selectors */}
            <div className="flex items-center space-x-2 bg-blue-900/90 p-2 rounded-xl border border-blue-500">
              <span className="text-xs font-bold text-blue-200 px-2 uppercase">Speed:</span>
              {[0.75, 1.0, 1.25, 1.5, 2.0].map((spd) => (
                <button
                  key={spd}
                  onClick={() => handleSpeedChange(spd)}
                  className={`text-xs px-3 py-1.5 rounded-lg font-bold transition focus:ring-2 focus:ring-yellow-400 ${
                    playbackSpeed === spd 
                      ? 'bg-yellow-400 text-blue-950 shadow' 
                      : 'text-blue-100 hover:bg-blue-800'
                  }`}
                  aria-label={`Set speech rate to ${spd}x`}
                >
                  {spd}x
                </button>
              ))}
            </div>

          </div>

          {/* Voice Selector Dropdown */}
          {availableVoices.length > 0 && (
            <div className="pt-4 border-t border-blue-700/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <label htmlFor="voice-select" className="font-bold text-blue-200 flex items-center space-x-1.5">
                <Volume2 className="w-4 h-4 text-yellow-300" />
                <span>Synthesized Voice Engine:</span>
              </label>
              <select
                id="voice-select"
                value={selectedVoiceUri}
                onChange={handleVoiceChange}
                className="bg-blue-950 text-white border border-blue-500 rounded-lg px-3 py-1.5 max-w-md focus:ring-2 focus:ring-yellow-400 font-medium"
              >
                {availableVoices.map((v) => (
                  <option key={v.voiceURI} value={v.voiceURI}>
                    {v.name} ({v.lang})
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {/* Content Reading Area with Interactive Synced Sentence Highlighting */}
        <div className="p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-black text-slate-900">
              Lesson Text (Follow Along):
            </h2>
            <span className="text-xs text-slate-500 font-medium">
              {sentences.length} Sentences • Click any sentence to jump
            </span>
          </div>

          <div 
            className="p-6 rounded-2xl bg-slate-50 border-2 border-slate-200 text-slate-900 text-lg leading-relaxed space-y-3"
            aria-live="polite"
          >
            {sentences.map((sentence, idx) => {
              const isActive = activeSentenceIndex === idx;
              return (
                <p
                  key={idx}
                  onClick={() => {
                    audio.stop();
                    setActiveSentenceIndex(idx);
                    audio.speak(sentence, {
                      rate: playbackSpeed,
                      onStart: () => setIsPlaying(true),
                      onEnd: () => setIsPlaying(false)
                    });
                  }}
                  className={`p-3 rounded-xl transition cursor-pointer font-medium ${
                    isActive 
                      ? 'bg-[#1e3a8a] text-white shadow-md font-bold scale-[1.01]' 
                      : 'hover:bg-blue-100/60 text-slate-800'
                  }`}
                  aria-current={isActive ? 'true' : undefined}
                >
                  {sentence}
                </p>
              );
            })}
          </div>

          {/* Paste Custom Text Box */}
          <div className="pt-6 border-t border-slate-200">
            <label htmlFor="custom-paste-box" className="block text-sm font-bold text-slate-900 mb-2">
              Paste Any Study Material or Notes to Read:
            </label>
            <textarea
              id="custom-paste-box"
              rows={4}
              value={customText}
              onChange={(e) => {
                setCustomText(e.target.value);
                audio.stop();
                setIsPlaying(false);
                setActiveSentenceIndex(-1);
              }}
              placeholder="Paste homework, textbook chapters, or article notes here..."
              className="w-full p-4 rounded-xl border-2 border-slate-300 focus:border-[#1e3a8a] focus:ring-4 focus:ring-blue-100 text-slate-900 font-medium"
            />
            <div className="flex justify-end mt-2">
              <button
                type="button"
                onClick={() => handlePlay(true)}
                className="bg-[#1e3a8a] text-white font-bold px-5 py-2.5 rounded-lg text-sm hover:bg-blue-800 focus:ring-4 focus:ring-yellow-400 transition flex items-center space-x-2"
              >
                <Play className="w-4 h-4" />
                <span>Read Pasted Notes</span>
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
