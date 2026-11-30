import React, { useState, useEffect } from 'react';
import { 
  HelpCircle, 
  Volume2, 
  Mic, 
  Play, 
  RotateCcw, 
  CheckCircle, 
  XCircle, 
  ArrowRight, 
  Sparkles, 
  Award,
  Keyboard
} from 'lucide-react';
import { audio } from '../../services/audioService';
import { SAMPLE_QUIZZES } from '../../services/aiBrain';
import FeatureHeader from '../../components/FeatureHeader';

export default function AccessibleQuiz({ onNavigate, onToggleVoice, isVoiceListening }) {
  const [selectedQuiz, setSelectedQuiz] = useState(SAMPLE_QUIZZES[0]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswerKey, setSelectedAnswerKey] = useState(null);
  const [answerSubmitted, setAnswerSubmitted] = useState(false);
  const [userScore, setUserScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [isListeningVoiceAnswer, setIsListeningVoiceAnswer] = useState(false);

  const currentQ = selectedQuiz.questions[currentQuestionIndex];

  // Auto-read question and options when index changes
  const readCurrentQuestion = () => {
    if (!currentQ) return;
    audio.stop();
    audio.playChime();

    const optionsText = currentQ.options
      .map(o => `Option ${o.key}: ${o.text}.`)
      .join(' ');
    
    const speech = `Question ${currentQuestionIndex + 1} of ${selectedQuiz.questions.length}. ${currentQ.question}. ${optionsText} Press keys 1 through 4, click an option, or click Voice Answer.`;
    
    audio.speak(speech);
  };

  useEffect(() => {
    readCurrentQuestion();
    setSelectedAnswerKey(null);
    setAnswerSubmitted(false);
  }, [currentQuestionIndex, selectedQuiz]);

  // Keyboard navigation for answers (A/B/C/D or 1/2/3/4)
  useEffect(() => {
    function handleKeyDown(e) {
      if (answerSubmitted || quizFinished) return;
      const key = e.key.toUpperCase();
      
      let matched = null;
      if (key === '1' || key === 'A') matched = 'A';
      if (key === '2' || key === 'B') matched = 'B';
      if (key === '3' || key === 'C') matched = 'C';
      if (key === '4' || key === 'D') matched = 'D';

      if (matched) {
        handleSelectAnswer(matched);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [answerSubmitted, quizFinished, currentQ]);

  const handleSelectAnswer = (optionKey) => {
    setSelectedAnswerKey(optionKey);
    audio.playClick();
    const opt = currentQ.options.find(o => o.key === optionKey);
    audio.speak(`Selected Option ${optionKey}: ${opt?.text}`);
  };

  const handleSubmitAnswer = () => {
    if (!selectedAnswerKey) {
      audio.playAlert();
      audio.speak('Please choose an answer first.');
      return;
    }

    const selectedOption = currentQ.options.find(o => o.key === selectedAnswerKey);
    const isCorrect = selectedOption.isCorrect;
    setAnswerSubmitted(true);

    if (isCorrect) {
      setUserScore(prev => prev + 1);
      audio.playSuccess();
      audio.speak(`Correct! ${currentQ.explanation}`);
    } else {
      audio.playAlert();
      const correctOpt = currentQ.options.find(o => o.isCorrect);
      audio.speak(`Incorrect. The correct answer was Option ${correctOpt.key}: ${correctOpt.text}. Explanation: ${currentQ.explanation}`);
    }
  };

  const handleNextQuestion = () => {
    audio.playClick();
    if (currentQuestionIndex + 1 < selectedQuiz.questions.length) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setQuizFinished(true);
      const finalScore = userScore + (currentQ.options.find(o => o.key === selectedAnswerKey)?.isCorrect ? 1 : 0);
      const totalQ = selectedQuiz.questions.length;
      audio.playSuccess();
      audio.speak(`Quiz complete! You scored ${finalScore} out of ${totalQ}. Excellent effort!`);
    }
  };

  const handleRestartQuiz = () => {
    audio.playClick();
    setCurrentQuestionIndex(0);
    setSelectedAnswerKey(null);
    setAnswerSubmitted(false);
    setUserScore(0);
    setQuizFinished(false);
    audio.speak('Quiz restarted from question 1.');
  };

  const handleVoiceAnswer = () => {
    setIsListeningVoiceAnswer(true);
    audio.speak('Listening for your answer. Say Option A, B, C, or D.', {
      onEnd: () => {
        audio.startListening({
          onFinal: (spoken) => {
            setIsListeningVoiceAnswer(false);
            const lower = spoken.toLowerCase();
            let chosen = null;

            if (lower.includes('a') || lower.includes('one') || lower.includes('first')) chosen = 'A';
            else if (lower.includes('b') || lower.includes('two') || lower.includes('second')) chosen = 'B';
            else if (lower.includes('c') || lower.includes('three') || lower.includes('third')) chosen = 'C';
            else if (lower.includes('d') || lower.includes('four') || lower.includes('fourth')) chosen = 'D';

            if (chosen) {
              handleSelectAnswer(chosen);
            } else {
              audio.playAlert();
              audio.speak(`Could not match: ${spoken}. Please try again or press keys 1 through 4.`);
            }
          },
          onError: () => setIsListeningVoiceAnswer(false),
          onEnd: () => setIsListeningVoiceAnswer(false)
        });
      }
    });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      {/* Global Accessible Feature Nav Header */}
      <FeatureHeader 
        currentFeatureId="accessible-quiz" 
        onNavigate={onNavigate} 
        onToggleVoice={onToggleVoice} 
        isVoiceListening={isVoiceListening} 
      />

      {/* Header */}
      <div className="border-b-2 border-slate-200 pb-6">
        <div className="inline-flex items-center space-x-2 bg-blue-100 text-[#1e3a8a] px-3 py-1 rounded-md text-xs font-bold uppercase mb-2">
          <HelpCircle className="w-4 h-4" />
          <span>Feature 7: Accessible Audio Quizzes</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
          Audio-First Practice with Voice & Keyboard Answers
        </h1>
        <p className="text-slate-600 mt-2 text-base max-w-3xl">
          Questions and answer choices are narrated automatically. Blind students can answer by speaking into the microphone ("Option B") or pressing keys 1, 2, 3, or 4, with immediate spoken explanations.
        </p>
      </div>

      {/* Quiz Picker Bar */}
      <div className="bg-white rounded-2xl border-2 border-slate-300 p-5 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#1e3a8a] block">
            Select Quiz Subject:
          </span>
          <div className="flex flex-wrap gap-2 mt-2">
            {SAMPLE_QUIZZES.map((quiz) => {
              const isSelected = selectedQuiz.id === quiz.id;
              return (
                <button
                  key={quiz.id}
                  onClick={() => {
                    setSelectedQuiz(quiz);
                    setCurrentQuestionIndex(0);
                    setSelectedAnswerKey(null);
                    setAnswerSubmitted(false);
                    setUserScore(0);
                    setQuizFinished(false);
                    audio.playClick();
                  }}
                  className={`px-4 py-2 rounded-xl text-sm font-bold border-2 transition focus:ring-4 focus:ring-yellow-400 ${
                    isSelected 
                      ? 'bg-[#1e3a8a] text-white border-[#1e3a8a] shadow' 
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-300'
                  }`}
                  aria-pressed={isSelected}
                >
                  {quiz.topic}
                </button>
              );
            })}
          </div>
        </div>

        <button
          onClick={readCurrentQuestion}
          className="bg-blue-50 hover:bg-blue-100 text-[#1e3a8a] px-4 py-2.5 rounded-xl border-2 border-blue-300 font-bold text-sm flex items-center space-x-2 transition focus:ring-4 focus:ring-yellow-400"
          aria-label="Repeat reading of the current question"
        >
          <Volume2 className="w-4 h-4" />
          <span>Repeat Question (Audio)</span>
        </button>
      </div>

      {/* Quiz Console Box */}
      {quizFinished ? (
        <div className="bg-white rounded-2xl border-4 border-[#1e3a8a] p-8 sm:p-12 text-center shadow-lg space-y-6">
          <div className="w-20 h-20 rounded-full bg-blue-100 text-[#1e3a8a] flex items-center justify-center mx-auto shadow-inner">
            <Award className="w-10 h-10" />
          </div>

          <h2 className="text-3xl font-black text-slate-900">
            Quiz Completed!
          </h2>

          <div className="p-6 bg-blue-50 rounded-2xl border-2 border-blue-200 max-w-md mx-auto">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Your Final Score:
            </p>
            <p className="text-5xl font-black text-[#1e3a8a] my-2">
              {userScore} / {selectedQuiz.questions.length}
            </p>
            <p className="text-sm font-semibold text-slate-700">
              {Math.round((userScore / selectedQuiz.questions.length) * 100)}% Mastery Achieved
            </p>
          </div>

          <div className="flex justify-center space-x-4">
            <button
              onClick={handleRestartQuiz}
              className="bg-[#1e3a8a] text-white hover:bg-blue-800 font-bold px-6 py-3 rounded-xl transition shadow flex items-center space-x-2 focus:ring-4 focus:ring-yellow-400"
            >
              <RotateCcw className="w-5 h-5" />
              <span>Retake This Quiz</span>
            </button>
          </div>
        </div>
      ) : (
        <section 
          className="bg-white rounded-2xl border-4 border-[#1e3a8a] shadow-lg p-6 sm:p-8 space-y-6"
          aria-labelledby="quiz-question-heading"
        >
          {/* Status Header */}
          <div className="flex items-center justify-between pb-4 border-b border-slate-200">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1e3a8a] bg-blue-50 px-3 py-1.5 rounded-lg border border-blue-200">
              Question {currentQuestionIndex + 1} of {selectedQuiz.questions.length}
            </span>

            <div className="flex items-center space-x-3">
              <span className="text-xs font-bold text-slate-600 hidden sm:inline">
                Press 1-4 or speak answer
              </span>
              <button
                onClick={handleVoiceAnswer}
                className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center space-x-2 border-2 transition focus:ring-4 focus:ring-yellow-400 ${
                  isListeningVoiceAnswer 
                    ? 'bg-red-600 text-white voice-listening-glow animate-pulse' 
                    : 'bg-[#1e3a8a] text-white hover:bg-blue-800'
                }`}
                aria-label={isListeningVoiceAnswer ? "Listening to your answer..." : "Answer with Voice"}
              >
                <Mic className="w-4 h-4" />
                <span>{isListeningVoiceAnswer ? 'Listening...' : 'Voice Answer'}</span>
              </button>
            </div>
          </div>

          {/* Question Text */}
          <div>
            <h2 id="quiz-question-heading" className="text-xl sm:text-2xl font-black text-slate-900 leading-snug">
              {currentQ.question}
            </h2>
          </div>

          {/* Options Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" role="radiogroup" aria-label="Answer options">
            {currentQ.options.map((opt) => {
              const isSelected = selectedAnswerKey === opt.key;
              const isCorrectOpt = opt.isCorrect;

              let styleClasses = 'border-slate-300 bg-white hover:border-[#1e3a8a] hover:bg-blue-50/40 text-slate-900';
              if (isSelected && !answerSubmitted) {
                styleClasses = 'border-[#1e3a8a] bg-blue-100/80 shadow ring-2 ring-[#1e3a8a] text-blue-950 font-bold';
              } else if (answerSubmitted) {
                if (isCorrectOpt) {
                  styleClasses = 'border-emerald-600 bg-emerald-50 text-emerald-950 font-bold ring-2 ring-emerald-500';
                } else if (isSelected && !isCorrectOpt) {
                  styleClasses = 'border-red-600 bg-red-50 text-red-950 line-through ring-2 ring-red-400';
                }
              }

              return (
                <button
                  key={opt.key}
                  role="radio"
                  aria-checked={isSelected}
                  disabled={answerSubmitted}
                  onClick={() => handleSelectAnswer(opt.key)}
                  className={`p-4 rounded-xl border-2 text-left transition flex items-center justify-between focus:ring-4 focus:ring-yellow-400 ${styleClasses}`}
                >
                  <div className="flex items-center space-x-3">
                    <span className="w-8 h-8 rounded-lg bg-blue-100 text-[#1e3a8a] font-black text-sm flex items-center justify-center shrink-0">
                      {opt.key}
                    </span>
                    <span className="text-base font-medium">
                      {opt.text}
                    </span>
                  </div>

                  {answerSubmitted && isCorrectOpt && (
                    <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                  )}
                  {answerSubmitted && isSelected && !isCorrectOpt && (
                    <XCircle className="w-5 h-5 text-red-600 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Feedback & Actions Bar */}
          <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-slate-500 flex items-center space-x-1.5">
              <Keyboard className="w-4 h-4 text-[#1e3a8a]" />
              <span>Keyboard: Keys 1 to 4 select options A to D</span>
            </div>

            <div className="flex items-center space-x-3 w-full sm:w-auto">
              {!answerSubmitted ? (
                <button
                  onClick={handleSubmitAnswer}
                  className="w-full sm:w-auto bg-[#1e3a8a] hover:bg-blue-800 text-white font-bold px-6 py-3 rounded-xl transition shadow flex items-center justify-center space-x-2 focus:ring-4 focus:ring-yellow-400"
                >
                  <span>Submit Answer</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={handleNextQuestion}
                  className="w-full sm:w-auto bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-6 py-3 rounded-xl transition shadow flex items-center justify-center space-x-2 focus:ring-4 focus:ring-yellow-400"
                >
                  <span>{currentQuestionIndex + 1 < selectedQuiz.questions.length ? 'Next Question' : 'View Results'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
