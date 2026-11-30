import React, { useState } from 'react';
import { 
  PhoneCall, 
  Mail, 
  Mic, 
  Send, 
  CheckCircle, 
  MessageSquare, 
  HelpCircle, 
  Volume2, 
  MapPin, 
  Clock,
  Play,
  Home,
  ArrowRight
} from 'lucide-react';
import { audio } from '../services/audioService';

const FAQS = [
  {
    q: "How does the voice navigation work?",
    a: "You can click the Voice Command button or press Alt+V on your keyboard. Speak any command like 'Open Assistant', 'Start Quiz', or 'Read Notes', and UniLearn will immediately navigate and announce your destination."
  },
  {
    q: "Can I use standard screen readers like NVDA or JAWS?",
    a: "Yes! Every single element is tagged with standard ARIA roles, landmark regions, and live regions. You can use standard keyboard navigation or rely on our built-in natural speech synthesizer."
  },
  {
    q: "How does the AI explain visual diagrams?",
    a: "Our AI breaks down images into a structured spatial grid. It announces orientation (top, bottom, left, right, center), identifies each component and organelle, and describes directional connections in clear audio."
  },
  {
    q: "Is UniLearn free for students?",
    a: "Yes, UniLearn is free for blind and visually impaired students, educational institutions, and special needs teachers."
  }
];

