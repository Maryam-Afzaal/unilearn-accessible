import React, { useState } from 'react';
import { 
  BookOpen, 
  Play, 
  Pause, 
  Volume2, 
  CheckCircle, 
  Layers, 
  Calculator, 
  Sparkles, 
  ArrowRight,
  ListOrdered
} from 'lucide-react';
import { audio } from '../../services/audioService';
import { SAMPLE_MATH_FORMULAS } from '../../services/aiBrain';
import FeatureHeader from '../../components/FeatureHeader';

export default function MathFormulaReader({ onNavigate, onToggleVoice, isVoiceListening }) {
  const [selectedFormula, setSelectedFormula] = useState(SAMPLE_MATH_FORMULAS[0]);
  const [customEquation, setCustomEquation] = useState('');
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [activeStepIndex, setActiveStepIndex] = useState(-1);

  const handleSelectFormula = (formula) => {
    audio.stop();
    setIsPlayingAudio(false);
    setActiveStepIndex(-1);
    setSelectedFormula(formula);
    audio.playClick();
    audio.speak(`Selected ${formula.name}. Press Listen to hear mathematical notation spoken aloud.`);
  };

  const handleCustomTranslate = (e) => {
    e.preventDefault();
    if (!customEquation.trim()) {
      audio.playAlert();
      audio.speak('Please enter a mathematical expression.');
      return;
    }

    audio.playClick();
    // Translate basic symbols to spoken words
    let spoken = customEquation
      .replace(/\^2/g, ' squared')
      .replace(/\^3/g, ' cubed')
      .replace(/\^/g, ' to the power of ')
      .replace(/sqrt/gi, ' square root of ')
      .replace(/\+/g, ' plus ')
      .replace(/-/g, ' minus ')
      .replace(/\*/g, ' multiplied by ')
      .replace(/\//g, ' divided by ')
      .replace(/=/g, ' equals ');

    const newFormula = {
      id: 'custom-' + Date.now(),
      name: `Custom Formula: ${customEquation}`,
      latex: customEquation,
      plainText: customEquation,
      spokenTranslation: spoken,
      explanation: "Custom mathematical notation translated into natural audio phonetics for auditory comprehension.",
      exampleProblem: `Evaluate expression: ${customEquation}`,
      steps: [
        { step: 1, text: `Parse expression: ${spoken}` },
        { step: 2, text: "Group terms according to standard order of operations (Parentheses, Exponents, Multiplication, Division, Addition, Subtraction)." },
        { step: 3, text: "Evaluate each component step-by-step to arrive at final simplified value." }
      ]
    };

    setSelectedFormula(newFormula);
    audio.playSuccess();
    audio.speak(`Mathematical translation ready: ${spoken}`);
  };

  const handlePlayFormulaSpeech = () => {
    if (isPlayingAudio) {
      audio.stop();
      setIsPlayingAudio(false);
      return;
    }

    setIsPlayingAudio(true);
    audio.playChime();

    const fullText = `${selectedFormula.name}. Spoken notation: ${selectedFormula.spokenTranslation}. Practical meaning: ${selectedFormula.explanation}`;
    audio.speak(fullText, {
      onStart: () => setIsPlayingAudio(true),
      onEnd: () => setIsPlayingAudio(false),
      onError: () => setIsPlayingAudio(false)
    });
  };

  const handleSolveStepByStep = () => {
    audio.stop();
    setIsPlayingAudio(true);
    audio.playChime();

    const steps = selectedFormula.steps;
    const speakStep = (idx) => {
      if (idx >= steps.length) {
        setIsPlayingAudio(false);
        setActiveStepIndex(-1);
        audio.playSuccess();
        return;
      }

      setActiveStepIndex(idx);
      const stepText = `Step ${steps[idx].step}: ${steps[idx].text}`;
      audio.speak(stepText, {
        onEnd: () => {
          setTimeout(() => speakStep(idx + 1), 500);
        },
        onError: () => {
          setIsPlayingAudio(false);
          setActiveStepIndex(-1);
        }
      });
    };

    audio.speak(`Solving example: ${selectedFormula.exampleProblem}. Here are the step-by-step calculations.`, {
      onEnd: () => speakStep(0)
    });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      {/* Global Accessible Feature Nav Header */}
      <FeatureHeader 
        currentFeatureId="math-reader" 
        onNavigate={onNavigate} 
        onToggleVoice={onToggleVoice} 
        isVoiceListening={isVoiceListening} 
      />

      {/* Header */}
      <div className="border-b-2 border-slate-200 pb-6">
        <div className="inline-flex items-center space-x-2 bg-blue-100 text-[#1e3a8a] px-3 py-1 rounded-md text-xs font-bold uppercase mb-2">
          <BookOpen className="w-4 h-4" />
          <span>Feature 5: Math & Formula Reader</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
          Spoken Math Translator & Step-by-Step Solver
        </h1>
        <p className="text-slate-600 mt-2 text-base max-w-3xl">
          Standard screen readers fumble heavily on mathematical symbols like square roots, fractions, exponents, and integrals. Our Math Reader translates mathematical notation into natural human speech and explains solving steps.
        </p>
      </div>

      {/* Preset Formulas Grid */}
      <div className="bg-white rounded-2xl border-2 border-slate-300 p-6 shadow-sm space-y-4">
        <h2 className="text-base font-bold text-slate-900 flex items-center space-x-2">
          <Calculator className="w-5 h-5 text-[#1e3a8a]" />
          <span>Choose a Preset Equation or Enter Your Own:</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
          {SAMPLE_MATH_FORMULAS.map((formula) => {
            const isSelected = selectedFormula.id === formula.id;
            return (
              <button
                key={formula.id}
                onClick={() => handleSelectFormula(formula)}
                className={`p-4 rounded-xl border-2 text-left transition flex flex-col justify-between focus:ring-4 focus:ring-yellow-400 ${
                  isSelected 
                    ? 'border-[#1e3a8a] bg-blue-50/90 shadow ring-2 ring-blue-300 font-bold' 
                    : 'border-slate-200 hover:border-blue-300 bg-white'
                }`}
                aria-pressed={isSelected}
                aria-label={`Select formula: ${formula.name}`}
              >
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">
                    {formula.name}
                  </h3>
                  <code className="text-xs bg-slate-100 text-[#1e3a8a] px-2 py-0.5 rounded font-mono block mt-2 truncate">
                    {formula.plainText}
                  </code>
                </div>
                <span className="text-[11px] text-slate-500 mt-3 block">
                  Click to listen
                </span>
              </button>
            );
          })}
        </div>

        {/* Custom Math Input Form */}
        <form onSubmit={handleCustomTranslate} className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <input
              type="text"
              value={customEquation}
              onChange={(e) => setCustomEquation(e.target.value)}
              placeholder="e.g. 3x^2 + 7x - 4 = 0 or sqrt(a^2 + b^2)"
              className="w-full px-4 py-2.5 rounded-xl border-2 border-slate-300 focus:border-[#1e3a8a] text-slate-900 font-mono text-sm"
              aria-label="Enter mathematical equation to translate to speech"
            />
          </div>
          <button
            type="submit"
            className="bg-[#1e3a8a] hover:bg-blue-800 text-white font-bold px-5 py-2.5 rounded-xl text-sm transition flex items-center justify-center space-x-2 focus:ring-4 focus:ring-yellow-400"
          >
            <Sparkles className="w-4 h-4" />
            <span>Translate Expression</span>
          </button>
        </form>
      </div>

      {/* Main Math Speech Console */}
      <section 
        className="bg-white rounded-2xl border-4 border-[#1e3a8a] shadow-lg p-6 sm:p-8 space-y-6"
        aria-labelledby="math-heading"
      >
        {/* Top Playback Banner */}
        <div className="bg-[#1e3a8a] text-white p-5 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <button
              onClick={handlePlayFormulaSpeech}
              className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold transition focus:ring-4 focus:ring-yellow-400 ${
                isPlayingAudio ? 'bg-yellow-400 text-blue-950 animate-pulse' : 'bg-white text-[#1e3a8a] hover:bg-blue-50'
              }`}
              aria-label={isPlayingAudio ? "Pause mathematical speech" : "Listen to spoken formula and meaning"}
            >
              {isPlayingAudio ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-0.5" />}
            </button>
            <div>
              <p className="font-bold text-base text-white">
                {isPlayingAudio ? 'Speaking Math Notation...' : 'Listen to Spoken Formula'}
              </p>
              <p className="text-xs text-blue-200">
                Natural mathematical speech syntax
              </p>
            </div>
          </div>

          <button
            onClick={handleSolveStepByStep}
            className="bg-yellow-400 hover:bg-yellow-300 text-blue-950 font-black px-5 py-2.5 rounded-lg transition shadow flex items-center space-x-2 text-sm focus:ring-4 focus:ring-white"
            aria-label="Solve example problem step-by-step with voice narration"
          >
            <ListOrdered className="w-4 h-4" />
            <span>Solve Step-by-Step with Voice</span>
          </button>
        </div>

        {/* Formula Title & Notation Boxes */}
        <div>
          <h2 id="math-heading" className="text-2xl sm:text-3xl font-black text-slate-900">
            {selectedFormula.name}
          </h2>

          <div className="mt-4 p-5 bg-slate-900 text-white rounded-xl font-mono text-xl sm:text-2xl text-center tracking-wide border-2 border-slate-700 shadow-inner">
            {selectedFormula.plainText}
          </div>
        </div>

        {/* Natural Spoken Translation Box */}
        <div className="p-5 rounded-xl bg-blue-50 border-2 border-blue-300 space-y-2">
          <div className="flex items-center space-x-2 text-[#1e3a8a] font-bold text-sm uppercase tracking-wider">
            <Volume2 className="w-5 h-5 text-[#1e3a8a]" />
            <span>Spoken Verbal Translation (How AI Speaks It):</span>
          </div>
          <p className="text-slate-900 text-base sm:text-lg font-semibold leading-relaxed">
            "{selectedFormula.spokenTranslation}"
          </p>
        </div>

        {/* Practical Meaning */}
        <div className="p-4 rounded-xl bg-slate-50 border-2 border-slate-200">
          <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wider mb-1">
            Intuitive Conceptual Meaning:
          </h3>
          <p className="text-slate-700 text-base leading-relaxed">
            {selectedFormula.explanation}
          </p>
        </div>

        {/* Step-by-Step Solver Cards */}
        {selectedFormula.steps && selectedFormula.steps.length > 0 && (
          <div className="space-y-4 pt-4 border-t border-slate-200">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-black text-slate-900">
                Worked Example: {selectedFormula.exampleProblem}
              </h3>
              <span className="text-xs font-semibold text-[#1e3a8a] bg-blue-100 px-2.5 py-1 rounded">
                {selectedFormula.steps.length} Steps
              </span>
            </div>

            <div className="space-y-3">
              {selectedFormula.steps.map((st, idx) => {
                const isActive = activeStepIndex === idx;
                return (
                  <div
                    key={idx}
                    className={`p-4 rounded-xl border-2 transition flex items-start space-x-3 ${
                      isActive 
                        ? 'border-[#1e3a8a] bg-blue-100/70 shadow-md ring-2 ring-[#1e3a8a]' 
                        : 'border-slate-200 bg-white hover:bg-slate-50'
                    }`}
                  >
                    <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 ${
                      isActive ? 'bg-[#1e3a8a] text-white' : 'bg-slate-200 text-slate-800'
                    }`}>
                      {st.step}
                    </span>
                    <p className={`text-base font-medium ${isActive ? 'text-blue-950 font-bold' : 'text-slate-800'}`}>
                      {st.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
