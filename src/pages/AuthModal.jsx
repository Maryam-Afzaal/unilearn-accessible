import React, { useState } from 'react';
import { 
  X, 
  User, 
  Lock, 
  Mail, 
  CheckCircle, 
  Eye, 
  EyeOff, 
  Volume2, 
  ShieldCheck, 
  Headphones, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { audio } from '../services/audioService';

export default function AuthModal({ isOpen, onClose, onLoginSuccess }) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [userRole, setUserRole] = useState('blind_student');
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setErrorMsg('Please fill in both email and password.');
      audio.playAlert();
      audio.speak('Please fill in both email and password.');
      return;
    }

    if (isSignUp && !fullName) {
      setErrorMsg('Please enter your full name.');
      audio.playAlert();
      audio.speak('Please enter your full name.');
      return;
    }

    audio.playSuccess();
    const userObj = {
      name: isSignUp ? fullName : (email.split('@')[0] || 'Ali Raza'),
      email: email,
      role: userRole
    };

    const welcomeMsg = isSignUp 
      ? `Welcome to UniLearn, ${userObj.name}! Your accessible student profile is ready.`
      : `Welcome back, ${userObj.name}! You are logged in.`;
    
    audio.speak(welcomeMsg);
    onLoginSuccess(userObj);
    onClose();
  };

  const handleQuickDemo = () => {
    audio.playSuccess();
    const demoUser = {
      name: 'Ali Raza',
      email: 'ali.student@unilearn.edu',
      role: 'blind_student'
    };
    audio.speak('Logged in with Demo Blind Student Account. Welcome, Ali!');
    onLoginSuccess(demoUser);
    onClose();
  };

  const speakFormStatus = () => {
    const text = isSignUp 
      ? "You are on the Create Account form. It has inputs for full name, email, password, and role."
      : "You are on the Login form. Enter your email and password, or click Quick Demo Student Login.";
    audio.speak(text);
  };

  return (
    <div 
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
    >
      {/* 2 Small Containers Side by Side Container */}
      <div className="bg-white rounded-2xl shadow-2xl border-4 border-[#1e3a8a] max-w-4xl w-full overflow-hidden grid grid-cols-1 md:grid-cols-2 relative animate-in fade-in zoom-in-95 duration-200">
        
        {/* Close Button */}
        <button
          onClick={() => {
            audio.playClick();
            onClose();
          }}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 focus:outline-none focus:ring-4 focus:ring-yellow-400"
          aria-label="Close Login and Signup modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* CONTAINER 1: Form Container (Side 1) */}
        <div className="p-6 sm:p-8 flex flex-col justify-between bg-white text-slate-900">
          <div>
            {/* Header with Speech Prompt */}
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#1e3a8a] bg-blue-50 px-2.5 py-1 rounded-md border border-blue-200">
                {isSignUp ? 'New Student Registration' : 'Student & Educator Access'}
              </span>
              <button
                type="button"
                onClick={speakFormStatus}
                className="text-xs text-[#1e3a8a] hover:underline flex items-center space-x-1 font-semibold focus:ring-2 focus:ring-yellow-400 p-1 rounded"
                aria-label="Listen to audio instructions for this form"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>Listen Instructions</span>
              </button>
            </div>

            <h2 id="auth-modal-title" className="text-2xl sm:text-3xl font-black text-slate-900">
              {isSignUp ? 'Create Your Account' : 'Welcome to UniLearn'}
            </h2>
            <p className="text-sm text-slate-600 mt-1 mb-6">
              {isSignUp 
                ? 'Join thousands of visually impaired students learning independently with AI voice assistance.'
                : 'Log in to access your saved lessons, quizzes, diagrams, and personalized voice assistant.'}
            </p>

            {errorMsg && (
              <div 
                className="mb-4 p-3 rounded-lg bg-red-50 border-2 border-red-400 text-red-800 text-sm font-semibold flex items-center space-x-2"
                role="alert"
                aria-live="polite"
              >
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {isSignUp && (
                <div>
                  <label htmlFor="reg-name" className="block text-sm font-bold text-slate-900 mb-1">
                    Full Name <span className="text-red-600">*</span>
                  </label>
                  <div className="relative">
                    <User className="w-5 h-5 text-slate-400 absolute left-3 top-3" aria-hidden="true" />
                    <input
                      id="reg-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Ali Raza"
                      required={isSignUp}
                      className="w-full pl-10 pr-4 py-2.5 rounded-lg border-2 border-slate-300 focus:border-[#1e3a8a] focus:ring-4 focus:ring-blue-100 text-slate-900 font-medium placeholder-slate-400"
                    />
                  </div>
                </div>
              )}

              <div>
                <label htmlFor="reg-email" className="block text-sm font-bold text-slate-900 mb-1">
                  Email Address <span className="text-red-600">*</span>
                </label>
                <div className="relative">
                  <Mail className="w-5 h-5 text-slate-400 absolute left-3 top-3" aria-hidden="true" />
                  <input
                    id="reg-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="student@example.com"
                    required
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg border-2 border-slate-300 focus:border-[#1e3a8a] focus:ring-4 focus:ring-blue-100 text-slate-900 font-medium placeholder-slate-400"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="reg-password" className="block text-sm font-bold text-slate-900 mb-1">
                  Password <span className="text-red-600">*</span>
                </label>
                <div className="relative">
                  <Lock className="w-5 h-5 text-slate-400 absolute left-3 top-3" aria-hidden="true" />
                  <input
                    id="reg-password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                    className="w-full pl-10 pr-10 py-2.5 rounded-lg border-2 border-slate-300 focus:border-[#1e3a8a] focus:ring-4 focus:ring-blue-100 text-slate-900 font-medium placeholder-slate-400"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3 text-slate-500 hover:text-slate-800 focus:ring-2 focus:ring-yellow-400 p-0.5 rounded"
                    aria-label={showPassword ? "Hide password characters" : "Show password characters"}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {isSignUp && (
                <div>
                  <label htmlFor="user-role" className="block text-sm font-bold text-slate-900 mb-1">
                    I am a:
                  </label>
                  <select
                    id="user-role"
                    value={userRole}
                    onChange={(e) => setUserRole(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-lg border-2 border-slate-300 focus:border-[#1e3a8a] text-slate-900 font-medium"
                  >
                    <option value="blind_student">Blind / Visually Impaired Student</option>
                    <option value="deaf_student">Deaf / Hard of Hearing / Non-Verbal Student</option>
                    <option value="adhd_student">Neurodivergent Student (ADHD Focus Profile)</option>
                    <option value="autism_student">Neurodivergent Student (Autism Spectrum)</option>
                    <option value="educator">Special Education Teacher / Accessibility Aide</option>
                    <option value="parent">Parent / Guardian</option>
                  </select>
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-[#1e3a8a] hover:bg-[#1e40af] text-white font-bold py-3 rounded-lg border-2 border-[#1e3a8a] shadow-md transition flex items-center justify-center space-x-2 focus:ring-4 focus:ring-yellow-400 text-base"
              >
                <span>{isSignUp ? 'Create Free Student Account' : 'Sign In Now'}</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>

            {/* Quick Demo Student Button */}
            <div className="mt-3">
              <button
                type="button"
                onClick={handleQuickDemo}
                className="w-full bg-blue-50 hover:bg-blue-100 text-[#1e3a8a] font-bold py-2.5 rounded-lg border-2 border-blue-300 transition text-sm flex items-center justify-center space-x-2 focus:ring-4 focus:ring-yellow-400"
                aria-label="One-click demo student login as Ali Raza"
              >
                <Sparkles className="w-4 h-4 text-[#1e3a8a]" />
                <span>One-Click Demo Student Login</span>
              </button>
            </div>
          </div>

          {/* Toggle between Login and Sign Up */}
          <div className="mt-6 pt-4 border-t border-slate-200 text-center">
            <p className="text-sm text-slate-600">
              {isSignUp ? 'Already have an account?' : "Don't have an account yet?"}
              {' '}
              <button
                type="button"
                onClick={() => {
                  audio.playClick();
                  setIsSignUp(!isSignUp);
                  setErrorMsg('');
                  audio.speak(isSignUp ? 'Switched to Login' : 'Switched to Sign Up');
                }}
                className="font-bold text-[#1e3a8a] hover:underline focus:ring-2 focus:ring-yellow-400 rounded px-1"
              >
                {isSignUp ? 'Sign In' : 'Create Free Account'}
              </button>
            </p>
          </div>
        </div>

        {/* CONTAINER 2: Visual Picture & Accessible Info (Side 2) */}
        <div className="bg-[#1e3a8a] text-white p-6 sm:p-8 flex flex-col justify-between relative border-t-4 md:border-t-0 md:border-l-4 border-[#172554]">
          
          {/* Subtle Decorative Pattern */}
          <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]"></div>

          <div className="relative z-10">
            {/* Accessible Audio Badge */}
            <div className="inline-flex items-center space-x-2 bg-blue-900/80 border border-blue-400 text-yellow-300 px-3 py-1.5 rounded-full text-xs font-bold mb-6">
              <Headphones className="w-4 h-4" />
              <span>Accessible Audio Experience</span>
            </div>

            <h3 className="text-xl sm:text-2xl font-black text-white leading-snug">
              Learn Freely Without Vision Barriers
            </h3>
            
            <p className="text-blue-100 text-sm mt-3 leading-relaxed">
              UniLearn empowers blind students to study independently. Our AI assistant reads complex formulas, describes diagrams step-by-step, and responds to your voice in real time.
            </p>

            {/* Picture / Visual Demonstration with tactile high-contrast representation */}
            <div className="mt-6 bg-blue-950/70 border-2 border-blue-400 rounded-xl p-4 text-center">
              <div className="relative mx-auto w-36 h-36 rounded-full bg-blue-900 flex items-center justify-center border-4 border-yellow-400 shadow-inner">
                <Volume2 className="w-16 h-16 text-yellow-300 animate-pulse" />
                <div className="absolute -bottom-2 bg-yellow-400 text-blue-950 font-black text-xs px-2.5 py-0.5 rounded-full uppercase shadow">
                  Voice Powered
                </div>
              </div>
              <p className="text-xs text-blue-200 mt-4 italic font-medium">
                "Speak your questions, listen to answers, and master any subject."
              </p>
            </div>

            {/* Accessibility Features Checklist */}
            <div className="mt-6 space-y-2.5 text-xs text-blue-100 font-medium">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-yellow-300 shrink-0" />
                <span>Full screen reader & NVDA compatibility</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-yellow-300 shrink-0" />
                <span>Earcon audio cues for button clicks & states</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-yellow-300 shrink-0" />
                <span>Hands-free voice command navigation</span>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-blue-700/60 text-xs text-blue-200 flex items-center justify-between relative z-10">
            <span className="flex items-center space-x-1">
              <ShieldCheck className="w-4 h-4 text-yellow-300" />
              <span>WCAG 2.1 AAA Compliant</span>
            </span>
            <span>Zero vision required</span>
          </div>

        </div>

      </div>
    </div>
  );
}