export default function Contact({ onNavigate, onOpenAuth }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [isDictatingMessage, setIsDictatingMessage] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleVoiceDictate = () => {
    if (isDictatingMessage) {
      audio.stopListening();
      setIsDictatingMessage(false);
      return;
    }

    setIsDictatingMessage(true);
    audio.speak('Listening for your message. Speak now.', {
      onEnd: () => {
        audio.startListening({
          onResult: (interim, final) => {
            setMessage(prev => (prev ? prev + ' ' : '') + (final || interim));
          },
          onFinal: (spoken) => {
            setIsDictatingMessage(false);
            audio.playSuccess();
            audio.speak('Voice dictation captured.');
          },
          onError: () => setIsDictatingMessage(false),
          onEnd: () => setIsDictatingMessage(false)
        });
      }
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !message) {
      audio.playAlert();
      audio.speak('Please fill in your name, email, and message.');
      return;
    }

    audio.playSuccess();
    setSubmitted(true);
    audio.speak(`Thank you, ${name}. Your message has been sent to our Accessibility Support Team. We will respond via email shortly.`);
  };

  const handleSpeakFAQ = (faq) => {
    audio.playClick();
    audio.speak(`Question: ${faq.q}. Answer: ${faq.a}`);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-12">
      {/* Header */}
      <div className="border-b-2 border-slate-200 pb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 bg-blue-100 text-[#1e3a8a] px-3 py-1 rounded-md text-xs font-bold uppercase mb-2">
            <PhoneCall className="w-4 h-4" />
            <span>Support & Inquiries</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Accessible Contact & Student Support
          </h1>
          <p className="text-slate-600 mt-2 text-base max-w-2xl">
            Have questions, need help setting up voice navigation, or want your school added? Contact our dedicated accessibility support team.
          </p>
        </div>

        {onNavigate && (
          <button
            onClick={() => {
              audio.playClick();
              onNavigate('home');
            }}
            className="px-4 py-3 rounded-xl font-bold flex items-center space-x-2 border-2 border-slate-300 bg-white hover:bg-slate-100 text-slate-800 transition focus:ring-4 focus:ring-yellow-400 shadow-sm self-start md:self-center"
            aria-label="Return to Home Page"
          >
            <Home className="w-4 h-4" />
            <span>Back to Home</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Contact Form */}
        <div className="bg-white rounded-3xl border-4 border-[#1e3a8a] p-6 sm:p-8 shadow-lg">
          <h2 className="text-2xl font-black text-slate-900 mb-2">
            Send an Accessible Message
          </h2>
          <p className="text-xs text-slate-600 mb-6">
            Type your message or use the voice dictation microphone.
          </p>

          {submitted ? (
            <div className="p-6 bg-emerald-50 rounded-2xl border-2 border-emerald-300 text-center space-y-3">
              <CheckCircle className="w-12 h-12 text-emerald-600 mx-auto" />
              <h3 className="text-xl font-bold text-emerald-950">
                Message Sent Successfully!
              </h3>
              <p className="text-sm text-slate-700">
                Our accessibility coordinators will review your inquiry and respond within 24 hours.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName('');
                  setEmail('');
                  setSubject('');
                  setMessage('');
                }}
                className="bg-[#1e3a8a] text-white px-5 py-2.5 rounded-lg font-bold text-xs hover:bg-blue-800 transition"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="contact-name" className="block text-sm font-bold text-slate-900 mb-1">
                  Full Name <span className="text-red-600">*</span>
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Ali Raza"
                  required
                  className="w-full px-4 py-2.5 rounded-xl border-2 border-slate-300 focus:border-[#1e3a8a] text-slate-900 font-medium"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-sm font-bold text-slate-900 mb-1">
                  Email Address <span className="text-red-600">*</span>
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="student@example.com"
                  required
                  className="w-full px-4 py-2.5 rounded-xl border-2 border-slate-300 focus:border-[#1e3a8a] text-slate-900 font-medium"
                />
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-sm font-bold text-slate-900 mb-1">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g. Question about Diagram Explainer"
                  className="w-full px-4 py-2.5 rounded-xl border-2 border-slate-300 focus:border-[#1e3a8a] text-slate-900 font-medium"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label htmlFor="contact-message" className="block text-sm font-bold text-slate-900">
                    Your Message <span className="text-red-600">*</span>
                  </label>
                  <button
                    type="button"
                    onClick={handleVoiceDictate}
                    className={`text-xs px-2.5 py-1 rounded-md font-bold flex items-center space-x-1 border focus:ring-2 focus:ring-yellow-400 ${
                      isDictatingMessage 
                        ? 'bg-red-600 text-white animate-pulse' 
                        : 'bg-blue-50 text-[#1e3a8a] border-blue-200 hover:bg-blue-100'
                    }`}
                    aria-label={isDictatingMessage ? "Stop dictation" : "Dictate message with voice"}
                  >
                    <Mic className="w-3.5 h-3.5" />
                    <span>{isDictatingMessage ? 'Listening...' : 'Voice Dictate'}</span>
                  </button>
                </div>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us how we can help you learn..."
                  required
                  className="w-full p-4 rounded-xl border-2 border-slate-300 focus:border-[#1e3a8a] text-slate-900 font-medium"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#1e3a8a] hover:bg-blue-800 text-white font-black py-3.5 rounded-xl transition shadow flex items-center justify-center space-x-2 focus:ring-4 focus:ring-yellow-400 text-base"
              >
                <Send className="w-5 h-5" />
                <span>Submit Message</span>
              </button>
            </form>
          )}
        </div>

        {/* Contact Information & Channels */}
        <div className="space-y-6">
          <div className="bg-white rounded-3xl border-2 border-slate-300 p-6 sm:p-8 shadow-sm space-y-6">
            <h2 className="text-xl font-black text-slate-900">
              Direct Support Channels
            </h2>

            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="p-3 rounded-xl bg-blue-100 text-[#1e3a8a]">
                  <PhoneCall className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">
                    Toll-Free Voice & Screen-Reader Hotline
                  </h3>
                  <p className="text-base font-bold text-[#1e3a8a] mt-0.5">
                    1-800-UNI-LEARN (864-5327)
                  </p>
                  <p className="text-xs text-slate-500">Available Mon-Fri, 9am - 6pm EST</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="p-3 rounded-xl bg-blue-100 text-[#1e3a8a]">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">
                    Accessibility Support Email
                  </h3>
                  <p className="text-base font-bold text-[#1e3a8a] mt-0.5">
                    support@unilearn-accessible.edu
                  </p>
                  <p className="text-xs text-slate-500">Guaranteed reply within 24 hours</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="p-3 rounded-xl bg-blue-100 text-[#1e3a8a]">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">
                    Headquarters & Tactile Media Lab
                  </h3>
                  <p className="text-sm text-slate-700 mt-0.5">
                    Center for Accessible Digital Media & AI Education
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick FAQ with Audio Play Buttons */}
          <div className="bg-blue-50/80 rounded-3xl border-2 border-blue-200 p-6 space-y-4">
            <div className="flex items-center space-x-2 text-[#1e3a8a] font-black text-base">
              <HelpCircle className="w-5 h-5" />
              <h3>Frequently Asked Questions (Spoken)</h3>
            </div>

            <div className="space-y-3">
              {FAQS.map((faq, idx) => (
                <div key={idx} className="bg-white p-3.5 rounded-xl border border-blue-200">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-slate-900 text-xs sm:text-sm">
                      {faq.q}
                    </h4>
                    <button
                      type="button"
                      onClick={() => handleSpeakFAQ(faq)}
                      className="p-1 text-[#1e3a8a] hover:bg-blue-50 rounded focus:ring-2 focus:ring-yellow-400"
                      title="Listen to this FAQ answer"
                      aria-label={`Listen to answer for: ${faq.q}`}
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-xs text-slate-600 mt-1">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
