import React, { useState, useEffect, useRef } from 'react';
import { SLIDES_DATA } from './slidesData';
import { Slide, SlideAnnotation } from './types';
import Sidebar from './components/Sidebar';
import SlideRenderer from './components/SlideRenderer';
import PresenterPanel from './components/PresenterPanel';
import WhiteboardCanvas from './components/WhiteboardCanvas';
import { 
  ChevronLeft, 
  ChevronRight, 
  LayoutGrid, 
  Presentation, 
  Maximize, 
  Sparkles, 
  Settings, 
  HelpCircle,
  Menu,
  FileText,
  Info
} from 'lucide-react';

export default function App() {
  // Slide selection
  const [currentSlideId, setCurrentSlideId] = useState<number>(1);
  const currentSlide = SLIDES_DATA.find((s) => s.id === currentSlideId) || SLIDES_DATA[0];

  // Visual/Grid state
  const [isGridView, setIsGridView] = useState<boolean>(false);
  const [accentColor, setAccentColor] = useState<string>('#3b82f6'); // Default Electric Blue

  // Screen layout collapses
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);
  const [presenterCollapsed, setPresenterCollapsed] = useState<boolean>(false);

  // Whiteboard drawings state
  const [isDrawingMode, setIsDrawingMode] = useState<boolean>(false);
  const [brushColor, setBrushColor] = useState<string>('#ef4444'); // Default warning red
  const [brushWidth, setBrushWidth] = useState<number>(4);
  const [annotations, setAnnotations] = useState<SlideAnnotation[]>(() => {
    const saved = localStorage.getItem('krunal_slide_annotations');
    return saved ? JSON.parse(saved) : [];
  });

  // Custom persistent presenter notes
  const [editedNotes, setEditedNotes] = useState<{ [slideId: number]: string }>(() => {
    const saved = localStorage.getItem('krunal_slide_edited_notes');
    return saved ? JSON.parse(saved) : {};
  });

  // Fullscreen container
  const fullscreenRef = useRef<HTMLDivElement | null>(null);

  // Key Event triggers
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Do not navigate if user is actively writing in input or textarea
      if (document.activeElement?.tagName === 'INPUT' || document.activeElement?.tagName === 'TEXTAREA') {
        return;
      }

      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        setCurrentSlideId((prev) => Math.min(SLIDES_DATA.length, prev + 1));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setCurrentSlideId((prev) => Math.max(1, prev - 1));
      } else if (e.key === 'Escape') {
        setIsDrawingMode(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // Save annotations to LocalStorage
  useEffect(() => {
    localStorage.setItem('krunal_slide_annotations', JSON.stringify(annotations));
  }, [annotations]);

  // Save edited notes to LocalStorage
  useEffect(() => {
    localStorage.setItem('krunal_slide_edited_notes', JSON.stringify(editedNotes));
  }, [editedNotes]);

  const updateEditedNote = (slideId: number, text: string) => {
    setEditedNotes((prev) => ({
      ...prev,
      [slideId]: text,
    }));
  };

  // Whiteboard drawing commands
  const undoAnnotation = () => {
    setAnnotations((prev) => {
      // Filter out only the very last annotation for the active slide
      const currentSlideAnnotations = prev.filter((ann) => ann.slideId === currentSlideId);
      if (currentSlideAnnotations.length === 0) return prev;
      
      const lastToUndo = currentSlideAnnotations[currentSlideAnnotations.length - 1];
      const lastIndex = prev.lastIndexOf(lastToUndo);
      
      if (lastIndex !== -1) {
        return prev.filter((_, idx) => idx !== lastIndex);
      }
      return prev;
    });
  };

  const clearCurrentSlideAnnotations = () => {
    setAnnotations((prev) => prev.filter((ann) => ann.slideId !== currentSlideId));
  };

  const clearAllAnnotations = () => {
    if (window.confirm('Are you sure you want to clear drawings across ALL slides?')) {
      setAnnotations([]);
    }
  };

  // Fullscreen helper
  const toggleFullscreen = () => {
    const el = fullscreenRef.current;
    if (!el) return;

    if (!document.fullscreenElement) {
      el.requestFullscreen().catch((err) => {
        console.error('Error enabling fullscreen mode:', err);
      });
    } else {
      document.exitFullscreen();
    }
  };

  const goToSlide = (id: number) => {
    setCurrentSlideId(id);
    setIsGridView(false);
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] text-gray-800 flex flex-col font-sans">
      
      {/* Top Application Control Bar */}
      <header className="px-6 py-4 bg-white border-b border-gray-200/80 shadow-sm flex items-center justify-between z-50 sticky top-0 select-none">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center shadow-inner">
            <Sparkles className="w-5 h-5 text-blue-600 animate-pulse" />
          </div>
          <div>
            <h1 className="text-sm font-black font-display text-gray-900 tracking-tight flex items-center gap-2">
              <span>AI Fundamentals Masterclass</span>
              <span className="text-[10px] bg-blue-50 text-blue-600 border border-blue-100/50 px-2 py-0.5 rounded-full font-bold">GOOGLE DEV STYLE</span>
            </h1>
            <p className="text-[10px] font-mono text-gray-500 font-medium">Presenter: Krunal Rana • AI Engineer & Product Architect</p>
          </div>
        </div>

        {/* Global Toolbar */}
        <div className="flex items-center gap-2">
          {/* Collapse sidebar toggles on desktop */}
          <button 
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className={`p-2 rounded-lg text-xs font-semibold hover:bg-gray-100 text-gray-500 hover:text-gray-800 transition-colors hidden lg:flex items-center gap-1 border border-gray-200 bg-white`}
            title={sidebarCollapsed ? "Expand Slide List Sidebar" : "Hide Slide List Sidebar"}
          >
            <Menu className="w-4 h-4" />
          </button>
          
          <button 
            onClick={() => setIsGridView(!isGridView)}
            className={`p-2 rounded-lg text-xs font-semibold hover:bg-gray-100 text-gray-500 hover:text-gray-800 transition-colors flex items-center gap-1.5 border border-gray-200 bg-white shadow-sm`}
            title="Toggle Card Grid View"
          >
            {isGridView ? <Presentation className="w-4 h-4 text-blue-600" /> : <LayoutGrid className="w-4 h-4 text-blue-600" />}
            <span className="hidden sm:inline font-mono">{isGridView ? "Presentation" : "All Slides"}</span>
          </button>

          <button 
            onClick={toggleFullscreen}
            className="p-2 rounded-lg text-xs font-semibold hover:bg-gray-100 text-gray-500 hover:text-gray-800 transition-colors border border-gray-200 bg-white shadow-sm"
            title="Toggle Fullscreen"
          >
            <Maximize className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Main Content Layout Grid */}
      <main className="flex-1 w-full max-w-8xl mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch relative">
        
        {/* Left Side: Thumbnail List Sidebar */}
        <div className={`col-span-1 lg:col-span-3 transition-all duration-300 ${
          sidebarCollapsed ? 'hidden lg:hidden' : 'block'
        } ${isGridView ? 'hidden lg:block lg:col-span-2 opacity-50 pointer-events-none' : ''}`}>
          <Sidebar 
            slides={SLIDES_DATA} 
            currentSlideId={currentSlideId} 
            goToSlide={goToSlide}
            accentColor={accentColor}
          />
        </div>

        {/* Center: Slide Viewer Workspace */}
        <div className={`col-span-1 transition-all duration-300 ${
          isGridView 
            ? 'lg:col-span-12' 
            : `lg:col-span-${
                (sidebarCollapsed ? 0 : 3) + (presenterCollapsed ? 0 : 3) === 6 ? '6' :
                (sidebarCollapsed ? 0 : 3) + (presenterCollapsed ? 0 : 3) === 3 ? '9' : '12'
              }`
        }`}>
          
          {isGridView ? (
            /* Bento Layout: All Slides Grid Overview */
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 bg-white p-5 rounded-2xl border border-gray-200 shadow-sm">
                <div>
                  <h3 className="font-extrabold text-gray-900 text-lg tracking-tight">Full Presentation Arc (21 Slides)</h3>
                  <p className="text-xs text-gray-500 mt-0.5">Click any slide card below to navigate directly and open its active interactive sandbox.</p>
                </div>
                <button 
                  onClick={() => setIsGridView(false)}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-xl text-xs font-bold text-white shadow-sm hover:shadow transition-all flex items-center justify-center gap-1.5 self-start"
                >
                  <Presentation className="w-3.5 h-3.5" />
                  <span>Start Slide Show</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {SLIDES_DATA.map((slide) => (
                  <button
                    key={slide.id}
                    onClick={() => goToSlide(slide.id)}
                    className="aspect-[16/10] bg-white border border-gray-200 hover:border-blue-500 hover:shadow-lg rounded-2xl p-5 text-left transition-all duration-300 group flex flex-col justify-between relative overflow-hidden text-gray-700 hover:scale-[1.01]"
                  >
                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-[10px] font-mono text-gray-400 uppercase font-bold">Slide {slide.id}</span>
                        <span className="px-1.5 py-0.5 bg-gray-50 border border-gray-200 rounded text-[9px] font-mono font-bold tracking-wider text-gray-500 uppercase">
                          {slide.type}
                        </span>
                      </div>
                      <h4 className="font-extrabold text-gray-900 text-sm line-clamp-1 group-hover:text-blue-600 transition-colors">
                        {slide.title}
                      </h4>
                      {slide.subtitle && (
                        <p className="text-[10px] text-gray-500 mt-0.5 truncate">{slide.subtitle}</p>
                      )}
                    </div>
                    
                    <p className="text-[11px] text-gray-500 leading-relaxed line-clamp-2 mt-2 bg-gray-50 p-2 rounded-lg border border-gray-100">
                      {slide.presenterNotes || "No recorded speaker notes."}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            /* Dedicated Focused Slide Screen */
            <div className="flex flex-col gap-4 h-full justify-between">
              
              {/* Dynamic Presentation Window Wrapper (with Fullscreen Capability) */}
              <div 
                ref={fullscreenRef}
                className="flex-1 bg-white border border-gray-200 rounded-2xl relative overflow-hidden shadow-md flex flex-col justify-between min-h-[440px]"
                id="presentation-window-container"
              >
                {/* Responsive Whiteboard Overlay */}
                <WhiteboardCanvas 
                  slideId={currentSlide.id}
                  isDrawingMode={isDrawingMode}
                  brushColor={brushColor}
                  brushWidth={brushWidth}
                  annotations={annotations}
                  setAnnotations={setAnnotations}
                />

                {/* Laser Pointer simulation when drawing mode is off and user hovers over slide */}
                <div className="w-full h-full">
                  <SlideRenderer slide={currentSlide} accentColor={accentColor} />
                </div>

                {/* Micro Floating Navigation overlay inside presentation container (hidden during actual clean presentation) */}
                <div className="absolute bottom-4 right-4 z-50 flex items-center gap-1.5 bg-white/95 border border-gray-200 px-3 py-1.5 rounded-full select-none backdrop-blur shadow-md text-gray-800">
                  <button
                    onClick={() => setCurrentSlideId((prev) => Math.max(1, prev - 1))}
                    disabled={currentSlide.id === 1}
                    className="p-1 rounded bg-gray-100 hover:bg-gray-200 text-gray-600 disabled:opacity-30 transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="text-[11px] font-mono font-bold text-gray-900 px-1">
                    {currentSlide.id} / {SLIDES_DATA.length}
                  </span>
                  <button
                    onClick={() => setCurrentSlideId((prev) => Math.min(SLIDES_DATA.length, prev + 1))}
                    disabled={currentSlide.id === SLIDES_DATA.length}
                    className="p-1 rounded bg-gray-100 hover:bg-gray-200 text-gray-600 disabled:opacity-30 transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Tips & Guidance bar for Krunal Rana */}
              <div className="p-3 bg-blue-50 border border-blue-100/60 rounded-xl text-xs text-blue-800 flex items-center gap-2 select-none shadow-sm">
                <Info className="w-4 h-4 text-blue-600 shrink-0" />
                <span>
                  <strong>Google Developer Tip:</strong> Use your keyboard <strong>Right Arrow / Spacebar</strong> to go forward, and <strong>Left Arrow</strong> to go back. Click <strong>Draw Mode</strong> on the right to annotate live!
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Right Side: Presenter Panel & Companion */}
        <div className={`col-span-1 lg:col-span-3 transition-all duration-300 ${
          presenterCollapsed ? 'hidden lg:hidden' : 'block'
        } ${isGridView ? 'hidden' : ''}`}>
          <PresenterPanel 
            currentSlide={currentSlide}
            totalSlides={SLIDES_DATA.length}
            goToSlide={goToSlide}
            isGridView={isGridView}
            setIsGridView={setIsGridView}
            accentColor={accentColor}
            setAccentColor={setAccentColor}
            isDrawingMode={isDrawingMode}
            setIsDrawingMode={setIsDrawingMode}
            brushColor={brushColor}
            setBrushColor={setBrushColor}
            brushWidth={brushWidth}
            setBrushWidth={setBrushWidth}
            undoAnnotation={undoAnnotation}
            clearCurrentSlideAnnotations={clearCurrentSlideAnnotations}
            clearAllAnnotations={clearAllAnnotations}
            toggleFullscreen={toggleFullscreen}
            editedNotes={editedNotes}
            updateEditedNote={updateEditedNote}
          />
        </div>

      </main>

      {/* Global Bottom Credit / Status line */}
      <footer className="py-4 px-6 border-t border-gray-200 bg-white text-center text-[11px] text-gray-400 font-mono mt-auto flex flex-col sm:flex-row justify-between items-center gap-2 select-none shadow-inner">
        <span>Developed for Krunal Rana • AI Engineer & Product Architect</span>
        <span className="font-bold text-gray-500">Google AI Studio • Premium White Developer Workspace</span>
      </footer>

    </div>
  );
}
