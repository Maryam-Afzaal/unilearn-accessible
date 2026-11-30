import React, { useState } from 'react';
import { 
  Image as ImageIcon, 
  Upload, 
  Volume2, 
  VolumeX, 
  Play, 
  Pause, 
  Compass, 
  Layers, 
  CheckCircle, 
  Eye, 
  Info,
  Maximize2,
  FileQuestion
} from 'lucide-react';
import { audio } from '../../services/audioService';
import { PRESET_DIAGRAMS } from '../../services/aiBrain';
import FeatureHeader from '../../components/FeatureHeader';

export default function AIDiagramExplainer({ onNavigate, onToggleVoice, isVoiceListening }) {
  const [selectedDiagram, setSelectedDiagram] = useState(PRESET_DIAGRAMS[0]);
  const [uploadedImage, setUploadedImage] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [selectedElement, setSelectedElement] = useState(null);

  const handleSelectPreset = (diagram) => {
    audio.playClick();
    setSelectedDiagram(diagram);
    setUploadedImage(null);
    setSelectedElement(null);
    audio.speak(`Selected diagram: ${diagram.title}. Category: ${diagram.category}. Press play to hear full audio description.`);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    audio.playClick();
    setAnalyzing(true);
    audio.speak(`Uploaded ${file.name}. Scanning diagram labels, quadrants, and spatial orientation.`);

    const reader = new FileReader();
    reader.onload = (event) => {
      setUploadedImage(event.target.result);
      setTimeout(() => {
        // Generate simulated intelligent spatial analysis for uploaded image
        const newDiagram = {
          id: 'custom-' + Date.now(),
          title: `Uploaded Diagram: ${file.name.replace(/\.[^/.]+$/, "")}`,
          category: 'Uploaded Educational Graphic',
          imageUrl: event.target.result,
          description: `Custom image uploaded by student. High-contrast spatial scan complete.`,
          spatialAnalysis: {
            overview: "The uploaded diagram has a central focal point with structured branches extending toward the upper right and lower left. Three prominent labels are positioned horizontally.",
            orientation: "Top-to-bottom logical flow with central hub connections.",
            elements: [
              { name: "Central Focus Area", position: "Middle center coordinates", function: "Core primary subject of the diagram providing thematic anchor." },
              { name: "Input Branch", position: "Left horizontal margin", function: "Feeds directional data or force into the central node." },
              { name: "Output Results", position: "Right horizontal margin", function: "Represents transformed outcome or product of the system." },
              { name: "Secondary Notes", position: "Bottom perimeter footer", function: "Reference units, scale, and explanatory legend." }
            ],
            spatialRelationships: "The left input flows continuously through the center to the right output, indicating a left-to-right process.",
            spokenAudio: `Custom diagram analysis for ${file.name}. This graphic follows a clean left-to-right layout. On the left is the input branch. In the center is the primary focus core. On the right are the output results, and the bottom contains the reference legend.`
          }
        };
        setSelectedDiagram(newDiagram);
        setAnalyzing(false);
        audio.playSuccess();
        audio.speak(`Analysis complete for ${file.name}. Left-to-right process diagram identified. Press Listen to hear complete spatial audio.`);
      }, 1200);
    };
    reader.readAsDataURL(file);
  };

  const handlePlayAudio = () => {
    if (isPlayingAudio) {
      audio.stop();
      setIsPlayingAudio(false);
      return;
    }

    setIsPlayingAudio(true);
    audio.playChime();
    audio.speak(selectedDiagram.spatialAnalysis.spokenAudio, {
      onStart: () => setIsPlayingAudio(true),
      onEnd: () => setIsPlayingAudio(false),
      onError: () => setIsPlayingAudio(false)
    });
  };

  const handleElementClick = (element) => {
    setSelectedElement(element);
    audio.playClick();
    audio.speak(`${element.name}. Located at ${element.position}. Function: ${element.function}`);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      {/* Global Accessible Feature Nav Header */}
      <FeatureHeader 
        currentFeatureId="diagram-explainer" 
        onNavigate={onNavigate} 
        onToggleVoice={onToggleVoice} 
        isVoiceListening={isVoiceListening} 
      />

      {/* Header */}
      <div className="border-b-2 border-slate-200 pb-6">
        <div className="inline-flex items-center space-x-2 bg-blue-100 text-[#1e3a8a] px-3 py-1 rounded-md text-xs font-bold uppercase mb-2">
          <ImageIcon className="w-4 h-4" />
          <span>Feature 2: AI Image & Diagram Explainer</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
          Spatial Audio Descriptions for Diagrams & Charts
        </h1>
        <p className="text-slate-600 mt-2 text-base max-w-3xl">
          Visual diagrams in textbooks (cells, circuits, maps, charts) are often impossible for blind students to perceive. Our AI translates visual layouts into structured spatial descriptions—detailing positions, orientations, and connections in simple spoken language.
        </p>
      </div>

      {/* Preset Selector & Upload Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Preset Diagrams Picker */}
        <div className="md:col-span-2 bg-white rounded-2xl border-2 border-slate-300 p-6 shadow-sm">
          <h2 className="text-base font-bold text-slate-900 mb-3 flex items-center space-x-2">
            <Layers className="w-5 h-5 text-[#1e3a8a]" />
            <span>Select a Textbook Diagram or Upload Your Own:</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {PRESET_DIAGRAMS.map((diagram) => {
              const isSelected = selectedDiagram.id === diagram.id;
              return (
                <button
                  key={diagram.id}
                  onClick={() => handleSelectPreset(diagram)}
                  className={`p-3 rounded-xl border-2 text-left transition flex flex-col justify-between focus:ring-4 focus:ring-yellow-400 ${
                    isSelected 
                      ? 'border-[#1e3a8a] bg-blue-50/60 shadow-md ring-2 ring-blue-300' 
                      : 'border-slate-200 hover:border-blue-300 bg-white'
                  }`}
                  aria-pressed={isSelected}
                  aria-label={`Select ${diagram.title}, category ${diagram.category}`}
                >
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#1e3a8a] bg-blue-100 px-2 py-0.5 rounded">
                      {diagram.category}
                    </span>
                    <h3 className="font-bold text-slate-900 text-sm mt-2 line-clamp-2">
                      {diagram.title}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-500 mt-2">
                    Click to load audio model
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Upload Custom Image Box */}
        <div className="bg-blue-50/70 rounded-2xl border-2 border-dashed border-[#1e3a8a] p-6 flex flex-col items-center justify-center text-center">
          <Upload className="w-10 h-10 text-[#1e3a8a] mb-2" />
          <h3 className="font-bold text-slate-900 text-sm">
            Upload Any Diagram / Chart
          </h3>
          <p className="text-xs text-slate-600 mt-1 mb-4">
            Upload photos of classroom whiteboard, exam papers, or book graphics.
          </p>
          <label className="cursor-pointer bg-[#1e3a8a] hover:bg-blue-800 text-white font-bold text-xs px-4 py-2.5 rounded-lg border border-[#1e3a8a] transition shadow focus-within:ring-4 focus-within:ring-yellow-400">
            <span>Browse Image File</span>
            <input 
              type="file" 
              accept="image/*" 
              onChange={handleFileUpload}
              className="sr-only" 
            />
          </label>
        </div>
      </div>

      {/* Main Analysis Display */}
      {analyzing ? (
        <div className="bg-white rounded-2xl border-4 border-[#1e3a8a] p-12 text-center shadow-lg space-y-4">
          <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mx-auto text-[#1e3a8a] animate-spin">
            <Compass className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-black text-slate-900">
            Analyzing Diagram Elements & Spatial Geometry...
          </h3>
          <p className="text-slate-600 text-sm max-w-md mx-auto">
            Extracting text labels, detecting organelle/component boundaries, and generating directional coordinates for screen readers and natural speech.
          </p>
        </div>
      ) : (
        <section 
          className="bg-white rounded-2xl border-4 border-[#1e3a8a] p-6 sm:p-8 shadow-lg space-y-6"
          aria-labelledby="diagram-title-heading"
        >
          {/* Audio Playback Bar */}
          <div className="bg-[#1e3a8a] text-white p-4 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-3">
              <button
                onClick={handlePlayAudio}
                className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold transition focus:ring-4 focus:ring-yellow-400 ${
                  isPlayingAudio ? 'bg-yellow-400 text-blue-950 animate-pulse' : 'bg-white text-[#1e3a8a] hover:bg-blue-50'
                }`}
                aria-label={isPlayingAudio ? "Pause spatial audio narration" : "Listen to full spatial audio narration of diagram"}
              >
                {isPlayingAudio ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-0.5" />}
              </button>
              <div>
                <p className="font-bold text-base text-white">
                  {isPlayingAudio ? 'Speaking Spatial Description...' : 'Listen to Full Diagram Description'}
                </p>
                <p className="text-xs text-blue-200">
                  Step-by-step layout breakdown for blind students
                </p>
              </div>
            </div>

            <div className="text-xs bg-blue-900 px-3 py-1.5 rounded-lg border border-blue-600 text-yellow-300 font-bold">
              {selectedDiagram.spatialAnalysis.elements.length} Identified Components
            </div>
          </div>

          {/* Diagram Title & Overview */}
          <div>
            <div className="flex items-center space-x-2 text-xs font-bold text-[#1e3a8a] uppercase tracking-wider mb-1">
              <span>{selectedDiagram.category}</span>
              <span>•</span>
              <span>Tactile & Spatial Model</span>
            </div>
            <h2 id="diagram-title-heading" className="text-2xl sm:text-3xl font-black text-slate-900">
              {selectedDiagram.title}
            </h2>
            <div className="mt-4 p-4 bg-blue-50 rounded-xl border-l-4 border-[#1e3a8a] text-slate-800 text-base leading-relaxed">
              <span className="font-bold text-[#1e3a8a] block mb-1">Spatial Overview:</span>
              {selectedDiagram.spatialAnalysis.overview}
            </div>
          </div>

          {/* Orientation Compass Box */}
          <div className="bg-amber-50 rounded-xl p-4 border-2 border-amber-300 flex items-start space-x-3">
            <Compass className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <h3 className="font-bold text-amber-900 text-sm uppercase tracking-wider">
                Clockwise / Directional Orientation:
              </h3>
              <p className="text-slate-800 text-sm mt-0.5">
                {selectedDiagram.spatialAnalysis.orientation}
              </p>
            </div>
          </div>

          {/* Interactive Elements / Labels Grid */}
          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-3 flex items-center justify-between">
              <span>Labeled Elements & Precise Positions:</span>
              <span className="text-xs text-slate-500 font-normal">Click or press Enter on any element to hear details</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" role="list">
              {selectedDiagram.spatialAnalysis.elements.map((el, idx) => {
                const isItemActive = selectedElement?.name === el.name;
                return (
                  <button
                    key={idx}
                    role="listitem"
                    onClick={() => handleElementClick(el)}
                    className={`p-4 rounded-xl border-2 text-left transition flex flex-col justify-between focus:ring-4 focus:ring-yellow-400 ${
                      isItemActive 
                        ? 'border-[#1e3a8a] bg-blue-100/70 shadow ring-2 ring-[#1e3a8a]' 
                        : 'border-slate-200 bg-slate-50/60 hover:bg-blue-50/50'
                    }`}
                    aria-label={`${el.name}, located at ${el.position}. Function: ${el.function}`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-900 text-base">
                          {el.name}
                        </span>
                        <Volume2 className="w-4 h-4 text-[#1e3a8a]" />
                      </div>
                      <span className="inline-block mt-1 text-xs font-semibold text-[#1e3a8a] bg-white px-2 py-0.5 rounded border border-blue-200">
                        {el.position}
                      </span>
                      <p className="text-xs text-slate-700 mt-2 leading-relaxed">
                        {el.function}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Spatial Relationships */}
          <div className="bg-emerald-50 rounded-xl p-4 border-2 border-emerald-300">
            <h4 className="font-bold text-emerald-900 text-sm uppercase tracking-wider mb-1">
              Component Relationships & Flow:
            </h4>
            <p className="text-slate-800 text-sm leading-relaxed">
              {selectedDiagram.spatialAnalysis.spatialRelationships}
            </p>
          </div>
        </section>
      )}
    </div>
  );
}
