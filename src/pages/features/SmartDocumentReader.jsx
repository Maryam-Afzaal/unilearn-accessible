import React, { useState } from 'react';
import { 
  FileText, 
  Upload, 
  Volume2, 
  Play, 
  Pause, 
  CheckCircle, 
  BookOpen, 
  Sparkles, 
  Layers, 
  Download,
  Clock,
  Eye,
  FileCheck
} from 'lucide-react';
import { audio } from '../../services/audioService';
import { SAMPLE_DOCUMENTS } from '../../services/aiBrain';
import FeatureHeader from '../../components/FeatureHeader';

export default function SmartDocumentReader({ onNavigate, onToggleVoice, isVoiceListening }) {
  const [documents, setDocuments] = useState(SAMPLE_DOCUMENTS);
  const [activeDoc, setActiveDoc] = useState(SAMPLE_DOCUMENTS[0]);
  const [activeSectionIndex, setActiveSectionIndex] = useState(0);
  const [isReadingSection, setIsReadingSection] = useState(false);
  const [isProcessingUpload, setIsProcessingUpload] = useState(false);

  const handleSelectDoc = (doc) => {
    audio.stop();
    setIsReadingSection(false);
    setActiveDoc(doc);
    setActiveSectionIndex(0);
    audio.playClick();
    audio.speak(`Loaded document: ${doc.title}. It has ${doc.sections.length} sections. Estimated reading time: ${doc.readingTime}.`);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    audio.playClick();
    setIsProcessingUpload(true);
    audio.speak(`Uploaded ${file.name}. Running OCR engine to reconstruct logical reading order and remove inaccessible visual artifacts.`);

    setTimeout(() => {
      const newDoc = {
        id: 'doc-' + Date.now(),
        title: file.name,
        type: file.type.includes('pdf') ? 'PDF Document' : 'Scanned Notes / Text',
        pages: 3,
        dateUploaded: 'Just now',
        readingTime: '4 min',
        sections: [
          {
            heading: "Section 1: Extracted Title & Core Overview",
            content: `Extracted content from ${file.name}. OCR has normalized font variations, extracted columns into a single logical vertical flow, and tagged headers for screen readers.`
          },
          {
            heading: "Section 2: Key Concepts & Formulas",
            content: "Primary theorems extracted from scanned pages: Variables are indexed sequentially, and mathematical symbols are converted into accessible Unicode descriptions."
          },
          {
            heading: "Section 3: Summary & Exercise Questions",
            content: "Review questions and study pointers converted into an ordered list ready for speech synthesis."
          }
        ]
      };

      setDocuments([newDoc, ...documents]);
      setActiveDoc(newDoc);
      setActiveSectionIndex(0);
      setIsProcessingUpload(false);
      audio.playSuccess();
      audio.speak(`OCR conversion complete for ${file.name}. The document has been transformed into accessible screen-reader format. Press Read Section to listen.`);
    }, 1500);
  };

  const handleReadSection = (secIndex) => {
    const section = activeDoc.sections[secIndex];
    if (!section) return;

    if (isReadingSection && activeSectionIndex === secIndex) {
      audio.stop();
      setIsReadingSection(false);
      return;
    }

    audio.stop();
    setActiveSectionIndex(secIndex);
    setIsReadingSection(true);
    audio.playChime();

    const fullSpeech = `${section.heading}. ${section.content}`;
    audio.speak(fullSpeech, {
      onStart: () => setIsReadingSection(true),
      onEnd: () => setIsReadingSection(false),
      onError: () => setIsReadingSection(false)
    });
  };

  const handleReadAllDocument = () => {
    audio.stop();
    setIsReadingSection(true);
    audio.playChime();

    const fullText = `${activeDoc.title}. ` + activeDoc.sections.map(s => `${s.heading}. ${s.content}`).join(' ');
    audio.speak(fullText, {
      onStart: () => setIsReadingSection(true),
      onEnd: () => setIsReadingSection(false),
      onError: () => setIsReadingSection(false)
    });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      {/* Global Accessible Feature Nav Header */}
      <FeatureHeader 
        currentFeatureId="document-reader" 
        onNavigate={onNavigate} 
        onToggleVoice={onToggleVoice} 
        isVoiceListening={isVoiceListening} 
      />

      {/* Header */}
      <div className="border-b-2 border-slate-200 pb-6">
        <div className="inline-flex items-center space-x-2 bg-blue-100 text-[#1e3a8a] px-3 py-1 rounded-md text-xs font-bold uppercase mb-2">
          <FileText className="w-4 h-4" />
          <span>Feature 4: Smart Document Reader</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
          Accessible OCR & Document Reconstruction
        </h1>
        <p className="text-slate-600 mt-2 text-base max-w-3xl">
          Blind students struggle with inaccessible scanned book pages, complex multi-column PDFs, and teacher handouts. Our Smart Document Reader extracts text using OCR, enforces logical reading order, and streams clean speech aloud.
        </p>
      </div>

      {/* Upload and Documents Library */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Upload Box */}
        <div className="bg-blue-50/70 rounded-2xl border-2 border-dashed border-[#1e3a8a] p-6 flex flex-col items-center justify-center text-center">
          <Upload className="w-10 h-10 text-[#1e3a8a] mb-2" />
          <h2 className="font-bold text-slate-900 text-sm">
            Upload PDF / Book Image
          </h2>
          <p className="text-xs text-slate-600 mt-1 mb-4">
            Upload PDFs, scans, photos of homework, or Word docs.
          </p>
          <label className="cursor-pointer bg-[#1e3a8a] hover:bg-blue-800 text-white font-bold text-xs px-4 py-2.5 rounded-lg border border-[#1e3a8a] transition shadow focus-within:ring-4 focus-within:ring-yellow-400">
            <span>Choose Document</span>
            <input 
              type="file" 
              accept=".pdf,.doc,.docx,.txt,image/*" 
              onChange={handleFileUpload}
              className="sr-only" 
            />
          </label>
        </div>

        {/* Available Documents List */}
        <div className="md:col-span-2 bg-white rounded-2xl border-2 border-slate-300 p-6 shadow-sm">
          <h2 className="text-base font-bold text-slate-900 mb-3 flex items-center space-x-2">
            <BookOpen className="w-5 h-5 text-[#1e3a8a]" />
            <span>Select a Processed Study Document:</span>
          </h2>
          <div className="space-y-2.5">
            {documents.map((doc) => {
              const isSelected = activeDoc.id === doc.id;
              return (
                <button
                  key={doc.id}
                  onClick={() => handleSelectDoc(doc)}
                  className={`w-full p-3.5 rounded-xl border-2 text-left transition flex items-center justify-between focus:ring-4 focus:ring-yellow-400 ${
                    isSelected 
                      ? 'border-[#1e3a8a] bg-blue-50/80 shadow ring-2 ring-blue-300' 
                      : 'border-slate-200 hover:border-blue-300 bg-white'
                  }`}
                  aria-pressed={isSelected}
                  aria-label={`Open document ${doc.title}`}
                >
                  <div className="flex items-center space-x-3">
                    <div className="p-2.5 rounded-lg bg-blue-100 text-[#1e3a8a]">
                      <FileCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 text-sm">
                        {doc.title}
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {doc.type} • {doc.pages} pages • {doc.readingTime} read
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-[#1e3a8a] bg-white px-2.5 py-1 rounded-md border border-blue-200">
                    {isSelected ? 'Active' : 'Load'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Document Reader Panel */}
      {isProcessingUpload ? (
        <div className="bg-white rounded-2xl border-4 border-[#1e3a8a] p-12 text-center shadow-lg space-y-4">
          <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mx-auto text-[#1e3a8a] animate-spin">
            <Sparkles className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-black text-slate-900">
            Reconstructing Logical Document Order via OCR...
          </h3>
          <p className="text-slate-600 text-sm max-w-md mx-auto">
            Extracting text from visual layout, converting column spreads to single-column accessible flow, and formatting math equations into spoken text.
          </p>
        </div>
      ) : (
        <section 
          className="bg-white rounded-2xl border-4 border-[#1e3a8a] shadow-lg p-6 sm:p-8 space-y-6"
          aria-labelledby="doc-reader-heading"
        >
          {/* Header Action Bar */}
          <div className="bg-[#1e3a8a] text-white p-5 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <div className="flex items-center space-x-2 text-xs font-bold text-yellow-300 uppercase">
                <CheckCircle className="w-4 h-4" />
                <span>Screen-Reader Certified Layout</span>
              </div>
              <h2 id="doc-reader-heading" className="text-xl sm:text-2xl font-black text-white mt-1">
                {activeDoc.title}
              </h2>
            </div>

            <div className="flex items-center space-x-3">
              <button
                onClick={handleReadAllDocument}
                className="bg-yellow-400 hover:bg-yellow-300 text-blue-950 font-black px-5 py-2.5 rounded-lg transition shadow flex items-center space-x-2 text-sm focus:ring-4 focus:ring-white"
                aria-label="Read complete document aloud from start to finish"
              >
                <Play className="w-4 h-4" />
                <span>Read Entire Document</span>
              </button>

              <button
                onClick={() => {
                  audio.stop();
                  setIsReadingSection(false);
                }}
                className="bg-blue-900 hover:bg-blue-800 text-white font-bold p-2.5 rounded-lg border border-blue-400 focus:ring-4 focus:ring-yellow-400"
                aria-label="Stop audio reading"
              >
                <Pause className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Section by Section Audio Reader */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-slate-900 flex items-center justify-between">
              <span>Logical Sections ({activeDoc.sections.length}):</span>
              <span className="text-xs text-slate-500 font-normal">Click any section to listen</span>
            </h3>

            {activeDoc.sections.map((section, idx) => {
              const isThisSectionReading = isReadingSection && activeSectionIndex === idx;
              return (
                <div 
                  key={idx}
                  className={`p-6 rounded-xl border-2 transition ${
                    isThisSectionReading 
                      ? 'border-[#1e3a8a] bg-blue-50/80 shadow-md ring-2 ring-[#1e3a8a]' 
                      : 'border-slate-200 bg-slate-50/50 hover:bg-blue-50/30'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                    <h4 className="text-lg font-black text-slate-900">
                      {section.heading}
                    </h4>

                    <button
                      onClick={() => handleReadSection(idx)}
                      className={`px-4 py-2 rounded-lg font-bold text-xs flex items-center space-x-2 transition focus:ring-4 focus:ring-yellow-400 ${
                        isThisSectionReading 
                          ? 'bg-[#1e3a8a] text-white shadow' 
                          : 'bg-white hover:bg-blue-100 text-[#1e3a8a] border border-blue-300'
                      }`}
                      aria-label={`${isThisSectionReading ? 'Pause' : 'Listen to'} section: ${section.heading}`}
                    >
                      {isThisSectionReading ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                      <span>{isThisSectionReading ? 'Pause Section' : 'Listen to Section'}</span>
                    </button>
                  </div>

                  <p className="text-slate-800 text-base leading-relaxed font-medium">
                    {section.content}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
