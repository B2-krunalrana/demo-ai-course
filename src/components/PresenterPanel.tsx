import React, { useState, useEffect } from 'react';
import { Slide, ThemePreset } from '../types';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Eraser, 
  Undo, 
  FileText, 
  LayoutGrid, 
  Presentation, 
  Maximize, 
  Clock, 
  Sparkles, 
  Trash2,
  ChevronRight,
  ChevronLeft
} from 'lucide-react';

interface PresenterPanelProps {
  currentSlide: Slide;
  totalSlides: number;
  goToSlide: (id: number) => void;
  isGridView: boolean;
  setIsGridView: (val: boolean) => void;
  accentColor: string;
  setAccentColor: (color: string) => void;
  isDrawingMode: boolean;
  setIsDrawingMode: (val: boolean) => void;
  brushColor: string;
  setBrushColor: (color: string) => void;
  brushWidth: number;
  setBrushWidth: (width: number) => void;
  undoAnnotation: () => void;
  clearCurrentSlideAnnotations: () => void;
  clearAllAnnotations: () => void;
  toggleFullscreen: () => void;
  // Custom edited notes persistency
  editedNotes: { [slideId: number]: string };
  updateEditedNote: (slideId: number, text: string) => void;
}

export default function PresenterPanel({
  currentSlide,
  totalSlides,
  goToSlide,
  isGridView,
  setIsGridView,
  accentColor,
  setAccentColor,
  isDrawingMode,
  setIsDrawingMode,
  brushColor,
  setBrushColor,
  brushWidth,
  setBrushWidth,
  undoAnnotation,
  clearCurrentSlideAnnotations,
  clearAllAnnotations,
  toggleFullscreen,
  editedNotes,
  updateEditedNote,
}: PresenterPanelProps) {
  // Timer States
  const [timeLeft, setTimeLeft] = useState(1200); // 20 minutes in seconds
  const [timerActive, setTimerActive] = useState(false);
  const [timerType, setTimerType] = useState<'countdown' | 'stopwatch'>('countdown');
  const [stopwatchTime, setStopwatchTime] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (timerActive) {
      interval = setInterval(() => {
        if (timerType === 'countdown') {
          setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
        } else {
          setStopwatchTime((prev) => prev + 1);
        }
      }, 1000);
    } else if (interval) {
      clearInterval(interval);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [timerActive, timerType]);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const resetTimer = () => {
    setTimerActive(false);
    if (timerType === 'countdown') {
      setTimeLeft(1200); // Reset to 20 minutes
    } else {
      setStopwatchTime(0);
    }
  };

  const activeNotes = editedNotes[currentSlide.id] !== undefined 
    ? editedNotes[currentSlide.id] 
    : currentSlide.presenterNotes;

  const handleNotesChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    updateEditedNote(currentSlide.id, e.target.value);
  };

  const handleResetNotes = () => {
    updateEditedNote(currentSlide.id, currentSlide.presenterNotes);
  };

  const themes = [
    { name: "Electric Blue", value: "#1a73e8" },
    { name: "Cyber Green", value: "#34a853" },
    { name: "Ruby Red", value: "#ea4335" },
    { name: "Amber Gold", value: "#fbbc05" }
  ];

  const brushes = [
    { name: "Red Warning", value: "#ea4335" },
    { name: "Google Blue", value: "#1a73e8" },
    { name: "Google Green", value: "#34a853" },
    { name: "Dark Charcoal", value: "#202124" }
  ];

  return (
    <div className="w-full bg-white border border-gray-200 shadow-sm rounded-2xl p-5 flex flex-col gap-5 select-none transition-all duration-300 hover:border-gray-300">
      
      {/* Session Header Controls */}
      <div className="flex items-center justify-between border-b border-gray-200 pb-4">
        <div className="flex items-center gap-2">
          <Clock className="w-5 h-5 text-gray-400" style={{ color: accentColor }} />
          <h3 className="font-extrabold text-gray-900 text-sm uppercase tracking-wider font-display">Presenter Companion</h3>
        </div>
        <div className="flex items-center gap-1">
          <button 
            onClick={() => setIsGridView(false)}
            className={`p-1.5 rounded-lg text-[11px] font-bold flex items-center gap-1 transition-all border ${!isGridView ? 'bg-blue-50 text-blue-600 border-blue-100 shadow-sm' : 'bg-white border-gray-200 hover:bg-gray-50 text-gray-500'}`}
            title="Single Slide Presentation View"
          >
            <Presentation className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Presenter View</span>
          </button>
          <button 
            onClick={() => setIsGridView(true)}
            className={`p-1.5 rounded-lg text-[11px] font-bold flex items-center gap-1 transition-all border ${isGridView ? 'bg-blue-50 text-blue-600 border-blue-100 shadow-sm' : 'bg-white border-gray-200 hover:bg-gray-50 text-gray-500'}`}
            title="Overview Thumbnail Deck View"
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">All Cards</span>
          </button>
          <button 
            onClick={toggleFullscreen}
            className="p-1.5 rounded-lg text-[11px] font-bold bg-white border border-gray-200 hover:bg-gray-50 text-gray-500 transition-all flex items-center gap-1"
            title="Toggle Fullscreen"
          >
            <Maximize className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Slide Navigation & Progress Bar */}
      {!isGridView && (
        <div className="space-y-2">
          <div className="flex justify-between items-center text-xs font-mono">
            <span className="text-gray-400 font-bold">Progress</span>
            <span className="text-gray-900 font-extrabold">{currentSlide.id} / {totalSlides}</span>
          </div>
          <div className="w-full bg-gray-150 h-2 rounded-full overflow-hidden border border-gray-200/50">
            <div 
              className="h-full transition-all duration-300 rounded-full" 
              style={{ width: `${(currentSlide.id / totalSlides) * 100}%`, backgroundColor: accentColor }}
            />
          </div>
          <div className="flex justify-between gap-2 pt-1">
            <button
              onClick={() => goToSlide(Math.max(1, currentSlide.id - 1))}
              disabled={currentSlide.id === 1}
              className="flex-1 py-1.5 px-3 rounded-lg bg-white border border-gray-200 hover:bg-gray-50 hover:border-gray-300 disabled:opacity-30 text-xs font-bold text-gray-700 hover:text-gray-900 flex items-center justify-center gap-1 transition-all shadow-sm"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Back</span>
            </button>
            <button
              onClick={() => goToSlide(Math.min(totalSlides, currentSlide.id + 1))}
              disabled={currentSlide.id === totalSlides}
              className="flex-1 py-1.5 px-3 rounded-lg bg-white border border-gray-200 hover:bg-gray-50 hover:border-gray-300 disabled:opacity-30 text-xs font-bold text-gray-700 hover:text-gray-900 flex items-center justify-center gap-1 transition-all shadow-sm"
            >
              <span>Next</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Interactive StopWatch / Session Timer */}
      <div className="p-4 rounded-xl bg-gray-50 border border-gray-200 flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <div className="flex gap-2 text-[10px] font-mono text-gray-400 uppercase mb-1 font-bold">
            <button 
              onClick={() => { setTimerType('countdown'); resetTimer(); }} 
              className={`transition-colors py-0.5 px-1 rounded ${timerType === 'countdown' ? 'text-blue-600 bg-blue-50 border border-blue-100/50 font-extrabold' : 'hover:text-gray-600'}`}
            >
              ⏳ Countdown (20m)
            </button>
            <span className="text-gray-300">|</span>
            <button 
              onClick={() => { setTimerType('stopwatch'); resetTimer(); }} 
              className={`transition-colors py-0.5 px-1 rounded ${timerType === 'stopwatch' ? 'text-blue-600 bg-blue-50 border border-blue-100/50 font-extrabold' : 'hover:text-gray-600'}`}
            >
              ⏱ Stopwatch
            </button>
          </div>
          <div className="text-2xl font-mono font-black text-gray-900 tracking-wider">
            {timerType === 'countdown' ? formatTime(timeLeft) : formatTime(stopwatchTime)}
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <button
            onClick={() => setTimerActive(!timerActive)}
            className="p-2 rounded-lg bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 transition-colors shadow-sm"
          >
            {timerActive ? <Pause className="w-4 h-4 text-amber-500 animate-pulse" /> : <Play className="w-4 h-4 text-emerald-500" />}
          </button>
          <button
            onClick={resetTimer}
            className="p-2 rounded-lg bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 transition-colors shadow-sm"
            title="Reset Timer"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Slide Whiteboard Annotation Controls */}
      <div className="space-y-3 p-4 rounded-xl bg-gray-50 border border-gray-200">
        <div className="flex justify-between items-center">
          <h4 className="text-xs font-mono text-gray-400 uppercase tracking-wider flex items-center gap-1 font-bold">
            <Sparkles className="w-3.5 h-3.5" style={{ color: accentColor }} />
            <span>Screen Annotation Layer</span>
          </h4>
          <button
            onClick={() => setIsDrawingMode(!isDrawingMode)}
            className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase transition-all ${
              isDrawingMode 
                ? 'bg-emerald-50 text-emerald-600 border border-emerald-200' 
                : 'bg-white text-gray-400 border border-gray-200 shadow-sm'
            }`}
          >
            {isDrawingMode ? '● Whiteboard Active' : '○ Draw Mode Off'}
          </button>
        </div>

        {isDrawingMode && (
          <div className="space-y-3 pt-2 border-t border-gray-200">
            {/* Ink Color Selector */}
            <div className="flex justify-between items-center gap-1">
              <span className="text-[10px] font-mono text-gray-400 uppercase font-bold">Ink Color:</span>
              <div className="flex gap-1.5">
                {brushes.map((b) => (
                  <button
                    key={b.value}
                    onClick={() => setBrushColor(b.value)}
                    className="w-4 h-4 rounded-full transition-all border border-gray-300 focus:outline-none"
                    style={{ 
                      backgroundColor: b.value,
                      boxShadow: brushColor === b.value ? `0 0 0 2px #ffffff, 0 0 0 3px ${b.value}` : 'none'
                    }}
                    title={b.name}
                  />
                ))}
              </div>
            </div>

            {/* Ink Width Selector */}
            <div className="flex justify-between items-center gap-2">
              <span className="text-[10px] font-mono text-gray-400 uppercase shrink-0 font-bold">Line Width:</span>
              <input 
                type="range" 
                min="2" 
                max="10" 
                value={brushWidth} 
                onChange={(e) => setBrushWidth(Number(e.target.value))}
                className="w-full accent-blue-600 bg-gray-200 h-1 rounded-full cursor-pointer focus:outline-none"
              />
              <span className="text-[10px] font-mono text-gray-500 w-5 text-right font-bold">{brushWidth}px</span>
            </div>

            {/* Drawing Commands */}
            <div className="grid grid-cols-3 gap-1 select-none">
              <button
                onClick={undoAnnotation}
                className="py-1 px-1.5 rounded bg-white border border-gray-200 hover:bg-gray-50 text-gray-600 hover:text-gray-900 text-[10px] font-mono flex items-center justify-center gap-1 transition-all shadow-sm"
                title="Undo last line"
              >
                <Undo className="w-3 h-3 text-blue-600" />
                <span>Undo</span>
              </button>
              <button
                onClick={clearCurrentSlideAnnotations}
                className="py-1 px-1.5 rounded bg-white border border-gray-200 hover:bg-gray-50 text-gray-600 hover:text-gray-900 text-[10px] font-mono flex items-center justify-center gap-1 transition-all shadow-sm"
                title="Clear current drawing"
              >
                <Eraser className="w-3 h-3 text-amber-500" />
                <span>Clear Slide</span>
              </button>
              <button
                onClick={clearAllAnnotations}
                className="py-1 px-1.5 rounded bg-white border border-gray-200 hover:bg-gray-50 text-gray-600 hover:text-gray-900 text-[10px] font-mono flex items-center justify-center gap-1 transition-all shadow-sm"
                title="Clear all drawings"
              >
                <Trash2 className="w-3 h-3 text-red-500" />
                <span>Reset All</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Interactive Speaker Notes & Notes Customizer Scratchpad */}
      <div className="space-y-2 flex-1 flex flex-col bg-white">
        <div className="flex justify-between items-center select-none">
          <div className="flex items-center gap-1.5">
            <FileText className="w-4 h-4 text-gray-400" />
            <h4 className="text-xs font-mono text-gray-400 uppercase tracking-wider font-bold">Speaker Notes & Reminders</h4>
          </div>
          <button 
            onClick={handleResetNotes}
            className="text-[10px] font-mono text-gray-400 hover:text-gray-700 transition-colors font-bold"
            title="Restore original notes"
          >
            Restore Default
          </button>
        </div>

        <textarea
          value={activeNotes}
          onChange={handleNotesChange}
          placeholder="No speaker notes recorded for this card. Click to type persistent presenter notes..."
          className="w-full flex-1 bg-white border border-gray-200 rounded-xl p-3 text-xs text-gray-700 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 font-sans leading-relaxed resize-none min-h-[140px] transition-all shadow-inner"
        />
        <span className="text-[9px] font-mono text-gray-400 italic block mt-0.5 text-right select-none font-medium">
          ✏️ Auto-saves edits to browser state storage.
        </span>
      </div>

      {/* Slide Accent Theme Switcher */}
      <div className="p-4 rounded-xl bg-gray-50 border border-gray-200 space-y-2.5">
        <span className="text-[10px] font-mono text-gray-400 uppercase block font-bold">Accent Color Interface Theme:</span>
        <div className="grid grid-cols-4 gap-1.5">
          {themes.map((t) => (
            <button
              key={t.value}
              onClick={() => setAccentColor(t.value)}
              className="p-1 bg-white border border-gray-200 text-[10px] font-mono font-extrabold hover:bg-gray-50 hover:border-gray-300 transition-all text-center block truncate rounded"
              style={{ 
                color: t.value,
                borderColor: accentColor === t.value ? t.value : undefined,
                borderWidth: accentColor === t.value ? '2px' : '1px'
              }}
            >
              {t.name.split(' ')[1]}
            </button>
          ))}
        </div>
      </div>

    </div>
  );
}
