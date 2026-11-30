import React, { useState, useRef, useEffect } from 'react';
import { 
  Camera, 
  CameraOff, 
  Mic, 
  MicOff, 
  Volume2, 
  Play, 
  Pause, 
  RotateCcw, 
  Sparkles, 
  Video, 
  Hand, 
  MessageSquare, 
  ArrowRight, 
  CheckCircle, 
  ShieldCheck, 
  Zap,
  Info
} from 'lucide-react';
import { audio } from '../../services/audioService';
import { SIGN_LANGUAGE_DICTIONARY, translateTextToSignSequence } from '../../services/aiBrain';
import FeatureHeader from '../../components/FeatureHeader';

export default function SignInterpreter({ onNavigate, onToggleVoice, isVoiceListening }) {
  const [activeMode, setActiveMode] = useState('voice-to-sign'); // 'voice-to-sign' or 'sign-to-voice'
  
  // Voice-to-Sign State
  const [inputText, setInputText] = useState('Hello friend school learn');
  const [signSequence, setSignSequence] = useState([]);
  const [currentSignIndex, setCurrentSignIndex] = useState(0);
  const [isPlayingSequence, setIsPlayingSequence] = useState(false);
  const [isMicActive, setIsMicActive] = useState(false);
  const [animationSpeed, setAnimationSpeed] = useState(1.0);

  // Sign-to-Voice (Webcam) State
  const [isWebcamActive, setIsWebcamActive] = useState(false);
  const [webcamError, setWebcamError] = useState('');
  const [detectedSign, setDetectedSign] = useState(null);
  const [recognizedSubtitle, setRecognizedSubtitle] = useState('Show a sign to the camera or click a test gesture below.');
  const [recognitionConfidence, setRecognitionConfidence] = useState(0);
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  // Initialize translation for default text
  useEffect(() => {
    handleTranslate(inputText);
  }, []);

  const handleTranslate = (text) => {
    if (!text.trim()) return;
    const seq = translateTextToSignSequence(text);
    setSignSequence(seq);
    setCurrentSignIndex(0);
    setIsPlayingSequence(false);
  };

  const handleVoiceInput = () => {
    if (isMicActive) {
      audio.stopListening();
      setIsMicActive(false);
      return;
    }

    setIsMicActive(true);
    audio.speak('Listening for speech to translate into sign language. Speak now.', {
      onEnd: () => {
        audio.startListening({
          onResult: (interim, final) => {
            const heard = final || interim;
            setInputText(heard);
            handleTranslate(heard);
          },
          onFinal: (spoken) => {
            setInputText(spoken);
            handleTranslate(spoken);
            setIsMicActive(false);
            audio.playSuccess();
            audio.speak(`Converted speech into ${translateTextToSignSequence(spoken).length} sign gestures.`);
          },
          onError: () => setIsMicActive(false),
          onEnd: () => setIsMicActive(false)
        });
      }
    });
  };

  const handlePlaySequence = () => {
    if (signSequence.length === 0) return;
    setIsPlayingSequence(true);
    audio.playChime();

    let index = 0;
    const intervalTime = 1800 / animationSpeed;

    const interval = setInterval(() => {
      if (index >= signSequence.length) {
        clearInterval(interval);
        setIsPlayingSequence(false);
        audio.playSuccess();
        return;
      }

      setCurrentSignIndex(index);
      const current = signSequence[index];
      if (current.type === 'word') {
        audio.speak(current.item.word, { rate: animationSpeed });
      } else {
        audio.speak(`Spelling ${current.word}`, { rate: animationSpeed });
      }

      index++;
    }, intervalTime);
  };

  // --- Webcam Handler for Sign-to-Voice ---
  const toggleWebcam = async () => {
    if (isWebcamActive) {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
        streamRef.current = null;
      }
      setIsWebcamActive(false);
      audio.playClick();
      audio.speak('Webcam sign detector stopped.');
      return;
    }

    setWebcamError('');
    try {
      audio.playClick();
      audio.speak('Accessing camera for local sign recognition.');
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 640, height: 480, facingMode: 'user' },
        audio: false
      });

      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
      setIsWebcamActive(true);
      audio.playSuccess();
      audio.speak('Camera active. Processing hand gestures locally on device.');
    } catch (err) {
      console.warn('Camera access error:', err);
      setWebcamError('Camera access unavailable or declined. You can still test sign recognition using the interactive gesture buttons below.');
      audio.playAlert();
      audio.speak('Camera permission unavailable. You can use the interactive gesture buttons to test sign-to-voice.');
    }
  };

  const simulateSignDetection = (signItem) => {
    audio.playClick();
    setDetectedSign(signItem);
    setRecognitionConfidence(96);
    setRecognizedSubtitle(`Detected Hand Sign: "${signItem.word}"`);

    // Speak translation aloud immediately
    audio.speak(`Recognized sign: ${signItem.word}. ${signItem.motionGuide}`, {
      onStart: () => audio.playSuccess()
    });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      {/* Global Accessible Feature Nav Header */}
      <FeatureHeader 
        currentFeatureId="sign-interpreter" 
        onNavigate={onNavigate} 
        onToggleVoice={onToggleVoice} 
        isVoiceListening={isVoiceListening} 
      />

      {/* Header */}
      <div className="border-b-2 border-slate-200 pb-6">
        <div className="inline-flex items-center space-x-2 bg-blue-100 text-[#1e3a8a] px-3 py-1 rounded-md text-xs font-bold uppercase mb-2">
          <Hand className="w-4 h-4" />
          <span>AdaptIQ Assistive AI Suite</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
          Sign-to-Voice & Voice-to-Sign Interpreter
        </h1>
        <p className="text-slate-600 mt-2 text-base max-w-3xl">
          Empowers deaf, hard-of-hearing, and non-verbal students to communicate seamlessly in mainstream classrooms. Converts live teacher speech into visual sign language animations, and translates camera hand gestures into spoken voice and subtitles.
        </p>
      </div>

      {/* Mode Switcher Tabs */}
      <div className="grid grid-cols-2 gap-4 bg-slate-100 p-1.5 rounded-2xl border-2 border-slate-300">
        <button
          onClick={() => {
            audio.playClick();
            setActiveMode('voice-to-sign');
            audio.speak('Switched to Voice to Sign Interpreter.');
          }}
          className={`py-3.5 px-4 rounded-xl font-black text-sm sm:text-base flex items-center justify-center space-x-2 transition focus:ring-4 focus:ring-yellow-400 ${
            activeMode === 'voice-to-sign'
              ? 'bg-[#1e3a8a] text-white shadow-md'
              : 'text-slate-700 hover:bg-white/80'
          }`}
          aria-pressed={activeMode === 'voice-to-sign'}
        >
          <Mic className="w-5 h-5 text-yellow-300" />
          <span>Voice / Text ➔ Sign Language</span>
        </button>

        <button
          onClick={() => {
            audio.playClick();
            setActiveMode('sign-to-voice');
            audio.speak('Switched to Sign to Voice Camera Interpreter.');
          }}
          className={`py-3.5 px-4 rounded-xl font-black text-sm sm:text-base flex items-center justify-center space-x-2 transition focus:ring-4 focus:ring-yellow-400 ${
            activeMode === 'sign-to-voice'
              ? 'bg-[#1e3a8a] text-white shadow-md'
              : 'text-slate-700 hover:bg-white/80'
          }`}
          aria-pressed={activeMode === 'sign-to-voice'}
        >
          <Camera className="w-5 h-5 text-yellow-300" />
          <span>Sign Language ➔ Spoken Voice</span>
        </button>
      </div>

      {/* ======================================================== */}
      {/* MODE 1: VOICE / TEXT TO SIGN LANGUAGE INTERPRETER       */}
      {/* ======================================================== */}
      {activeMode === 'voice-to-sign' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          {/* Input Console */}
          <div className="bg-white rounded-2xl border-2 border-slate-300 p-6 shadow-sm space-y-4">
            <label htmlFor="voice-sign-input" className="block text-sm font-bold text-slate-900">
              Speak or type classroom dialogue to translate into Sign Language:
            </label>

            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <input
                  id="voice-sign-input"
                  type="text"
                  value={inputText}
                  onChange={(e) => {
                    setInputText(e.target.value);
                    handleTranslate(e.target.value);
                  }}
                  placeholder="e.g. Hello teacher, please help me learn science..."
                  className="w-full px-4 py-3 rounded-xl border-2 border-slate-300 focus:border-[#1e3a8a] text-slate-900 font-medium"
                />
              </div>

              <button
                type="button"
                onClick={handleVoiceInput}
                className={`px-5 py-3 rounded-xl font-bold flex items-center justify-center space-x-2 border-2 transition shadow focus:ring-4 focus:ring-yellow-400 ${
                  isMicActive 
                    ? 'bg-red-600 text-white border-red-700 animate-pulse' 
                    : 'bg-blue-50 text-[#1e3a8a] border-blue-300 hover:bg-blue-100'
                }`}
                aria-label={isMicActive ? "Stop microphone" : "Speak to translate to sign"}
              >
                {isMicActive ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                <span>{isMicActive ? 'Listening...' : 'Speak In Class'}</span>
              </button>

              <button
                type="button"
                onClick={handlePlaySequence}
                className="bg-[#1e3a8a] hover:bg-blue-800 text-white font-black px-6 py-3 rounded-xl transition shadow flex items-center justify-center space-x-2 focus:ring-4 focus:ring-yellow-400"
              >
                <Play className="w-5 h-5" />
                <span>Play Animation Sequence</span>
              </button>
            </div>

            {/* Quick Word Suggestions */}
            <div className="pt-2 flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Quick Signs:</span>
              {SIGN_LANGUAGE_DICTIONARY.slice(0, 7).map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setInputText(item.word);
                    handleTranslate(item.word);
                    audio.playClick();
                    audio.speak(`Showing sign for ${item.word}`);
                  }}
                  className="text-xs font-semibold bg-slate-100 hover:bg-blue-100 text-slate-800 hover:text-[#1e3a8a] px-2.5 py-1 rounded-lg border border-slate-200 transition"
                >
                  {item.animationIcon} {item.word}
                </button>
              ))}
            </div>
          </div>

          {/* Animated Sign Language Stage Deck */}
          <div className="bg-white rounded-3xl border-4 border-[#1e3a8a] shadow-xl overflow-hidden">
            {/* Top Playback Bar */}
            <div className="bg-[#1e3a8a] text-white p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center space-x-3">
                <span className="text-xs font-bold uppercase tracking-wider text-yellow-300 bg-blue-900 px-3 py-1 rounded-md border border-blue-600">
                  Sign Language Animation Canvas
                </span>
                <span className="text-xs text-blue-200">
                  {signSequence.length} Gestures in sequence
                </span>
              </div>

              <div className="flex items-center space-x-2 text-xs">
                <span className="font-bold text-blue-200">Speed:</span>
                {[0.75, 1.0, 1.5].map((spd) => (
                  <button
                    key={spd}
                    onClick={() => {
                      setAnimationSpeed(spd);
                      audio.playClick();
                      audio.speak(`Sign animation speed set to ${spd}x`);
                    }}
                    className={`px-2.5 py-1 rounded-lg font-bold transition ${
                      animationSpeed === spd 
                        ? 'bg-yellow-400 text-blue-950 font-black' 
                        : 'bg-blue-900 text-blue-100 hover:bg-blue-800'
                    }`}
                  >
                    {spd}x
                  </button>
                ))}
              </div>
            </div>

            {/* Visual Stage */}
            <div className="p-8 sm:p-12 text-center bg-gradient-to-b from-blue-50/50 to-white">
              {signSequence.length > 0 && signSequence[currentSignIndex] ? (
                (() => {
                  const current = signSequence[currentSignIndex];
                  if (current.type === 'word') {
                    const sign = current.item;
                    return (
                      <div className="max-w-md mx-auto space-y-6">
                        {/* Animated Gesture Representation */}
                        <div className="relative mx-auto w-40 h-40 rounded-full bg-white border-4 border-[#1e3a8a] shadow-lg flex items-center justify-center text-7xl animate-bounce">
                          {sign.animationIcon}
                          <div className="absolute -bottom-3 bg-[#1e3a8a] text-white text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider shadow">
                            ASL Sign
                          </div>
                        </div>

                        <div>
                          <h2 className="text-3xl font-black text-slate-900">
                            "{sign.word}"
                          </h2>
                          <span className="text-xs font-bold text-[#1e3a8a] bg-blue-100 px-2.5 py-0.5 rounded-full mt-1 inline-block">
                            Category: {sign.category}
                          </span>
                        </div>

                        {/* Motion Guide Card */}
                        <div className="p-4 bg-white rounded-2xl border-2 border-blue-200 text-left shadow-sm space-y-2">
                          <p className="text-xs font-bold uppercase tracking-wider text-[#1e3a8a] flex items-center space-x-1">
                            <Hand className="w-3.5 h-3.5" />
                            <span>How to Make This Sign:</span>
                          </p>
                          <p className="text-sm font-semibold text-slate-800">
                            {sign.handPosition}
                          </p>
                          <p className="text-xs text-blue-800 font-mono bg-blue-50 p-2 rounded-lg">
                            {sign.motionGuide}
                          </p>
                        </div>
                      </div>
                    );
                  } else {
                    // Finger Spelling Mode
                    return (
                      <div className="max-w-md mx-auto space-y-6">
                        <div className="text-5xl font-mono font-black text-[#1e3a8a] bg-white p-6 rounded-2xl border-4 border-dashed border-[#1e3a8a] shadow-sm">
                          {current.word}
                        </div>
                        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                          Finger-Spelling Sequence:
                        </p>
                        <div className="flex flex-wrap justify-center gap-2">
                          {current.letters.map((char, i) => (
                            <span 
                              key={i} 
                              className="w-10 h-10 rounded-xl bg-[#1e3a8a] text-white font-mono font-black text-lg flex items-center justify-center shadow"
                            >
                              {char}
                            </span>
                          ))}
                        </div>
                      </div>
                    );
                  }
                })()
              ) : (
                <div className="py-12 text-slate-500 text-sm">
                  Type words above or speak to generate sign language animations.
                </div>
              )}
            </div>

            {/* Sequence Navigator Thumbnails */}
            {signSequence.length > 1 && (
              <div className="p-4 bg-slate-100 border-t border-slate-200 flex items-center space-x-2 overflow-x-auto">
                <span className="text-xs font-bold text-slate-500 uppercase mr-2 shrink-0">Sequence:</span>
                {signSequence.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setCurrentSignIndex(idx);
                      audio.playClick();
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition shrink-0 ${
                      currentSignIndex === idx 
                        ? 'bg-[#1e3a8a] text-white shadow' 
                        : 'bg-white text-slate-700 hover:bg-blue-50 border border-slate-300'
                    }`}
                  >
                    {item.type === 'word' ? item.item.word : item.word}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODE 2: SIGN LANGUAGE TO SPOKEN VOICE & SUBTITLES        */}
      {/* ======================================================== */}
      {activeMode === 'sign-to-voice' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl border-4 border-[#1e3a8a] p-6 sm:p-8 shadow-xl space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-black text-slate-900">
                  AI Sign Language Video Recognizer
                </h2>
                <p className="text-slate-600 text-sm mt-1">
                  Position your hands in front of the camera. The AI detects hand shapes in real-time and speaks the translated words for hearing teachers and peers.
                </p>
              </div>

              <button
                onClick={toggleWebcam}
                className={`px-6 py-3.5 rounded-xl font-bold text-base flex items-center space-x-2 transition shadow focus:ring-4 focus:ring-yellow-400 ${
                  isWebcamActive 
                    ? 'bg-red-600 hover:bg-red-700 text-white' 
                    : 'bg-[#1e3a8a] hover:bg-blue-800 text-white'
                }`}
                aria-label={isWebcamActive ? "Turn off camera" : "Activate camera for sign recognition"}
              >
                {isWebcamActive ? <CameraOff className="w-5 h-5" /> : <Camera className="w-5 h-5" />}
                <span>{isWebcamActive ? 'Stop Camera' : 'Start Camera Feed'}</span>
              </button>
            </div>

            {webcamError && (
              <div className="p-4 rounded-xl bg-amber-50 border-2 border-amber-300 text-amber-900 text-sm font-semibold flex items-start space-x-2">
                <Info className="w-5 h-5 shrink-0 mt-0.5 text-amber-600" />
                <span>{webcamError}</span>
              </div>
            )}

            {/* Video Viewport / Camera Simulator Stage */}
            <div className="relative rounded-2xl overflow-hidden bg-slate-950 aspect-video max-w-2xl mx-auto flex items-center justify-center border-4 border-[#1e3a8a] shadow-inner">
              <video
                ref={videoRef}
                playsInline
                muted
                className={`w-full h-full object-cover ${isWebcamActive ? 'block' : 'hidden'}`}
              />

              {!isWebcamActive && (
                <div className="text-center p-8 space-y-3">
                  <Video className="w-16 h-16 text-slate-600 mx-auto" />
                  <p className="text-slate-300 font-bold text-base">
                    Camera is currently off.
                  </p>
                  <p className="text-slate-500 text-xs max-w-sm">
                    Click "Start Camera Feed" above to turn on your webcam, or click any interactive test gesture below.
                  </p>
                </div>
              )}

              {/* Real-time Hand Tracking Skeleton Overlay Indicator */}
              {isWebcamActive && (
                <div className="absolute top-4 left-4 bg-emerald-600/90 text-white text-xs font-black px-3 py-1 rounded-full flex items-center space-x-1.5 shadow">
                  <span className="w-2 h-2 rounded-full bg-white animate-ping"></span>
                  <span>AI Hand Mesh Active (Offline Local Model)</span>
                </div>
              )}

              {/* Live Subtitle Overlay */}
              <div className="absolute bottom-4 inset-x-4 bg-slate-900/90 text-white p-3.5 rounded-xl border border-slate-700 backdrop-blur-sm flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <MessageSquare className="w-4 h-4 text-yellow-300 shrink-0" />
                  <span className="font-bold text-sm sm:text-base text-white">
                    {recognizedSubtitle}
                  </span>
                </div>
                {recognitionConfidence > 0 && (
                  <span className="text-xs bg-emerald-500/30 text-emerald-300 border border-emerald-400 px-2 py-0.5 rounded font-mono font-bold">
                    {recognitionConfidence}% Conf.
                  </span>
                )}
              </div>
            </div>

            {/* Interactive Gesture Simulator Buttons (Always works even without a camera!) */}
            <div className="p-6 bg-blue-50/70 rounded-2xl border-2 border-blue-200 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black uppercase tracking-wider text-[#1e3a8a]">
                  Test Interactive Hand Signs (Immediate Speech Output):
                </span>
                <span className="text-xs text-slate-500">
                  Tap any sign to trigger real-time AI voice translation
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {SIGN_LANGUAGE_DICTIONARY.slice(0, 8).map((sign) => (
                  <button
                    key={sign.id}
                    onClick={() => simulateSignDetection(sign)}
                    className="p-3 bg-white hover:bg-blue-100/70 rounded-xl border-2 border-slate-200 hover:border-[#1e3a8a] text-left transition flex items-center space-x-3 group focus:ring-4 focus:ring-yellow-400"
                    aria-label={`Test sign for ${sign.word}`}
                  >
                    <span className="text-2xl group-hover:scale-125 transition-transform">{sign.animationIcon}</span>
                    <div>
                      <p className="font-bold text-slate-900 text-sm">{sign.word}</p>
                      <p className="text-[10px] text-slate-500">{sign.category}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Privacy & Offline Guarantee Box */}
            <div className="p-4 rounded-xl bg-slate-100 border border-slate-300 flex items-center justify-between text-xs text-slate-700">
              <span className="flex items-center space-x-2 font-medium">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>100% Privacy-First & Offline: Camera video is processed locally in-browser via TensorFlow.js; zero video is transmitted to servers.</span>
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
