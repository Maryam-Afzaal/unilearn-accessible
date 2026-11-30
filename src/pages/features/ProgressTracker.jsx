import React, { useState } from 'react';
import { 
  TrendingUp, 
  Volume2, 
  Award, 
  CheckCircle, 
  Flame, 
  Clock, 
  BookOpen, 
  HelpCircle, 
  ArrowRight,
  Sparkles,
  AlertCircle
} from 'lucide-react';
import { audio } from '../../services/audioService';
import { INITIAL_STUDENT_PROGRESS } from '../../services/aiBrain';
import FeatureHeader from '../../components/FeatureHeader';

export default function ProgressTracker({ currentUser, onNavigate, onToggleVoice, isVoiceListening }) {
  const [progress, setProgress] = useState({
    ...INITIAL_STUDENT_PROGRESS,
    studentName: currentUser?.name || INITIAL_STUDENT_PROGRESS.studentName
  });
  const [isReadingSummary, setIsReadingSummary] = useState(false);

  const handleReadSummary = () => {
    if (isReadingSummary) {
      audio.stop();
      setIsReadingSummary(false);
      return;
    }

    audio.stop();
    setIsReadingSummary(true);
    audio.playChime();

    const summarySpeech = `Hello ${progress.studentName}. Here is your learning progress update. Your overall mastery score is ${progress.overallProgress} percent. You have completed ${progress.lessonsCompleted} audio lessons and taken ${progress.quizzesTaken} quizzes, maintaining an average score of ${progress.averageQuizScore} percent. You have logged ${progress.audioStudyHours} hours of voice study, and your daily learning streak is ${progress.currentStreakDays} days. Top strength: ${progress.strengths.join(', ')}. Key suggestion: ${progress.recommendations[0]}`;

    audio.speak(summarySpeech, {
      onStart: () => setIsReadingSummary(true),
      onEnd: () => setIsReadingSummary(false),
      onError: () => setIsReadingSummary(false)
    });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      {/* Global Accessible Feature Nav Header */}
      <FeatureHeader 
        currentFeatureId="progress-tracker" 
        onNavigate={onNavigate} 
        onToggleVoice={onToggleVoice} 
        isVoiceListening={isVoiceListening} 
      />

      {/* Header */}
      <div className="border-b-2 border-slate-200 pb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 bg-blue-100 text-[#1e3a8a] px-3 py-1 rounded-md text-xs font-bold uppercase mb-2">
            <TrendingUp className="w-4 h-4" />
            <span>Feature 8: Learning Progress Tracker</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Accessible Student Analytics & Audio Reports
          </h1>
          <p className="text-slate-600 mt-2 text-base max-w-2xl">
            Track completed audio lessons, review quiz scores, and receive tailored voice recommendations to help you study independently.
          </p>
        </div>

        <button
          onClick={handleReadSummary}
          className={`self-start sm:self-center px-5 py-3 rounded-xl font-bold flex items-center space-x-2 border-2 transition shadow focus:ring-4 focus:ring-yellow-400 ${
            isReadingSummary 
              ? 'bg-yellow-400 text-blue-950 border-yellow-500 animate-pulse' 
              : 'bg-[#1e3a8a] text-white hover:bg-blue-800 border-[#1e3a8a]'
          }`}
          aria-label={isReadingSummary ? "Pause audio progress summary" : "Listen to full audio progress report"}
        >
          <Volume2 className="w-5 h-5" />
          <span>{isReadingSummary ? 'Reading Report...' : 'Read Progress Aloud'}</span>
        </button>
      </div>

      {/* Hero Metric Cards Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border-2 border-slate-300 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Completed Lessons</span>
            <BookOpen className="w-4 h-4 text-[#1e3a8a]" />
          </div>
          <p className="text-3xl font-black text-[#1e3a8a]">
            {progress.lessonsCompleted}
          </p>
          <p className="text-xs text-slate-600 mt-1">Audio modules finished</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border-2 border-slate-300 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Average Quiz Score</span>
            <Award className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-3xl font-black text-emerald-600">
            {progress.averageQuizScore}%
          </p>
          <p className="text-xs text-slate-600 mt-1">Across 8 assessments</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border-2 border-slate-300 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Audio Study Time</span>
            <Clock className="w-4 h-4 text-[#1e3a8a]" />
          </div>
          <p className="text-3xl font-black text-slate-900">
            {progress.audioStudyHours} <span className="text-base font-semibold">hrs</span>
          </p>
          <p className="text-xs text-slate-600 mt-1">Hands-free listening</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border-2 border-slate-300 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Active Streak</span>
            <Flame className="w-4 h-4 text-amber-500" />
          </div>
          <p className="text-3xl font-black text-amber-600">
            {progress.currentStreakDays} <span className="text-base font-semibold">days</span>
          </p>
          <p className="text-xs text-slate-600 mt-1">Consistent daily study</p>
        </div>
      </div>

      {/* Strengths & Improvement Suggestions Side by Side */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Strengths */}
        <div className="bg-white rounded-2xl border-2 border-slate-300 p-6 shadow-sm space-y-4">
          <h2 className="text-lg font-black text-slate-900 flex items-center space-x-2">
            <CheckCircle className="w-5 h-5 text-emerald-600" />
            <span>Mastered Topics & Strengths</span>
          </h2>
          <div className="space-y-2.5">
            {progress.strengths.map((str, idx) => (
              <div 
                key={idx}
                className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-between text-emerald-950 font-bold text-sm"
              >
                <span>{str}</span>
                <span className="text-xs font-semibold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded">
                  95%+ Score
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Personalized Recommendations */}
        <div className="bg-white rounded-2xl border-2 border-slate-300 p-6 shadow-sm space-y-4">
          <h2 className="text-lg font-black text-slate-900 flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-[#1e3a8a]" />
            <span>AI Personalized Suggestions</span>
          </h2>
          <div className="space-y-2.5">
            {progress.recommendations.map((rec, idx) => (
              <div 
                key={idx}
                className="p-3.5 rounded-xl bg-blue-50 border border-blue-200 flex items-start space-x-3 text-slate-800 text-sm font-medium"
              >
                <AlertCircle className="w-5 h-5 text-[#1e3a8a] shrink-0 mt-0.5" />
                <span>{rec}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity Log */}
      <div className="bg-white rounded-2xl border-4 border-[#1e3a8a] p-6 sm:p-8 shadow-lg space-y-4">
        <h2 className="text-xl font-black text-slate-900">
          Recent Learning Activities
        </h2>
        <div className="divide-y divide-slate-200">
          {progress.recentActivities.map((act, i) => (
            <div key={i} className="py-3.5 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <span className="text-xs font-bold uppercase tracking-wider bg-blue-100 text-[#1e3a8a] px-2 py-1 rounded">
                  {act.type}
                </span>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">{act.title}</h3>
                  <span className="text-xs text-slate-500">{act.timestamp}</span>
                </div>
              </div>
              <span className="text-xs font-bold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-md">
                {act.score || act.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
