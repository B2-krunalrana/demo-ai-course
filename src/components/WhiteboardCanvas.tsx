import React, { useRef, useEffect, useState, MouseEvent, TouchEvent } from 'react';
import { SlideAnnotation } from '../types';

interface WhiteboardCanvasProps {
  slideId: number;
  isDrawingMode: boolean;
  brushColor: string;
  brushWidth: number;
  annotations: SlideAnnotation[];
  setAnnotations: React.Dispatch<React.SetStateAction<SlideAnnotation[]>>;
}

export default function WhiteboardCanvas({
  slideId,
  isDrawingMode,
  brushColor,
  brushWidth,
  annotations,
  setAnnotations,
}: WhiteboardCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [currentLine, setCurrentLine] = useState<{ x: number; y: number }[]>([]);

  // Redraw whenever canvas size or annotations change
  const redraw = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.offsetWidth;
    const height = canvas.offsetHeight;
    
    // Set internal size to match physical size
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }

    ctx.clearRect(0, 0, width, height);

    // Draw saved annotations for this slide
    const slideLines = annotations.filter((ann) => ann.slideId === slideId);
    
    const drawLine = (pts: { x: number; y: number }[], color: string, thickness: number) => {
      if (pts.length < 2) return;
      ctx.beginPath();
      ctx.strokeStyle = color;
      ctx.lineWidth = thickness;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      
      ctx.moveTo(pts[0].x * width, pts[0].y * height);
      for (let i = 1; i < pts.length; i++) {
        ctx.lineTo(pts[i].x * width, pts[i].y * height);
      }
      ctx.stroke();
    };

    slideLines.forEach((ann) => {
      // Points inside SlideAnnotation are stored normalized (0 to 1)
      drawLine(ann.points, ann.color, ann.width);
    });

    // Draw active drawing line
    if (currentLine.length > 1) {
      drawLine(currentLine, brushColor, brushWidth);
    }
  };

  useEffect(() => {
    redraw();
  }, [annotations, slideId, currentLine]);

  // Handle ResizeObserver to update canvas drawing on wrapper resize
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new ResizeObserver(() => {
      redraw();
    });

    observer.observe(container);
    return () => {
      observer.disconnect();
    };
  }, [annotations, slideId, currentLine]);

  const getCoordinates = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    
    // Normalized coordinates (0 to 1)
    const x = (clientX - rect.left) / rect.width;
    const y = (clientY - rect.top) / rect.height;
    return { x, y };
  };

  const handleStart = (clientX: number, clientY: number) => {
    if (!isDrawingMode) return;
    const coords = getCoordinates(clientX, clientY);
    if (!coords) return;

    setIsDrawing(true);
    setCurrentLine([coords]);
  };

  const handleMove = (clientX: number, clientY: number) => {
    if (!isDrawingMode || !isDrawing) return;
    const coords = getCoordinates(clientX, clientY);
    if (!coords) return;

    setCurrentLine((prev) => [...prev, coords]);
  };

  const handleEnd = () => {
    if (!isDrawingMode || !isDrawing) return;
    setIsDrawing(false);

    if (currentLine.length > 1) {
      const newAnnotation: SlideAnnotation = {
        slideId,
        points: currentLine.map((pt, i) => ({
          x: pt.x,
          y: pt.y,
          type: i === 0 ? 'start' : 'draw',
        })),
        color: brushColor,
        width: brushWidth,
      };

      setAnnotations((prev) => [...prev, newAnnotation]);
    }
    setCurrentLine([]);
  };

  // Mouse handlers
  const onMouseDown = (e: MouseEvent<HTMLCanvasElement>) => {
    handleStart(e.clientX, e.clientY);
  };

  const onMouseMove = (e: MouseEvent<HTMLCanvasElement>) => {
    handleMove(e.clientX, e.clientY);
  };

  const onMouseUp = () => {
    handleEnd();
  };

  // Touch handlers
  const onTouchStart = (e: TouchEvent<HTMLCanvasElement>) => {
    if (e.touches.length > 0) {
      handleStart(e.touches[0].clientX, e.touches[0].clientY);
    }
  };

  const onTouchMove = (e: TouchEvent<HTMLCanvasElement>) => {
    if (e.touches.length > 0) {
      handleMove(e.touches[0].clientX, e.touches[0].clientY);
    }
  };

  const onTouchEnd = () => {
    handleEnd();
  };

  return (
    <div
      ref={containerRef}
      className={`absolute inset-0 z-40 transition-colors duration-150 ${
        isDrawingMode ? 'bg-black/5 pointer-events-auto' : 'pointer-events-none'
      }`}
    >
      <canvas
        id={`slide-canvas-${slideId}`}
        ref={canvasRef}
        className="w-full h-full block"
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={onMouseUp}
        onMouseLeave={onMouseUp}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      />
    </div>
  );
}
