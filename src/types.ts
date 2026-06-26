export interface Slide {
  id: number;
  title: string;
  subtitle?: string;
  type: 
    | 'title' 
    | 'about' 
    | 'timeline' 
    | 'comparison' 
    | 'flowchart' 
    | 'landscape' 
    | 'grid' 
    | 'interactive-predict' 
    | 'interactive-crtf' 
    | 'concept' 
    | 'hub-spoke' 
    | 'text-highlight'
    | 'thank-you';
  bullets?: string[];
  timelineItems?: { label: string; sublabel?: string; desc?: string; highlight?: boolean }[];
  gridItems?: { title: string; desc: string; iconName?: string; tags?: string[] }[];
  comparisons?: { label: string; left: string; right: string; highlight?: boolean }[];
  flowSteps?: { step: string; desc: string; icon?: string }[];
  presenterNotes: string;
}

export type ThemePreset = 'navy-electric' | 'obsidian-gold' | 'emerald-cyber' | 'minimal-light';

export interface SlideAnnotation {
  slideId: number;
  points: { x: number; y: number; type: 'start' | 'draw' }[];
  color: string;
  width: number;
}
