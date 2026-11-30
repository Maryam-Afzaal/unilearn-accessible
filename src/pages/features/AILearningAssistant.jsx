import React, { useState } from 'react';
import { 
  Sparkles, 
  Mic, 
  MicOff, 
  Volume2, 
  VolumeX, 
  Send, 
  HelpCircle, 
  CheckCircle, 
  ListOrdered, 
  Lightbulb, 
  Play, 
  Pause, 
  RotateCcw,
  BookOpen
} from 'lucide-react';
import { audio } from '../../services/audioService';
import { generateAIExplanation, SAMPLE_TOPICS } from '../../services/aiBrain';
import FeatureHeader from '../../components/FeatureHeader';

export default function AILearningAssistant({ onNavigate, onToggleVoice, isVoiceListening }) {
  const [query, setQuery] = useState('');
  const [isMicListening, setIsMicListening] = useState(false);
  const [result, setResult] = useState(null);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1.0);
  const [loading, setLoading] = useState(false);

  const handleAsk = (queryText = query) => {
    if (!queryText.trim()) {
      audio.playAlert();
      audio.speak('Please enter or speak a question first.');
      return;
    }

    audio.playClick();
    setLoading(true);
    audio.speak(`Analyzing question: ${queryText}. Generating accessible explanation.`);

    setTimeout(() => {
      const explanation = generateAIExplanation(queryText);
      setResult(explanation);
      setLoading(false);
      audio.playSuccess();
      
      // Auto-narrate overview
      audio.speak(`Here is the explanation for ${explanation.title}. ${explanation.summary}. Press Play Explanation to listen to all steps.`, {
        rate: playbackSpeed,
        onStart: () => setIsPlayingAudio(true),
        onEnd: () => setIsPlayingAudio(false)
      });
    }, 600);
  };

  const toggleMicInput = () => {
    if (isMicListening) {
      audio.stopListening();
      setIsMicListening(false);
      return;
    }

    setIsMicListening(true);
    audio.speak('Listening for your question. Speak now.', {
      onEnd: () => {
        audio.startListening({
          onResult: (interim, final) => {
            setQuery(final || interim);
          },
          onFinal: (spokenQuery) => {
            setQuery(spokenQuery);
            setIsMicListening(false);
            handleAsk(spokenQuery);
          },
          onError: () => setIsMicListening(false),
          onEnd: () => setIsMicListening(false)
        });
      }
    });
  };

  const handlePlayFullExplanation = () => {
    if (!result) return;
    if (isPlayingAudio) {
      audio.stop();
      setIsPlayingAudio(false);
      return;
    }

    setIsPlayingAudio(true);
    audio.playChime();
    audio.speak(result.audioNarration, {
      rate: playbackSpeed,
      onStart: () => setIsPlayingAudio(true),
      onEnd: () => setIsPlayingAudio(false),
      onError: () => setIsPlayingAudio(false)
    });
  };

  const handleSpeedChange = (speed) => {
    setPlaybackSpeed(speed);
    audio.setRate(speed);
    audio.playClick();
    audio.speak(`Playback speed set to ${speed}x`, { rate: speed });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      {/* Global Accessible Feature Nav Header */}
      <FeatureHeader 
        currentFeatureId="ai-assistant" 
        onNavigate={onNavigate} 
        onToggleVoice={onToggleVoice} 
        isVoiceListening={isVoiceListening} 
      />

      {/* Feature Title Banner */}
      <div className="border-b-2 border-slate-200 pb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 bg-blue-100 text-[#1e3a8a] px-3 py-1 rounded-md text-xs font-bold uppercase mb-2">
            <Sparkles className="w-4 h-4" />
            <span>Feature 1: AI Learning Assistant</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Ask Any Question with Voice or Text
          </h1>
          <p className="text-slate-600 mt-2 text-base max-w-2xl">
            The AI breaks down complex scientific, historical, and mathematical concepts into simple everyday analogies, step-by-step explanations, and crystal-clear voice audio.
          </p>
        </div>

        {/* Accessibility Quick Voice Button */}
        <button
          onClick={toggleMicInput}
          className={`self-start md:self-center px-5 py-3 rounded-xl font-bold flex items-center space-x-2 border-2 transition shadow-md focus:ring-4 focus:ring-yellow-400 ${
            isMicListening 
              ? 'bg-red-600 text-white border-white voice-listening-glow animate-pulse' 
              : 'bg-[#1e3a8a] text-white hover:bg-blue-800 border-[#1e3a8a]'
          }`}
          aria-label={isMicListening ? "Microphone active. Click to finish speaking." : "Ask with Voice. Click and speak your question."}
        >
          {isMicListening ? <Mic className="w-5 h-5 animate-bounce" /> : <Mic className="w-5 h-5" />}
          <span>{isMicListening ? 'Listening to You...' : 'Ask with Voice'}</span>
        </button>
      </div>

      {/* Question Input Card */}
      <div className="bg-white rounded-2xl border-2 border-slate-300 p-6 shadow-sm">
        <form onSubmit={(e) => { e.preventDefault(); handleAsk(); }} className="space-y-4">
          <label htmlFor="ai-question-input" className="block text-base font-bold text-slate-900">
            What topic would you like to study or understand?
          </label>
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <input
                id="ai-question-input"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="e.g. How does photosynthesis work? or Newton's laws..."
                className="w-full px-4 py-3 rounded-xl border-2 border-slate-300 focus:border-[#1e3a8a] focus:ring-4 focus:ring-blue-100 text-slate-900 font-medium placeholder-slate-400 text-base"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="absolute right-3 top-3 text-slate-400 hover:text-slate-600 p-1 focus:ring-2 focus:ring-yellow-400 rounded"
                  aria-label="Clear question text"
                >
                  Clear
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={toggleMicInput}
              className={`px-4 py-3 rounded-xl font-bold border-2 transition flex items-center justify-center space-x-2 focus:ring-4 focus:ring-yellow-400 ${
                isMicListening ? 'bg-red-600 text-white border-red-700' : 'bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-300'
              }`}
              aria-label="Voice input toggle"
            >
              <Mic className="w-5 h-5" />
              <span className="hidden sm:inline">{isMicListening ? 'Stop' : 'Voice'}</span>
            </button>

            <button
              type="submit"
              disabled={loading}
              className="bg-[#1e3a8a] hover:bg-blue-800 text-white font-bold px-6 py-3 rounded-xl border-2 border-[#1e3a8a] transition flex items-center justify-center space-x-2 shadow-sm focus:ring-4 focus:ring-yellow-400 disabled:opacity-50"
            >
              <Send className="w-5 h-5" />
              <span>{loading ? 'Thinking...' : 'Explain Topic'}</span>
            </button>
          </div>
        </form>

        {/* Suggested Sample Topics */}
        <div className="mt-4 pt-4 border-t border-slate-100">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
            Suggested Topics to Try:
          </p>
          <div className="flex flex-wrap gap-2">
            {SAMPLE_TOPICS.map((topic, i) => (
              <button
                key={i}
                type="button"
                onClick={() => {
                  setQuery(topic);
                  handleAsk(topic);
                }}
                className="text-xs font-semibold bg-blue-50 text-[#1e3a8a] hover:bg-blue-100 px-3 py-1.5 rounded-lg border border-blue-200 transition focus:ring-2 focus:ring-yellow-400 text-left"
              >
                "{topic}"
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results Section */}
      {result && (
        <section 
          className="bg-white rounded-2xl border-4 border-[#1e3a8a] shadow-lg p-6 sm:p-8 space-y-6 animate-in fade-in slide-in-from-bottom-3 duration-200"
          aria-labelledby="explanation-heading"
        >
          {/* Top Audio Player Bar */}
          <div className="bg-[#1e3a8a] text-white p-4 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-3">
              <button
                onClick={handlePlayFullExplanation}
                className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold transition focus:ring-4 focus:ring-yellow-400 ${
                  isPlayingAudio ? 'bg-yellow-400 text-blue-950 animate-pulse' : 'bg-white text-[#1e3a8a] hover:bg-blue-50'
                }`}
                aria-label={isPlayingAudio ? "Pause audio narration" : "Listen to full audio explanation"}
              >
                {isPlayingAudio ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-0.5" />}
              </button>
              <div>
                <p className="font-bold text-base text-white">
                  {isPlayingAudio ? 'Speaking Explanation...' : 'Listen to Explanation Aloud'}
                </p>
                <p className="text-xs text-blue-200">
                  Natural synthesized voice with step-by-step pacing
                </p>
              </div>
            </div>

            {/* Playback Speed Controls */}
            <div className="flex items-center space-x-2 bg-blue-900 p-1.5 rounded-lg border border-blue-600">
              <span className="text-xs font-bold text-blue-200 px-1">Speed:</span>
              {[0.75, 1.0, 1.25, 1.5].map((spd) => (
                <button
                  key={spd}
                  onClick={() => handleSpeedChange(spd)}
                  className={`text-xs px-2.5 py-1 rounded font-bold transition focus:ring-2 focus:ring-yellow-400 ${
                    playbackSpeed === spd 
                      ? 'bg-yellow-400 text-blue-950 shadow' 
                      : 'text-blue-100 hover:bg-blue-800'
                  }`}
                  aria-label={`Set speech speed to ${spd}x`}
                >
                  {spd}x
                </button>
              ))}
            </div>
          </div>

          {/* Heading */}
          <div>
            <h2 id="explanation-heading" className="text-2xl sm:text-3xl font-black text-slate-900">
              {result.title}
            </h2>
            <div className="mt-3 p-4 bg-blue-50 rounded-xl border-l-4 border-[#1e3a8a] text-slate-800 font-medium text-base sm:text-lg leading-relaxed">
              {result.summary}
            </div>
          </div>

          {/* Real World Analogy */}
          <div className="bg-amber-50 rounded-xl p-5 border-2 border-amber-300">
            <div className="flex items-center space-x-2 text-amber-900 font-bold mb-2">
              <Lightbulb className="w-5 h-5 text-amber-600" />
              <h3 className="text-base font-bold">Everyday Analogy (Intuitive Picture):</h3>
            </div>
            <p className="text-slate-800 text-base leading-relaxed">
              {result.analogy}
            </p>
          </div>

          {/* Step-by-Step Breakdown */}
          <div>
            <div className="flex items-center space-x-2 text-[#1e3a8a] font-bold mb-4">
              <ListOrdered className="w-5 h-5" />
              <h3 className="text-lg font-bold">Step-by-Step Explanation:</h3>
            </div>
            <ol className="space-y-3" aria-label="Step-by-step breakdown">
              {result.steps.map((st) => (
                <li 
                  key={st.step}
                  className="p-4 rounded-xl border-2 border-slate-200 bg-slate-50/70 hover:bg-blue-50/40 transition flex items-start space-x-4"
                >
                  <span className="w-8 h-8 rounded-full bg-[#1e3a8a] text-white flex items-center justify-center font-bold text-sm shrink-0 mt-0.5">
                    {st.step}
                  </span>
                  <div>
                    <h4 className="font-bold text-slate-900 text-base">
                      {st.title}
                    </h4>
                    <p className="text-slate-700 text-sm sm:text-base mt-1 leading-relaxed">
                      {st.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Key Takeaway */}
          <div className="bg-emerald-50 rounded-xl p-4 border-2 border-emerald-300 flex items-start space-x-3">
            <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-emerald-900 text-sm uppercase tracking-wider">
                Key Takeaway:
              </h4>
              <p className="text-slate-800 font-medium text-base mt-0.5">
                {result.keyTakeaway}
              </p>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
