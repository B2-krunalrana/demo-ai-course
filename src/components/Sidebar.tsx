import React, { useState } from 'react';
import { Slide } from '../types';
import { Search, Sparkles, BookOpen } from 'lucide-react';

interface SidebarProps {
  slides: Slide[];
  currentSlideId: number;
  goToSlide: (id: number) => void;
  accentColor: string;
}

export default function Sidebar({
  slides,
  currentSlideId,
  goToSlide,
  accentColor,
}: SidebarProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredSlides = slides.filter((s) => {
    const q = searchQuery.toLowerCase();
    return (
      s.title.toLowerCase().includes(q) ||
      (s.subtitle && s.subtitle.toLowerCase().includes(q)) ||
      s.bullets?.some((b) => b.toLowerCase().includes(q)) ||
      (s.presenterNotes && s.presenterNotes.toLowerCase().includes(q))
    );
  });

  return (
    <div className="w-full h-full bg-white border border-gray-200/80 rounded-2xl flex flex-col overflow-hidden shadow-sm select-none transition-all duration-300 hover:border-gray-300/90 hover:shadow-md">
      
      {/* Search Input Block */}
      <div className="p-4 border-b border-gray-150 bg-gray-50/60">
        <div className="relative">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-400">
            <Search className="w-4 h-4" />
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search slides, text, notes..."
            className="w-full bg-white text-xs text-gray-800 rounded-lg pl-9 pr-4 py-2.5 border border-gray-250 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 font-sans transition-all placeholder-gray-400 shadow-sm"
          />
        </div>
      </div>

      {/* Slide Thumbnails List */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2 max-h-[580px] bg-white">
        {filteredSlides.length > 0 ? (
          filteredSlides.map((slide) => {
            const isActive = slide.id === currentSlideId;
            return (
              <button
                key={slide.id}
                onClick={() => goToSlide(slide.id)}
                className={`w-full text-left p-3 rounded-xl border transition-all flex gap-3 group relative ${
                  isActive
                    ? 'bg-blue-50/50 border-blue-200/80 shadow-sm'
                    : 'bg-white border-gray-100 hover:bg-gray-50/60 hover:border-gray-200'
                }`}
                style={{ 
                  borderLeft: isActive ? `3.5px solid ${accentColor}` : undefined 
                }}
              >
                {/* Micro Number ID */}
                <div 
                  className={`w-6 h-6 rounded-md font-mono text-xs font-extrabold flex items-center justify-center shrink-0 transition-colors ${
                    isActive 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-gray-100 text-gray-400 group-hover:text-gray-600 group-hover:bg-gray-200'
                  }`}
                  style={{ backgroundColor: isActive ? accentColor : undefined, color: isActive ? '#ffffff' : undefined }}
                >
                  {slide.id}
                </div>

                <div className="min-w-0 flex-1">
                  <h4 className={`text-xs font-bold leading-tight truncate ${isActive ? 'text-gray-950 font-extrabold' : 'text-gray-600 group-hover:text-gray-900'}`}>
                    {slide.title}
                  </h4>
                  {slide.subtitle && (
                    <p className="text-[10px] text-gray-400 truncate mt-0.5 font-medium">
                      {slide.subtitle}
                    </p>
                  )}
                  <span className="text-[8px] font-mono uppercase tracking-wider text-gray-400 block mt-1.5 font-bold">
                    View: {slide.type}
                  </span>
                </div>

                {isActive && (
                  <span className="absolute top-3 right-3 w-1.5 h-1.5 rounded-full" style={{ backgroundColor: accentColor }} />
                )}
              </button>
            );
          })
        ) : (
          <div className="p-8 text-center text-gray-400 text-xs bg-white">
            <BookOpen className="w-8 h-8 text-gray-300 mx-auto mb-2 opacity-80" />
            <p className="font-medium">No slides match search.</p>
          </div>
        )}
      </div>

      {/* Footer Info */}
      <div className="p-3 bg-gray-50 border-t border-gray-150 text-[9px] font-mono text-gray-400 flex justify-between items-center font-semibold">
        <span>Krunal Rana Masterclass</span>
        <div className="flex items-center gap-1.5">
          <Sparkles className="w-3 h-3 text-blue-500 animate-spin" />
          <span className="text-blue-600">Active Arc</span>
        </div>
      </div>

    </div>
  );
}
