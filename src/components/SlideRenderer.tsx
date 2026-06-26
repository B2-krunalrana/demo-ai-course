import React, { useState } from 'react';
import { Slide } from '../types';
import { motion } from 'framer-motion';
import { 
  Cpu, 
  BrainCircuit, 
  ShieldAlert, 
  Zap, 
  Database, 
  LineChart, 
  Sparkles, 
  MessageSquareText, 
  ArrowRight, 
  Copy, 
  Check, 
  RotateCcw, 
  Info, 
  Linkedin, 
  Github, 
  Mail, 
  Globe, 
  GraduationCap, 
  Code, 
  Users, 
  Layers,
  MousePointerClick
} from 'lucide-react';

interface SlideRendererProps {
  slide: Slide;
  accentColor: string;
}

export default function SlideRenderer({ slide, accentColor }: SlideRendererProps) {
  // Laser Pointer or focus helpers inside slide are styled using tailwind classes
  
  // 1. Interactive Predict Game States (Slide 10)
  const [predictText, setPredictText] = useState<string>('Once upon');
  const [lastSelected, setLastSelected] = useState<string>('');
  
  const getNextPredictions = (text: string) => {
    const norm = text.trim().toLowerCase();
    if (norm.endsWith('once upon')) {
      return [
        { word: 'a', prob: '84.2%' },
        { word: 'the', prob: '11.5%' },
        { word: 'an', prob: '3.1%' },
        { word: 'some', prob: '0.8%' },
        { word: 'my', prob: '0.4%' }
      ];
    } else if (norm.endsWith('once upon a')) {
      return [
        { word: 'time', prob: '96.8%' },
        { word: 'hill', prob: '1.2%' },
        { word: 'midnight', prob: '0.9%' },
        { word: 'star', prob: '0.6%' },
        { word: 'dream', prob: '0.5%' }
      ];
    } else if (norm.endsWith('once upon a time')) {
      return [
        { word: 'there', prob: '54.5%' },
        { word: 'in', prob: '22.3%' },
        { word: 'was', prob: '15.1%' },
        { word: 'an', prob: '4.8%' },
        { word: 'lived', prob: '3.3%' }
      ];
    } else if (norm.endsWith('once upon a time there')) {
      return [
        { word: 'was', prob: '78.2%' },
        { word: 'lived', prob: '14.5%' },
        { word: 'came', prob: '3.1%' },
        { word: 'stood', prob: '2.4%' },
        { word: 'reigned', prob: '1.8%' }
      ];
    } else if (norm.endsWith('once upon a time there was')) {
      return [
        { word: 'a', prob: '62.0%' },
        { word: 'an', prob: '18.4%' },
        { word: 'no', prob: '8.2%' },
        { word: 'little', prob: '6.1%' },
        { word: 'the', prob: '5.3%' }
      ];
    } else {
      // General fallbacks
      return [
        { word: 'and', prob: '18.2%' },
        { word: 'with', prob: '12.5%' },
        { word: 'intelligence', prob: '9.4%' },
        { word: 'human', prob: '8.1%' },
        { word: 'solutions', prob: '7.3%' }
      ];
    }
  };

  const handlePredictWordClick = (word: string) => {
    setPredictText((prev) => `${prev} ${word}`);
    setLastSelected(word);
  };

  const resetPredictGame = () => {
    setPredictText('Once upon');
    setLastSelected('');
  };

  // 2. Interactive CRTF Builder Sandbox States (Slide 14 & 15)
  const [crtfPreset, setCrtfPreset] = useState<'lawyer' | 'hr' | 'code'>('lawyer');
  const [copiedPrompt, setCopiedPrompt] = useState<boolean>(false);
  const [customContext, setCustomContext] = useState<string>('');
  const [customRole, setCustomRole] = useState<string>('');
  const [customTask, setCustomTask] = useState<string>('');
  const [customFormat, setCustomFormat] = useState<string>('');

  const crtfPresets = {
    lawyer: {
      c: "₹50,000 was stolen via a phishing banking link on June 25th with no OTP sent.",
      r: "Cyber Crime Lawyer specializing in Indian banking regulations and RBI guidelines.",
      t: "Draft a formal legal notice to the bank branch head to request transaction reversal and log an official complaint.",
      f: "Formal legal letter format with standard headers, legal citations (e.g. RBI zero liability circular), and a 3-step action checklist.",
      vague: "Help me report a hacked bank account.",
      vagueResult: "Contact your bank's helpdesk, file an FIR at your local police station, and change your net banking passwords immediately.",
      crtfResult: `Dear Bank Manager,\n\nSubject: Immediate Redressal & Reversal of Unauthorized ₹50,000 Transaction under RBI Circular Ref: DBR.No.Leg.BC.78/09.07.005/2017-18...\n\nLEGAL CITATIONS & STANDARDS:\n- RBI Master Circular on Customer Protection: Zero liability applies as customer reported unauthorized transaction immediately and security breach originated at the systems level.\n\nACTION CHECKLIST:\n1. Reconcile transaction ID TXN9283726.\n2. Revert the funds within 10 working days.\n3. Provide CCTV/IP login audits for June 25th.`
    },
    hr: {
      c: "We are screening 250 CVs for a Senior React Engineer role. Core needs are TypeScript, Next.js, and complex state engines.",
      r: "Lead Technical Recruiter and Head of Talent at a fast-growing SaaS startup.",
      t: "Analyze and filter resumes for candidates with strong component architecture experience.",
      f: "A concise tabular scorecard (Score out of 10) with highlighted strengths and 3 core technical interview questions tailored to each resume.",
      vague: "Check some resumes for a react dev.",
      vagueResult: "Look for React experience, look at their previous companies, see if they know CSS, and schedule a call.",
      crtfResult: `| Candidate | React Core Score | TS & State Score | Key Strength | Action |\n|---|---|---|---|---|\n| Candidate A | 9/10 | 8/10 | Rebuilt state engine using Redux toolkit | Interview |\n| Candidate B | 6/10 | 4/10 | Mostly basic styling, limited complex state | Reject |\n\nPRE-SCREEN QUESTIONS:\n1. 'Explain your optimization strategy for recursive re-renders in deep DOM trees.'`
    },
    code: {
      c: "Our React application is experiencing lag during rapid key typing in a large list component.",
      r: "Principal Frontend Performance Engineer with 10+ years of V8 optimization experience.",
      t: "Diagnose and provide a working wrapper or hook to eliminate unnecessary re-renders in our list filters.",
      f: "Fully documented React TypeScript hook code snippet utilizing useMemo/useCallback, complete with a before-and-after performance benchmark graph mockup.",
      vague: "React is slow, fix typing lagging.",
      vagueResult: "Try using debouncing, use shorter lists, check for infinite loops, and restart your server.",
      crtfResult: `// Performance Optimized Custom Filter Hook\nimport { useState, useCallback, useTransition } from 'react';\n\nexport function useOptimizedSearch<T>(items: T[], keySelector: (item: T) => string) {\n  const [query, setQuery] = useState('');\n  const [isPending, startTransition] = useTransition();\n\n  const handleQueryChange = useCallback((newQuery: string) => {\n    // Use concurrent rendering transition to keep typing input smooth as silk\n    startTransition(() => {\n      setQuery(newQuery);\n    });\n  }, []);\n\n  return { query, isPending, handleQueryChange };\n}`
    }
  };

  const activeCrtf = crtfPresets[crtfPreset];

  const getCrtfFullPrompt = () => {
    const c = customContext || activeCrtf.c;
    const r = customRole || activeCrtf.r;
    const t = customTask || activeCrtf.t;
    const f = customFormat || activeCrtf.f;
    return `[ROLE]: ${r}\n\n[CONTEXT]: ${c}\n\n[TASK]: ${t}\n\n[FORMAT]: ${f}`;
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(getCrtfFullPrompt());
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 2000);
  };

  const renderIcon = (name: string, className = "w-6 h-6") => {
    switch (name) {
      case "Cpu": return <Cpu className={className} />;
      case "BrainCircuit": return <BrainCircuit className={className} />;
      case "ShieldAlert": return <ShieldAlert className={className} />;
      case "Zap": return <Zap className={className} />;
      case "Database": return <Database className={className} />;
      case "LineChart": return <LineChart className={className} />;
      case "Sparkles": return <Sparkles className={className} />;
      case "MessageSquareText": return <MessageSquareText className={className} />;
      default: return <Sparkles className={className} />;
    }
  };

  // Get dynamic colors based on user's selected accent
  const getAccentTextClass = () => {
    if (accentColor === '#1a73e8') return 'text-blue-600';
    if (accentColor === '#34a853') return 'text-emerald-600';
    if (accentColor === '#ea4335') return 'text-red-600';
    return 'text-amber-600';
  };

  const getAccentBgClass = () => {
    if (accentColor === '#1a73e8') return 'bg-blue-50 text-blue-700 border-blue-200/80';
    if (accentColor === '#34a853') return 'bg-emerald-50 text-emerald-700 border-emerald-200/80';
    if (accentColor === '#ea4335') return 'bg-red-50 text-red-700 border-red-200/80';
    return 'bg-amber-50 text-amber-700 border-amber-200/80';
  };

  const getAccentButtonClass = () => {
    if (accentColor === '#1a73e8') return 'bg-blue-600 hover:bg-blue-700 text-white shadow-sm';
    if (accentColor === '#34a853') return 'bg-[#34a853] hover:bg-emerald-700 text-white shadow-sm';
    if (accentColor === '#ea4335') return 'bg-red-600 hover:bg-red-700 text-white shadow-sm';
    return 'bg-amber-600 hover:bg-amber-700 text-white shadow-sm';
  };

  const getAccentBorderColor = () => {
    if (accentColor === '#1a73e8') return 'border-blue-500';
    if (accentColor === '#34a853') return 'border-emerald-500';
    if (accentColor === '#ea4335') return 'border-red-500';
    return 'border-amber-500';
  };

  return (
    <div className="w-full h-full flex flex-col justify-between p-6 md:p-12 relative overflow-hidden select-text bg-white">
      {/* Background soft ambient glows */}
      <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full blur-[160px] opacity-[0.06]" style={{ backgroundColor: accentColor }}></div>
      <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full blur-[160px] opacity-[0.04]" style={{ backgroundColor: accentColor }}></div>

      {/* Slide Header */}
      <div className="z-10 flex flex-col border-b border-gray-150 pb-4 mb-4 select-none">
        <div className="flex items-center justify-between">
          <p className="text-xs font-mono uppercase tracking-widest text-gray-400 flex items-center gap-2 font-bold">
            <span>Slide {slide.id} of 21</span>
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: accentColor }}></span>
            <span>AI Fundamentals Masterclass</span>
          </p>
          <div className="px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider font-extrabold" style={{ backgroundColor: `${accentColor}12`, color: accentColor, border: `1px solid ${accentColor}25` }}>
            {slide.type} VIEW
          </div>
        </div>
        <h1 className="text-3xl md:text-4xl font-extrabold font-display tracking-tight text-gray-900 mt-1">
          {slide.title}
        </h1>
        {slide.subtitle && (
          <p className="text-sm md:text-base text-gray-500 font-semibold mt-1">
            {slide.subtitle}
          </p>
        )}
      </div>

      {/* Slide Content Frame */}
      <div className="flex-1 z-10 py-2 flex flex-col justify-center min-h-[350px] overflow-y-auto">
        {/* Render base bullets above if type is standard */}
        {slide.bullets && !['title', 'interactive-crtf', 'interactive-predict', 'thank-you'].includes(slide.type) && (
          <div className="mb-4 space-y-2 select-text">
            {slide.bullets.map((bullet, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <span className="mt-2 w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: accentColor }}></span>
                <p className="text-sm md:text-base text-gray-700 leading-relaxed font-medium">{bullet}</p>
              </div>
            ))}
          </div>
        )}

        {/* Dynamic visual views */}
        {slide.type === 'title' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-6 select-text max-w-5xl mx-auto">
            {/* Left text column */}
            <div className="lg:col-span-7 text-left space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 border border-blue-100/60 rounded-full shadow-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="text-xs font-mono text-blue-700 uppercase tracking-wider font-extrabold">Enterprise-Ready Slide Deck</span>
              </div>
              
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-gray-900 leading-tight">
                {slide.title}
              </h2>
              <h3 className="text-lg md:text-xl font-bold" style={{ color: accentColor }}>
                {slide.subtitle}
              </h3>

              {/* Title Details Bullet Points */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-gray-50 border border-gray-200 shadow-sm">
                  <h4 className="text-[10px] font-mono uppercase text-gray-400 tracking-wider font-black">Target Objective</h4>
                  <p className="text-xs text-gray-700 mt-1.5 font-bold leading-relaxed">{slide.bullets?.[0]}</p>
                </div>
                <div className="p-4 rounded-xl bg-gray-50 border border-gray-200 shadow-sm">
                  <h4 className="text-[10px] font-mono uppercase text-gray-400 tracking-wider font-black">Session Leader</h4>
                  <div className="flex items-center gap-1.5 mt-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                    <p className="text-xs text-gray-900 font-extrabold">{slide.bullets?.[1]}</p>
                  </div>
                  <p className="text-[11px] text-gray-500 mt-0.5 font-medium">{slide.bullets?.[2]}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 flex-wrap pt-2">
                <div className="px-3 py-1 rounded-full bg-white border border-gray-200 text-[11px] text-gray-600 flex items-center gap-1.5 font-mono select-none font-bold shadow-sm">
                  <Sparkles className="w-3 h-3 text-blue-600" />
                  <span>21 Slides</span>
                </div>
                <div className="px-3 py-1 rounded-full bg-white border border-gray-200 text-[11px] text-gray-600 flex items-center gap-1.5 font-mono select-none font-bold shadow-sm">
                  <Cpu className="w-3 h-3 text-emerald-500" />
                  <span>Live Demos</span>
                </div>
                <div className="px-3 py-1 rounded-full bg-white border border-gray-200 text-[11px] text-gray-600 flex items-center gap-1.5 font-mono select-none font-bold shadow-sm">
                  <MousePointerClick className="w-3 h-3 text-purple-500" />
                  <span>Interactive</span>
                </div>
              </div>

              {/* Social links */}
              <div className="flex gap-2.5 pt-1">
                <a href="mailto:work.krunalrana@gmail.com" className="p-2 bg-white hover:bg-gray-50 rounded-full border border-gray-200 hover:border-gray-300 transition-all text-gray-500 hover:text-gray-800 shadow-sm" title="Email Krunal">
                  <Mail className="w-3.5 h-3.5" />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="p-2 bg-white hover:bg-gray-50 rounded-full border border-gray-200 hover:border-gray-300 transition-all text-gray-500 hover:text-gray-800 shadow-sm" title="LinkedIn Profile">
                  <Linkedin className="w-3.5 h-3.5 text-blue-600" />
                </a>
                <a href="https://github.com" target="_blank" rel="noreferrer" className="p-2 bg-white hover:bg-gray-50 rounded-full border border-gray-200 hover:border-gray-300 transition-all text-gray-500 hover:text-gray-800 shadow-sm" title="GitHub Profile">
                  <Github className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Right graphic column with a beautiful technology illustration */}
            <div className="lg:col-span-5 h-[280px] lg:h-[340px] rounded-2xl overflow-hidden border border-gray-200 shadow-md relative group bg-gray-50">
              <img 
                src="https://picsum.photos/seed/ai-architecture/600/600?blur=1" 
                alt="AI Machine Intelligence Architecture representation"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/40 via-transparent to-transparent"></div>
              <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur p-3.5 rounded-xl border border-white/50 shadow-lg text-left">
                <span className="text-[9px] font-mono uppercase tracking-widest text-blue-600 font-extrabold flex items-center gap-1">
                  <Cpu className="w-3 h-3 text-blue-500" />
                  <span>Google Cloud Architecture</span>
                </span>
                <p className="text-xs text-gray-800 font-bold mt-1">Enterprise Neural Networks Design</p>
              </div>
            </div>
          </div>
        )}

        {slide.type === 'about' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
            <div className="space-y-4 pr-0 lg:pr-4 select-text">
              <div className="p-6 rounded-2xl bg-white border border-gray-200 shadow-md relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-[0.03]">
                  <BrainCircuit className="w-24 h-24 text-gray-900" />
                </div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-sm shrink-0">
                    <img 
                      src="https://picsum.photos/seed/krunal/150/150" 
                      alt="Krunal Rana Avatar"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <h4 className="text-lg font-extrabold text-gray-900">Krunal Rana</h4>
                    <p className="text-xs font-mono text-gray-400 font-bold">AI Engineer | Product Architect</p>
                  </div>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed mb-4 italic font-medium">
                  "I specialize in bringing enterprise-grade LLM applications out of research notebooks and directly into highly scalable, automated production systems."
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-2.5 py-1 rounded bg-blue-50 text-blue-700 border border-blue-100 text-xs font-mono font-bold">1M+ Users Served</span>
                  <span className="px-2.5 py-1 rounded bg-emerald-50 text-emerald-700 border border-emerald-100 text-xs font-mono font-bold">Enterprise AI</span>
                  <span className="px-2.5 py-1 rounded bg-purple-50 text-purple-700 border border-purple-100 text-xs font-mono font-bold">RAG Architect</span>
                </div>
              </div>

              <div className="space-y-2">
                {slide.bullets?.map((b, idx) => (
                  <div key={idx} className="flex gap-2 text-sm text-gray-600 font-semibold">
                    <span className="text-blue-600 font-mono">0{idx + 1}.</span>
                    <p>{b}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {slide.gridItems?.map((item, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-white border border-gray-200 shadow-sm hover:border-gray-300 hover:shadow-md transition-all duration-300">
                  <div className="p-2 rounded-lg w-fit mb-3 bg-blue-50 text-blue-600" style={{ backgroundColor: `${accentColor}12`, color: accentColor }}>
                    {renderIcon(item.iconName || "Sparkles")}
                  </div>
                  <h5 className="font-extrabold text-gray-900 text-sm">{item.title}</h5>
                  <p className="text-xs text-gray-500 mt-1 leading-relaxed font-medium">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {slide.type === 'timeline' && (
          <div className="flex flex-col md:flex-row justify-between items-stretch gap-4 md:gap-6 py-4">
            {slide.timelineItems?.map((item, idx) => (
              <div 
                key={idx} 
                className={`flex-1 p-5 rounded-2xl border transition-all duration-300 flex flex-col justify-between ${
                  item.highlight 
                    ? `bg-blue-50/20 border shadow-md scale-102` 
                    : 'bg-white border-gray-200 hover:bg-gray-50/50 hover:border-gray-300'
                }`}
                style={{ borderColor: item.highlight ? accentColor : undefined }}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className={`px-2.5 py-1 rounded text-xs font-mono font-black uppercase ${item.highlight ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-gray-100 text-gray-500 border border-gray-200'}`}>
                      {item.label}
                    </span>
                    <span className="text-xs font-mono text-gray-400 font-bold">0{idx + 1}</span>
                  </div>
                  <h4 className="text-lg font-black text-gray-900 mb-2">{item.sublabel}</h4>
                  <p className="text-xs text-gray-500 leading-relaxed font-semibold">{item.desc}</p>
                </div>
                {idx < (slide.timelineItems?.length || 0) - 1 && (
                  <div className="hidden md:flex justify-end mt-4 text-gray-300">
                    <ArrowRight className="w-5 h-5 animate-pulse" />
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {slide.type === 'comparison' && (
          <div className="space-y-4">
            <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
              <table className="w-full text-left border-collapse min-w-[500px]">
                <thead>
                  <tr className="border-b border-gray-200 bg-gray-50 font-mono text-xs text-gray-500 uppercase">
                    <th className="p-4 font-black">Concept</th>
                    <th className="p-4 font-black">Historical Standard / Manual Era</th>
                    <th className="p-4 font-black" style={{ color: accentColor }}>AI Augmented / Generative Era</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-150 text-sm">
                  {slide.comparisons?.map((row, idx) => (
                    <tr 
                      key={idx} 
                      className={`transition-colors ${
                        row.highlight ? 'bg-blue-50/20 font-bold' : 'hover:bg-gray-50/40'
                      }`}
                    >
                      <td className="p-4 font-extrabold text-gray-900 flex items-center gap-2">
                        {row.highlight && <span className="w-1.5 h-1.5 rounded-full animate-ping" style={{ backgroundColor: accentColor }}></span>}
                        {row.label}
                      </td>
                      <td className="p-4 text-gray-500 font-medium">{row.left}</td>
                      <td className="p-4 text-gray-900 font-bold" style={{ color: row.highlight ? accentColor : undefined }}>
                        {row.right}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {slide.type === 'landscape' && (
          <div className="py-2 select-text">
            {/* Concentric Circles Visual Mockup or Flow Tree */}
            <div className="grid grid-cols-1 md:grid-cols-7 gap-3 text-center mb-6">
              {[
                { name: "AI", desc: "Mimic Intel", level: "Global" },
                { name: "ML", desc: "Data Learn", level: "Statistical" },
                { name: "DL", desc: "Neural Nets", level: "Structural" },
                { name: "GenAI", desc: "Create Media", level: "Generative" },
                { name: "LLMs", desc: "Text Expert", level: "Linguistic" },
                { name: "Agents", desc: "Tools & Logic", level: "Autonomous" },
                { name: "AGI", desc: "Human Level", level: "Universal" }
              ].map((item, idx) => (
                <div 
                  key={idx} 
                  className="p-3 rounded-xl bg-white border border-gray-200 hover:border-gray-300 shadow-sm transition-all flex flex-col justify-between hover:shadow-md"
                  style={{ borderLeft: idx === 6 ? `3.5px solid ${accentColor}` : undefined }}
                >
                  <div>
                    <span className="text-[10px] font-mono text-gray-400 font-bold">0{idx + 1}</span>
                    <h5 className="font-extrabold text-gray-900 text-sm mt-1">{item.name}</h5>
                    <p className="text-[11px] text-gray-500 mt-1 leading-tight font-semibold">{item.desc}</p>
                  </div>
                  <span className="text-[9px] font-mono uppercase tracking-wider text-gray-500 mt-2 block bg-gray-50 px-1 py-0.5 rounded border border-gray-200 font-bold">
                    {item.level}
                  </span>
                </div>
              ))}
            </div>

            {/* Structured Explanation Block */}
            <div className="p-4 rounded-xl bg-blue-50 border border-blue-100/60 space-y-2">
              <p className="text-xs font-mono text-blue-700 flex items-center gap-1.5 font-bold">
                <Info className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                <span>Nesting Relation: LLMs represent the subset of Generative AI optimized for human text language processing.</span>
              </p>
            </div>
          </div>
        )}

        {slide.type === 'grid' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 py-2">
            {slide.gridItems?.map((item, idx) => (
              <div 
                key={idx} 
                className="p-4 rounded-xl bg-white border border-gray-200 hover:border-gray-300 hover:shadow-md transition-all duration-200 flex flex-col justify-between shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono text-gray-400 font-bold">0{idx + 1}</span>
                    {item.tags?.map((tag, tIdx) => (
                      <span key={tIdx} className="px-2 py-0.5 bg-gray-50 rounded text-[9px] font-mono text-gray-500 border border-gray-150 font-bold">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h4 className="font-extrabold text-gray-900 text-sm mb-1">{item.title}</h4>
                  <p className="text-xs text-gray-500 leading-relaxed font-semibold">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {slide.type === 'concept' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center py-2 select-text">
            <div className="space-y-4">
              <div className="p-5 rounded-2xl bg-gray-50 border border-gray-200 shadow-inner">
                <h4 className="text-[10px] font-mono uppercase text-gray-400 tracking-wider mb-2 font-black">Underlying Principle</h4>
                <p className="text-sm text-gray-600 leading-relaxed font-semibold">
                  Machines don't actually read letters. Standard databases map strings, but LLMs map "meanings" by training on how words appear relative to other words. 
                </p>
              </div>
              <div className="space-y-2 text-xs">
                <div className="flex items-center gap-2 p-3 rounded-xl bg-white border border-gray-200 shadow-sm">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-500 shrink-0"></span>
                  <p className="text-gray-600 font-semibold"><strong className="text-gray-900 font-extrabold">Deterministic Math:</strong> Computes raw static math (e.g. 1 + 1 = 2).</p>
                </div>
                <div className="flex items-center gap-2 p-3 rounded-xl bg-white border border-gray-200 shadow-sm">
                  <span className="w-2.5 h-2.5 rounded-full bg-purple-500 shrink-0"></span>
                  <p className="text-gray-600 font-semibold"><strong className="text-gray-900 font-extrabold">Probabilistic Language:</strong> Computes the most likely response coordinates.</p>
                </div>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-gray-900 border border-gray-950 font-mono text-xs text-gray-300 shadow-lg">
              <div className="flex items-center justify-between border-b border-gray-800 pb-2 mb-3">
                <span className="text-gray-500 uppercase font-bold text-[10px]">Linguistic Vector Coordinates</span>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
              </div>
              <p className="text-gray-500">// Example concept mapping:</p>
              <p className="mt-1.5 text-sm font-extrabold"><span className="text-cyan-400">"King"</span> - <span className="text-purple-400">"Man"</span> + <span className="text-emerald-400">"Woman"</span> = <span className="text-yellow-400 animate-pulse">"Queen"</span></p>
              <div className="mt-4 p-3 bg-gray-950/60 rounded border border-gray-800 text-gray-400">
                <p className="text-[11px] leading-relaxed">
                  "By mapping human vocabulary as coordinates, we can add and subtract semantic concepts mathematically."
                </p>
              </div>
            </div>
          </div>
        )}

        {/* INTERACTIVE COMPONENT 1: Next Word Prediction Game (Slide 10) */}
        {slide.type === 'interactive-predict' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch py-2 select-text">
            <div className="p-6 rounded-2xl bg-white border border-gray-200 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-[10px] font-mono uppercase text-gray-400 tracking-wider font-black">Predictive Pattern Sandbox</h4>
                  <button 
                    onClick={resetPredictGame}
                    className="p-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-500 hover:text-gray-800 transition-colors border border-gray-200"
                    title="Reset Sandbox"
                  >
                    <RotateCcw className="w-3.5 h-3.5 text-blue-600" />
                  </button>
                </div>
                
                <p className="text-xs text-gray-400 mb-3 font-semibold">
                  Click the predicted tokens below to build the text and see the model's math shift in real-time.
                </p>

                <div className="p-5 rounded-2xl bg-gray-50 border border-gray-150 min-h-[90px] flex items-center justify-center text-center shadow-inner">
                  <p className="text-lg font-black text-gray-900 tracking-wide">
                    {predictText} 
                    <span className="animate-pulse inline-block ml-2 px-2 py-0.5 bg-blue-100 text-blue-700 text-xs font-mono font-black rounded">______</span>
                  </p>
                </div>

                {lastSelected && (
                  <p className="text-[11px] text-gray-400 mt-2 text-right font-mono font-bold">
                    Last token: <span className="text-emerald-600 font-black">"{lastSelected}"</span>
                  </p>
                )}
              </div>

              <div className="mt-6">
                <h5 className="text-[10px] font-mono uppercase text-gray-400 mb-2 font-black">Mathematical Token Probability:</h5>
                <div className="space-y-2">
                  {getNextPredictions(predictText).map((p, idx) => (
                    <button 
                      key={idx}
                      onClick={() => handlePredictWordClick(p.word)}
                      className="w-full flex items-center justify-between p-2.5 rounded-xl bg-white border border-gray-200 hover:border-blue-500 hover:bg-blue-50/10 transition-all group text-left shadow-sm"
                    >
                      <span className="text-sm text-gray-700 font-extrabold group-hover:text-blue-600 font-mono">
                        "{p.word}"
                      </span>
                      <div className="flex items-center gap-2">
                        <div className="w-20 bg-gray-100 h-1.5 rounded-full overflow-hidden border border-gray-200/50">
                          <div className="h-full bg-blue-600" style={{ width: p.prob }}></div>
                        </div>
                        <span className="text-xs font-mono font-black text-emerald-600">{p.prob}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-gray-200 flex flex-col justify-between shadow-sm">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-blue-600">
                  <BrainCircuit className="w-5 h-5" />
                  <h4 className="font-extrabold text-gray-900 text-sm">How is this like the Human Brain?</h4>
                </div>
                <p className="text-xs text-gray-500 leading-relaxed font-semibold">
                  Your brain did not construct 'Once upon a time' by thinking about grammar rules. You completed it because your synapses fired along pre-established statistical paths learned from childhood.
                </p>
                <div className="p-4 rounded-xl bg-gray-50 border border-gray-150 text-xs space-y-1.5 text-gray-500 font-medium">
                  <p className="font-extrabold text-gray-900">How LLMs do this:</p>
                  <p>1. Prompt acts as coordinate guide.</p>
                  <p>2. Transformer searches vector patterns.</p>
                  <p>3. Selects highest probability word (or uses temperature randomness).</p>
                  <p>4. Feeds text back into loop to predict the next word.</p>
                </div>
              </div>
              <div className="p-3 rounded-xl bg-blue-50 border border-blue-100/60 flex items-center gap-2.5 text-[11px] text-blue-800 mt-4 select-none font-bold">
                <Sparkles className="w-4 h-4 text-blue-600" />
                <span>Live simulator proves prompt completions are mathematical word-by-word equations!</span>
              </div>
            </div>
          </div>
        )}

        {/* INTERACTIVE COMPONENT 2: CRTF Prompt Builder Sandbox (Slide 14 & 15) */}
        {slide.type === 'interactive-crtf' && (
          <div className="flex flex-col gap-6 py-2 select-text">
            {/* Presets Row */}
            <div className="flex gap-2 flex-wrap select-none">
              <button 
                onClick={() => { setCrtfPreset('lawyer'); setCustomContext(''); setCustomRole(''); setCustomTask(''); setCustomFormat(''); }}
                className={`px-3 py-1.5 rounded-lg text-xs font-black transition-all border ${
                  crtfPreset === 'lawyer' 
                    ? getAccentBgClass()
                    : 'bg-white hover:bg-gray-50 text-gray-500 border-gray-200'
                }`}
              >
                💼 Q&A Case (Cyber Crime)
              </button>
              <button 
                onClick={() => { setCrtfPreset('hr'); setCustomContext(''); setCustomRole(''); setCustomTask(''); setCustomFormat(''); }}
                className={`px-3 py-1.5 rounded-lg text-xs font-black transition-all border ${
                  crtfPreset === 'hr' 
                    ? getAccentBgClass()
                    : 'bg-white hover:bg-gray-50 text-gray-500 border-gray-200'
                }`}
              >
                👥 Resume Filtering (HR)
              </button>
              <button 
                onClick={() => { setCrtfPreset('code'); setCustomContext(''); setCustomRole(''); setCustomTask(''); setCustomFormat(''); }}
                className={`px-3 py-1.5 rounded-lg text-xs font-black transition-all border ${
                  crtfPreset === 'code' 
                    ? getAccentBgClass()
                    : 'bg-white hover:bg-gray-50 text-gray-500 border-gray-200'
                }`}
              >
                💻 Perf Diagnostic (Coding)
              </button>
            </div>

            {/* Split Form / Result Sandbox */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">
              {/* Prompt inputs */}
              <div className="p-4 rounded-xl bg-white border border-gray-200 flex flex-col gap-3 justify-between shadow-sm">
                <div>
                  <h4 className="text-[10px] font-mono uppercase text-gray-400 tracking-wider mb-2 font-black">CRTF Parameters Configuration:</h4>
                  <div className="space-y-3 text-xs font-bold">
                    <div>
                      <label className="block text-[10px] font-mono uppercase text-purple-600 mb-1">C - Context (Background constraints)</label>
                      <textarea 
                        value={customContext !== '' ? customContext : activeCrtf.c}
                        onChange={(e) => setCustomContext(e.target.value)}
                        className="w-full bg-white border border-gray-200 rounded-lg p-2.5 text-gray-800 focus:outline-none focus:border-purple-500 resize-none h-14 shadow-inner"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono uppercase text-blue-600 mb-1">R - Role (Expert Persona)</label>
                      <input 
                        type="text"
                        value={customRole !== '' ? customRole : activeCrtf.r}
                        onChange={(e) => setCustomRole(e.target.value)}
                        className="w-full bg-white border border-gray-200 rounded-lg p-2.5 text-gray-800 focus:outline-none focus:border-blue-500 shadow-inner"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono uppercase text-emerald-600 mb-1">T - Task (Objective)</label>
                      <input 
                        type="text"
                        value={customTask !== '' ? customTask : activeCrtf.t}
                        onChange={(e) => setCustomTask(e.target.value)}
                        className="w-full bg-white border border-gray-200 rounded-lg p-2.5 text-gray-800 focus:outline-none focus:border-emerald-500 shadow-inner"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono uppercase text-amber-500 mb-1">F - Format (Layout structure)</label>
                      <input 
                        type="text"
                        value={customFormat !== '' ? customFormat : activeCrtf.f}
                        onChange={(e) => setCustomFormat(e.target.value)}
                        className="w-full bg-white border border-gray-200 rounded-lg p-2.5 text-gray-800 focus:outline-none focus:border-amber-500 shadow-inner"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex gap-2 select-none mt-2">
                  <button 
                    onClick={copyToClipboard}
                    className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-black flex items-center justify-center gap-2 transition-all ${getAccentButtonClass()}`}
                  >
                    {copiedPrompt ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedPrompt ? 'Copied Prompt!' : 'Copy Full CRTF Prompt'}</span>
                  </button>
                </div>
              </div>

              {/* Outputs Sandbox Comparison */}
              <div className="flex flex-col gap-3">
                <div className="flex-1 p-4 rounded-xl bg-white border border-gray-200 flex flex-col justify-between shadow-sm">
                  <div>
                    <div className="flex items-center gap-2 text-gray-400 border-b border-gray-150 pb-2 mb-2 select-none">
                      <span className="w-2 h-2 rounded-full bg-red-500"></span>
                      <h5 className="text-[10px] font-mono uppercase text-gray-400 font-bold">Vague Query Response (No CRTF)</h5>
                    </div>
                    <p className="text-xs text-gray-400 italic mb-2 font-semibold">Prompt: "{activeCrtf.vague}"</p>
                    <p className="text-xs text-gray-500 bg-gray-50 p-2.5 rounded-lg border border-gray-150 leading-relaxed font-mono whitespace-pre-wrap">
                      {activeCrtf.vagueResult}
                    </p>
                  </div>
                  <span className="text-[10px] text-gray-400 mt-2 block font-semibold">Value index: Low (Requires manual structuring by user)</span>
                </div>

                <div className="flex-1 p-4 rounded-xl bg-white border border-gray-200 flex flex-col justify-between relative overflow-hidden shadow-sm">
                  <div className="absolute top-0 right-0 px-2 py-0.5 bg-emerald-50 text-emerald-600 border-l border-b border-emerald-100 text-[9px] font-mono rounded-bl font-black">
                    CRTF OPTIMIZED
                  </div>
                  <div>
                    <div className="flex items-center gap-2 text-gray-400 border-b border-gray-150 pb-2 mb-2 select-none">
                      <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                      <h5 className="text-[10px] font-mono uppercase text-gray-800 font-bold">High-Fidelity Context Response</h5>
                    </div>
                    <p className="text-[11px] text-gray-700 bg-gray-50 p-2.5 rounded-lg border border-gray-150 leading-relaxed font-mono whitespace-pre-wrap max-h-[140px] overflow-y-auto">
                      {activeCrtf.crtfResult}
                    </p>
                  </div>
                  <span className="text-[10px] text-emerald-600 mt-2 block font-bold">Value index: High (Ready to use in enterprise reports!)</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {slide.type === 'flowchart' && (
          <div className="flex flex-col md:flex-row justify-between items-stretch gap-2.5 py-2">
            {slide.flowSteps?.map((item, idx) => (
              <div 
                key={idx} 
                className="flex-1 p-3.5 rounded-xl bg-white border border-gray-200 flex flex-col justify-between hover:border-gray-300 hover:shadow-md transition-all duration-200 shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between mb-2 select-none">
                    <span className="text-[10px] font-mono text-gray-400 font-bold">Step 0{idx + 1}</span>
                    <span className="p-1.5 rounded-md bg-gray-50 text-gray-500 border border-gray-150" style={{ color: idx === 3 ? accentColor : undefined }}>
                      {renderIcon(item.icon || "Sparkles", "w-4 h-4")}
                    </span>
                  </div>
                  <h4 className="font-extrabold text-gray-900 text-xs mb-1">{item.step}</h4>
                  <p className="text-[11px] text-gray-500 leading-normal font-medium">{item.desc}</p>
                </div>
                {idx < (slide.flowSteps?.length || 0) - 1 && (
                  <div className="hidden md:flex justify-end mt-2 text-gray-300">
                    <span className="text-xs font-mono font-bold">→</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {slide.type === 'hub-spoke' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center py-2 select-text">
            {/* Visual Diagram */}
            <div className="relative p-6 bg-gray-50 rounded-2xl border border-gray-200 h-[220px] flex items-center justify-center overflow-hidden select-none shadow-inner">
              {/* Outer spoke nodes */}
              <div className="absolute top-4 left-4 bg-white border border-gray-200 p-2 rounded-lg text-[10px] font-mono text-gray-500 font-bold shadow-sm">
                📁 Sales Department
              </div>
              <div className="absolute top-4 right-4 bg-white border border-gray-200 p-2 rounded-lg text-[10px] font-mono text-gray-500 font-bold shadow-sm">
                📁 HR Department
              </div>
              <div className="absolute bottom-4 left-4 bg-white border border-gray-200 p-2 rounded-lg text-[10px] font-mono text-gray-500 font-bold shadow-sm">
                📁 Finance/Accounts
              </div>
              <div className="absolute bottom-4 right-4 bg-white border border-gray-200 p-2 rounded-lg text-[10px] font-mono text-gray-500 font-bold shadow-sm">
                📁 Engineering Wiki
              </div>

              {/* Connecting laser lines (represented via CSS pulses) */}
              <div className="absolute inset-0 flex items-center justify-center opacity-30 pointer-events-none">
                <div className="w-40 h-40 rounded-full border border-dashed border-blue-500 animate-spin" style={{ animationDuration: '40s' }}></div>
              </div>

              {/* Central Knowledge Hub Node */}
              <div className="z-10 p-4 rounded-full bg-white border-2 flex flex-col items-center justify-center text-center shadow-md animate-pulse" style={{ borderColor: accentColor }}>
                <BrainCircuit className="w-8 h-8 text-blue-600" style={{ color: accentColor }} />
                <span className="text-[10px] font-mono uppercase text-gray-900 font-black tracking-wider mt-1">Context Hub</span>
                <span className="text-[8px] font-mono text-emerald-600 uppercase font-bold">Memory Sync</span>
              </div>
            </div>

            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-white border border-gray-200 space-y-2 shadow-sm">
                <h5 className="font-extrabold text-gray-900 text-sm">Centralized Corporate Memory</h5>
                <p className="text-xs text-gray-500 leading-relaxed font-semibold">
                  Instead of employees spending hours logging into 5 different storage accounts to gather brief details for a client presentation, Context Engineering serves those files directly to the model's active window.
                </p>
              </div>
            </div>
          </div>
        )}

        {slide.type === 'text-highlight' && (
          <div className="py-4 select-text max-w-4xl mx-auto text-center space-y-6">
            <p className="text-2xl md:text-3xl font-extrabold font-display leading-snug text-gray-900 tracking-tight">
              "{slide.bullets?.[0]}"
            </p>
            <div className="h-[1px] w-24 bg-gray-200 mx-auto"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
              <div className="p-4 rounded-xl bg-white border border-gray-200 shadow-sm">
                <h5 className="font-extrabold text-gray-900 text-sm mb-1">Previous Revolutions</h5>
                <p className="text-xs text-gray-500 leading-relaxed font-semibold">{slide.bullets?.[1]}</p>
              </div>
              <div className="p-4 rounded-xl bg-white border border-gray-200 shadow-sm" style={{ borderLeft: `3.5px solid ${accentColor}` }}>
                <h5 className="font-extrabold text-gray-900 text-sm mb-1" style={{ color: accentColor }}>The Core Difference</h5>
                <p className="text-xs text-gray-700 leading-relaxed font-semibold">{slide.bullets?.[2]}</p>
              </div>
            </div>
          </div>
        )}

        {slide.type === 'thank-you' && (
          <div className="text-center py-6 select-text max-w-4xl mx-auto">
            <div className="inline-flex items-center justify-center p-3.5 rounded-full bg-blue-50 border border-blue-100 mb-6 shadow-sm">
              <Sparkles className="w-8 h-8 text-blue-600 animate-spin" style={{ color: accentColor }} />
            </div>
            
            <h2 className="text-4xl md:text-5xl font-black font-display text-gray-900 tracking-tight">
              {slide.title}
            </h2>
            <p className="text-sm text-gray-400 mt-2 font-mono font-bold">
              Are there any questions? Let's discuss AI.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-left max-w-3xl mx-auto">
              <a href="mailto:work.krunalrana@gmail.com" className="p-3.5 rounded-2xl bg-white border border-gray-200 hover:border-blue-500 hover:shadow-md transition-all flex items-center gap-3 group shadow-sm">
                <div className="p-2 rounded bg-gray-50 border border-gray-150 text-gray-400 group-hover:text-blue-600 group-hover:bg-blue-50 transition-colors">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[9px] font-mono text-gray-400 uppercase tracking-wider font-bold">Direct Mail</p>
                  <p className="text-xs text-gray-700 group-hover:text-gray-900 font-extrabold truncate">work.krunalrana@gmail.com</p>
                </div>
              </a>

              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="p-3.5 rounded-2xl bg-white border border-gray-200 hover:border-blue-500 hover:shadow-md transition-all flex items-center gap-3 group shadow-sm">
                <div className="p-2 rounded bg-gray-50 border border-gray-150 text-gray-400 group-hover:text-blue-600 group-hover:bg-blue-50 transition-colors">
                  <Linkedin className="w-4 h-4 text-blue-600" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[9px] font-mono text-gray-400 uppercase tracking-wider font-bold">LinkedIn</p>
                  <p className="text-xs text-gray-700 group-hover:text-gray-900 font-extrabold truncate">Krunal Rana</p>
                </div>
              </a>

              <a href="https://github.com" target="_blank" rel="noreferrer" className="p-3.5 rounded-2xl bg-white border border-gray-200 hover:border-blue-500 hover:shadow-md transition-all flex items-center gap-3 group shadow-sm">
                <div className="p-2 rounded bg-gray-50 border border-gray-150 text-gray-400 group-hover:text-blue-600 group-hover:bg-blue-50 transition-colors">
                  <Github className="w-4 h-4 text-gray-800" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[9px] font-mono text-gray-400 uppercase tracking-wider font-bold">GitHub Portfolio</p>
                  <p className="text-xs text-gray-700 group-hover:text-gray-900 font-extrabold truncate">github/krunalrana</p>
                </div>
              </a>

              <div className="p-3.5 rounded-2xl bg-white border border-gray-200 flex items-center gap-3 shadow-sm">
                <div className="p-2 rounded bg-gray-50 border border-gray-150 text-gray-400" style={{ color: accentColor }}>
                  <Globe className="w-4 h-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[9px] font-mono text-gray-400 uppercase tracking-wider font-bold">Presenter Role</p>
                  <p className="text-xs text-gray-700 font-extrabold truncate">AI Architect</p>
                </div>
              </div>
            </div>

            <div className="mt-8 p-4 rounded-xl bg-blue-50 border border-blue-100 text-xs text-blue-800 flex items-center gap-2 max-w-lg mx-auto font-semibold shadow-sm animate-pulse">
              <Info className="w-4 h-4 text-blue-600 shrink-0" />
              <span>Feel free to click any of Krunal's professional buttons above to get in touch or open his profile directly!</span>
            </div>
          </div>
        )}
      </div>

      {/* Slide Footer */}
      <div className="z-10 flex items-center justify-between border-t border-gray-150 pt-4 mt-4 text-[10px] font-mono text-gray-400 select-none font-bold">
        <span>© 2026 Krunal Rana</span>
        <div className="flex items-center gap-4">
          <span>AI Fundamentals Masterclass</span>
          <span>•</span>
          <span>Google AI Studio Build</span>
        </div>
      </div>
    </div>
  );
}
