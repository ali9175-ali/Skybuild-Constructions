import React, { useState, useRef } from 'react';
import { DrawingItem } from '../types';
import { COMPANY_INFO } from '../data/companyData';
import { 
  ZoomIn, 
  ZoomOut, 
  RotateCcw, 
  Layers, 
  Maximize2, 
  Minimize2, 
  Eye, 
  Grid, 
  Ruler, 
  FileCheck, 
  Printer,
  Sparkles,
  Compass
} from 'lucide-react';

interface Props {
  drawing: DrawingItem;
  projectName?: string;
  clientName?: string;
}

export const InteractiveBlueprintViewer: React.FC<Props> = ({ 
  drawing,
  projectName = "Proposed G+1 Luxury Residential Villa",
  clientName = "Valued Client (Solapur)"
}) => {
  const [zoom, setZoom] = useState<number>(1);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [showGrid, setShowGrid] = useState<boolean>(true);
  const [showDimensions, setShowDimensions] = useState<boolean>(true);
  const [showLabels, setShowLabels] = useState<boolean>(true);
  const [showLayers, setShowLayers] = useState<boolean>(true);
  const [cursorPos, setCursorPos] = useState<{ x: number; y: number }>({ x: 450, y: 320 });
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.round((e.clientX - rect.left) * (1000 / rect.width));
    const y = Math.round((e.clientY - rect.top) * (680 / rect.height));
    setCursorPos({ x: Math.max(0, Math.min(1000, x)), y: Math.max(0, Math.min(680, y)) });
  };

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className={`relative flex flex-col bg-[#1A1A1A] border border-[#D1CEC8] rounded-sm overflow-hidden shadow-xl transition-all duration-300 ${
        isFullscreen ? 'fixed inset-0 z-50 rounded-none h-screen w-screen' : 'w-full min-h-[640px]'
      }`}
    >
      {/* Top Toolbar (Editorial Dark Viewport Bar) */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-[#111111] border-b border-[#2A2A2A] text-xs">
        <div className="flex items-center gap-3">
          <span className="px-2 py-0.5 rounded-xs bg-white text-[#1A1A1A] font-mono-cad font-bold tracking-wider">
            {drawing.sheetNo}
          </span>
          <div className="flex items-center gap-2 text-slate-200 font-medium">
            <span className="text-white font-serif font-bold">{drawing.title}</span>
            <span className="text-[#555] hidden sm:inline">|</span>
            <span className="text-[#A6A29A] font-mono-cad text-[11px] hidden sm:inline">SCALE {drawing.scale}</span>
          </div>
        </div>

        {/* CAD Controls & Layer Toggles */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Layer toggles */}
          <div className="flex items-center bg-[#1E1E1E] rounded-sm p-0.5 border border-[#333]">
            <button
              onClick={() => setShowGrid(!showGrid)}
              title="Toggle Grid (G)"
              className={`p-1.5 rounded-xs transition-all ${
                showGrid ? 'bg-white text-[#1A1A1A] font-bold' : 'text-neutral-400 hover:text-white'
              }`}
            >
              <Grid className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setShowDimensions(!showDimensions)}
              title="Toggle Dimensions (D)"
              className={`p-1.5 rounded-xs transition-all ${
                showDimensions ? 'bg-white text-[#1A1A1A] font-bold' : 'text-neutral-400 hover:text-white'
              }`}
            >
              <Ruler className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setShowLabels(!showLabels)}
              title="Toggle Text Labels (L)"
              className={`p-1.5 rounded-xs transition-all ${
                showLabels ? 'bg-white text-[#1A1A1A] font-bold' : 'text-neutral-400 hover:text-white'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setShowLayers(!showLayers)}
              title="Toggle MEP/Detail Layer"
              className={`p-1.5 rounded-xs transition-all ${
                showLayers ? 'bg-white text-[#1A1A1A] font-bold' : 'text-neutral-400 hover:text-white'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Zoom controls */}
          <div className="flex items-center bg-[#1E1E1E] rounded-sm p-0.5 border border-[#333]">
            <button
              onClick={() => setZoom(prev => Math.max(0.7, prev - 0.15))}
              title="Zoom Out"
              className="p-1.5 text-neutral-400 hover:text-white rounded-xs"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="px-1.5 font-mono-cad text-neutral-200 text-[11px] min-w-[42px] text-center">
              {Math.round(zoom * 100)}%
            </span>
            <button
              onClick={() => setZoom(prev => Math.min(2.2, prev + 0.15))}
              title="Zoom In"
              className="p-1.5 text-neutral-400 hover:text-white rounded-xs"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setZoom(1)}
              title="Reset Zoom"
              className="p-1.5 text-neutral-400 hover:text-white rounded-xs"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Action buttons */}
          <button
            onClick={handlePrint}
            title="Print / Save Drawing PDF"
            className="p-1.5 bg-[#1E1E1E] hover:bg-[#2E2E2E] text-neutral-200 hover:text-white rounded-sm border border-[#333]"
          >
            <Printer className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={toggleFullscreen}
            title={isFullscreen ? "Exit Fullscreen" : "Fullscreen CAD Canvas"}
            className="p-1.5 bg-[#1E1E1E] hover:bg-white hover:text-[#1A1A1A] text-neutral-200 rounded-sm border border-[#333] transition-colors"
          >
            {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Main Canvas Stage */}
      <div className="relative flex-1 flex items-center justify-center p-2 sm:p-6 overflow-auto bg-[#0F1012] select-none">
        {/* CAD Grid Background */}
        {showGrid && (
          <div className="absolute inset-0 bg-cad-dark-grid opacity-60 pointer-events-none" />
        )}

        {/* Blueprint Sheet Wrapper with architectural margins & title block */}
        <div 
          style={{ transform: `scale(${zoom})`, transformOrigin: 'center center' }}
          className="relative transition-transform duration-150 ease-out bg-[#0E121B] border-2 border-[#242C3D] rounded-sm shadow-2xl p-4 sm:p-6 w-[960px] h-[640px] flex flex-col justify-between shrink-0"
        >
          {/* Outer Sheet Border Line (per IS 962) */}
          <div className="absolute inset-2 border border-slate-700/60 pointer-events-none" />
          <div className="absolute inset-3 border border-sky-400/20 pointer-events-none" />

          {/* Top Sheet Header Banner */}
          <div className="flex items-center justify-between pb-2 border-b border-slate-800 text-[10px] text-slate-400 font-mono-cad">
            <div className="flex items-center gap-2">
              <span className="text-white font-bold tracking-wider">SKYBUILD CONSTRUCTIONS</span>
              <span>•</span>
              <span className="text-slate-300">{drawing.title.toUpperCase()}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-emerald-400 flex items-center gap-1">
                <FileCheck className="w-3 h-3" /> VERIFIED STRUCTURAL SHEET
              </span>
              <span>IS: 962 / NBC 2016</span>
            </div>
          </div>

          {/* Render Vector Blueprint based on drawing.svgType */}
          <div className="relative flex-1 my-2 flex items-center justify-center overflow-hidden">
            <svg 
              viewBox="0 0 900 500" 
              className="w-full h-full"
              style={{ filter: 'drop-shadow(0 0 1px rgba(56, 189, 248, 0.4))' }}
            >
              <defs>
                <pattern id="hatch-brick" width="12" height="12" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
                  <line x1="0" y1="0" x2="0" y2="12" stroke="#475569" strokeWidth="1" />
                </pattern>
                <pattern id="hatch-concrete" width="16" height="16" patternUnits="userSpaceOnUse">
                  <circle cx="4" cy="4" r="1" fill="#38bdf8" opacity="0.6" />
                  <circle cx="12" cy="12" r="1.5" fill="#38bdf8" opacity="0.6" />
                  <circle cx="12" cy="4" r="1" fill="#d4af37" opacity="0.6" />
                </pattern>
                <pattern id="hatch-tile" width="24" height="24" patternUnits="userSpaceOnUse">
                  <rect x="0" y="0" width="24" height="24" fill="none" stroke="#334155" strokeWidth="0.8" />
                </pattern>
                <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#38bdf8" />
                </marker>
                <marker id="arrow-gold" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#d4af37" />
                </marker>
              </defs>

              {/* Dynamic SVG Drawing Content according to drawing.svgType */}
              {renderSvgContent(drawing.svgType, showDimensions, showLabels, showLayers)}
            </svg>
          </div>

          {/* Professional Architectural Title Block (AutoCAD / IS 962 Standard) */}
          <div className="mt-2 border border-slate-700 bg-[#070A10] rounded-xs p-2 text-[10px] font-mono-cad text-slate-300">
            <div className="grid grid-cols-12 gap-2 items-center">
              {/* Logo & Firm */}
              <div className="col-span-4 border-r border-slate-700/80 pr-2">
                <div className="text-[12px] font-serif font-bold text-white leading-tight">
                  SKYBUILD CONSTRUCTIONS
                </div>
                <div className="text-[9px] text-[#A6A29A] font-script italic">
                  The signature of Excellence
                </div>
                <div className="text-[9px] text-slate-400 mt-0.5 truncate">
                  Shobha Devi nagar, Plot 67/A, Nai Zindagi, Solapur
                </div>
              </div>

              {/* Project & Client */}
              <div className="col-span-4 border-r border-slate-700/80 px-2">
                <div className="text-[#A6A29A] text-[8px] uppercase">PROJECT / CLIENT:</div>
                <div className="text-white font-semibold truncate text-[11px]">{projectName}</div>
                <div className="text-[#38bdf8] text-[9px] truncate">Client: {clientName}</div>
              </div>

              {/* Engineering Team & Metadata */}
              <div className="col-span-4 pl-2 grid grid-cols-2 gap-1 text-[9px]">
                <div>
                  <span className="text-[#A6A29A] block text-[8px]">ENGINEERS:</span>
                  <span className="text-white font-medium block">Er. Umarfarukh V.</span>
                  <span className="text-white font-medium block">Er. Sohel Shaikh</span>
                </div>
                <div className="text-right">
                  <span className="text-[#A6A29A] block text-[8px]">DWG NO / SCALE:</span>
                  <span className="text-emerald-400 font-bold block">{drawing.sheetNo}</span>
                  <span className="text-slate-300 block">{drawing.scale}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Status Bar with live coordinate tracking */}
      <div className="flex items-center justify-between px-4 py-1.5 bg-[#111111] border-t border-[#2A2A2A] text-[11px] font-mono-cad text-[#A6A29A]">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5 text-neutral-300">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>CAD ENGINE ACTIVE</span>
          </span>
          <span className="text-[#444] hidden sm:inline">|</span>
          <span className="hidden sm:inline">
            COORDINATES: X: <strong className="text-white">{cursorPos.x} mm</strong>, Y: <strong className="text-white">{cursorPos.y} mm</strong>
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-white font-medium">{drawing.category}</span>
          <span className="text-[#444]">•</span>
          <span className="text-[#A6A29A]">{drawing.isCodeRef.split('&')[0]}</span>
        </div>
      </div>
    </div>
  );
};

// Helper function rendering rich technical architectural SVG for all 15 drawing types
function renderSvgContent(
  type: DrawingItem['svgType'], 
  showDimensions: boolean, 
  showLabels: boolean, 
  showLayers: boolean
) {
  switch (type) {
    case 'setting-out':
      return (
        <g>
          {/* Centerline Grids */}
          {/* Vertical Grids 1 to 5 */}
          <line x1="150" y1="50" x2="150" y2="440" stroke="#38bdf8" strokeWidth="1" strokeDasharray="6,4" />
          <line x1="300" y1="50" x2="300" y2="440" stroke="#38bdf8" strokeWidth="1" strokeDasharray="6,4" />
          <line x1="480" y1="50" x2="480" y2="440" stroke="#38bdf8" strokeWidth="1" strokeDasharray="6,4" />
          <line x1="660" y1="50" x2="660" y2="440" stroke="#38bdf8" strokeWidth="1" strokeDasharray="6,4" />
          <line x1="780" y1="50" x2="780" y2="440" stroke="#38bdf8" strokeWidth="1" strokeDasharray="6,4" />

          {/* Horizontal Grids A to D */}
          <line x1="100" y1="100" x2="830" y2="100" stroke="#38bdf8" strokeWidth="1" strokeDasharray="6,4" />
          <line x1="100" y1="210" x2="830" y2="210" stroke="#38bdf8" strokeWidth="1" strokeDasharray="6,4" />
          <line x1="100" y1="320" x2="830" y2="320" stroke="#38bdf8" strokeWidth="1" strokeDasharray="6,4" />
          <line x1="100" y1="400" x2="830" y2="400" stroke="#38bdf8" strokeWidth="1" strokeDasharray="6,4" />

          {/* Grid Bubbles */}
          {['1', '2', '3', '4', '5'].map((num, i) => {
            const xs = [150, 300, 480, 660, 780];
            return (
              <g key={`top-${num}`}>
                <circle cx={xs[i]} cy="40" r="14" fill="#0f172a" stroke="#d4af37" strokeWidth="1.5" />
                <text x={xs[i]} y="44" textAnchor="middle" fill="#d4af37" fontSize="11" fontWeight="bold" fontFamily="JetBrains Mono">{num}</text>
              </g>
            );
          })}

          {['A', 'B', 'C', 'D'].map((ltr, i) => {
            const ys = [100, 210, 320, 400];
            return (
              <g key={`left-${ltr}`}>
                <circle cx="85" cy={ys[i]} r="14" fill="#0f172a" stroke="#d4af37" strokeWidth="1.5" />
                <text x="85" y={ys[i] + 4} textAnchor="middle" fill="#d4af37" fontSize="11" fontWeight="bold" fontFamily="JetBrains Mono">{ltr}</text>
              </g>
            );
          })}

          {/* Excavation Trenches (Dotted Hatch) */}
          <rect x="110" y="70" width="700" height="350" fill="none" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="5,3" />
          
          {/* Columns & Footings at Grid Intersections */}
          {[150, 300, 480, 660, 780].map((x) => 
            [100, 210, 320, 400].map((y) => (
              <g key={`col-${x}-${y}`}>
                {/* Footing Trapezoid Box */}
                <rect x={x - 30} y={y - 30} width="60" height="60" fill="#1e293b" stroke="#64748b" strokeWidth="1" />
                {/* Column */}
                <rect x={x - 10} y={y - 10} width="20" height="20" fill="#d4af37" stroke="#ffffff" strokeWidth="1" />
                {/* Center Mark */}
                <line x1={x - 6} y1={y} x2={x + 6} y2={y} stroke="#000" strokeWidth="1" />
                <line x1={x} y1={y - 6} x2={x} y2={y + 6} stroke="#000" strokeWidth="1" />
              </g>
            ))
          )}

          {/* Diagonal 3-4-5 Check */}
          {showDimensions && (
            <g>
              <line x1="150" y1="100" x2="300" y2="210" stroke="#ec4899" strokeWidth="1.5" strokeDasharray="3,3" />
              <text x="235" y="150" fill="#ec4899" fontSize="10" fontWeight="bold" fontFamily="JetBrains Mono">DIAGONAL 5.00m (3-4-5 RIGHT ANGLE CHECK)</text>
              
              {/* Dimension strings */}
              <line x1="150" y1="455" x2="300" y2="455" stroke="#38bdf8" strokeWidth="1" markerEnd="url(#arrow)" markerStart="url(#arrow)" />
              <text x="225" y="468" fill="#38bdf8" fontSize="10" textAnchor="middle" fontFamily="JetBrains Mono">3000 mm</text>

              <line x1="300" y1="455" x2="480" y2="455" stroke="#38bdf8" strokeWidth="1" markerEnd="url(#arrow)" markerStart="url(#arrow)" />
              <text x="390" y="468" fill="#38bdf8" fontSize="10" textAnchor="middle" fontFamily="JetBrains Mono">3600 mm</text>

              <line x1="480" y1="455" x2="660" y2="455" stroke="#38bdf8" strokeWidth="1" markerEnd="url(#arrow)" markerStart="url(#arrow)" />
              <text x="570" y="468" fill="#38bdf8" fontSize="10" textAnchor="middle" fontFamily="JetBrains Mono">3600 mm</text>

              <line x1="660" y1="455" x2="780" y2="455" stroke="#38bdf8" strokeWidth="1" markerEnd="url(#arrow)" markerStart="url(#arrow)" />
              <text x="720" y="468" fill="#38bdf8" fontSize="10" textAnchor="middle" fontFamily="JetBrains Mono">2400 mm</text>
            </g>
          )}

          {showLabels && (
            <g>
              <rect x="520" y="65" width="220" height="40" fill="#0f172a" stroke="#d4af37" strokeWidth="1" rx="4" />
              <text x="530" y="82" fill="#d4af37" fontSize="10" fontWeight="bold" fontFamily="JetBrains Mono">BENCHMARK (TBM) = +0.00 M</text>
              <text x="530" y="96" fill="#94a3b8" fontSize="9" fontFamily="JetBrains Mono">ROAD CENTER ELEVATION DATUM</text>
            </g>
          )}
        </g>
      );

    case 'floor-plans':
      return (
        <g>
          {/* External Walls */}
          <rect x="120" y="60" width="660" height="380" fill="#131d2e" stroke="#ffffff" strokeWidth="4" />
          
          {/* Internal Room Partitions */}
          {/* Living Room & Dining */}
          <line x1="450" y1="60" x2="450" y2="280" stroke="#ffffff" strokeWidth="3" />
          <line x1="120" y1="280" x2="780" y2="280" stroke="#ffffff" strokeWidth="3" />

          {/* Kitchen & Utility */}
          <line x1="600" y1="60" x2="600" y2="280" stroke="#ffffff" strokeWidth="3" />
          
          {/* Master Bedroom & Attached Toilet */}
          <line x1="450" y1="280" x2="450" y2="440" stroke="#ffffff" strokeWidth="3" />
          <line x1="630" y1="280" x2="630" y2="440" stroke="#ffffff" strokeWidth="3" />
          
          {/* Balcony / Porch Area */}
          <rect x="120" y="60" width="140" height="80" fill="#0f2638" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="4,2" />

          {/* Door Swings */}
          {/* Main Door */}
          <path d="M 260 60 A 60 60 0 0 1 320 120" fill="none" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="3,3" />
          <line x1="260" y1="60" x2="260" y2="120" stroke="#f59e0b" strokeWidth="2" />

          {/* Bed 1 Door */}
          <path d="M 450 310 A 50 50 0 0 0 400 360" fill="none" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="3,3" />
          <line x1="450" y1="310" x2="400" y2="310" stroke="#f59e0b" strokeWidth="2" />

          {/* Bed 2 Door */}
          <path d="M 450 310 A 50 50 0 0 1 500 360" fill="none" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="3,3" />
          <line x1="450" y1="310" x2="500" y2="310" stroke="#f59e0b" strokeWidth="2" />

          {/* Windows on Walls */}
          {/* Living Window */}
          <rect x="300" y="56" width="90" height="8" fill="#38bdf8" stroke="#ffffff" strokeWidth="1" />
          {/* Bed 1 Window */}
          <rect x="116" y="320" width="8" height="70" fill="#38bdf8" stroke="#ffffff" strokeWidth="1" />
          {/* Kitchen Window */}
          <rect x="650" y="56" width="80" height="8" fill="#38bdf8" stroke="#ffffff" strokeWidth="1" />
          {/* Master Bed Window */}
          <rect x="776" y="330" width="8" height="70" fill="#38bdf8" stroke="#ffffff" strokeWidth="1" />

          {/* Room Labels & Carpet Area */}
          {showLabels && (
            <g fontFamily="Plus Jakarta Sans">
              {/* Living Area */}
              <text x="280" y="170" fill="#ffffff" fontSize="13" fontWeight="bold" textAnchor="middle">LIVING & DINING</text>
              <text x="280" y="190" fill="#38bdf8" fontSize="11" textAnchor="middle" fontFamily="JetBrains Mono">16&apos; - 0&quot; × 14&apos; - 6&quot; (232 SQ.FT)</text>
              <text x="280" y="206" fill="#d4af37" fontSize="9" textAnchor="middle" fontFamily="JetBrains Mono">FFL: +600 MM</text>

              {/* Kitchen */}
              <text x="525" y="160" fill="#ffffff" fontSize="12" fontWeight="bold" textAnchor="middle">KITCHEN</text>
              <text x="525" y="178" fill="#38bdf8" fontSize="10" textAnchor="middle" fontFamily="JetBrains Mono">10&apos; - 0&quot; × 12&apos; - 0&quot;</text>
              <text x="525" y="194" fill="#a7f3d0" fontSize="8" textAnchor="middle" fontFamily="JetBrains Mono">[VASTU: AGNEYA / SE]</text>

              {/* Utility / Store */}
              <text x="690" y="160" fill="#ffffff" fontSize="11" fontWeight="bold" textAnchor="middle">UTILITY</text>
              <text x="690" y="178" fill="#94a3b8" fontSize="9" textAnchor="middle" fontFamily="JetBrains Mono">6&apos; × 10&apos;</text>

              {/* Bedroom 1 */}
              <text x="280" y="350" fill="#ffffff" fontSize="12" fontWeight="bold" textAnchor="middle">BEDROOM 01</text>
              <text x="280" y="368" fill="#38bdf8" fontSize="10" textAnchor="middle" fontFamily="JetBrains Mono">12&apos; - 0&quot; × 13&apos; - 0&quot;</text>

              {/* Master Bedroom */}
              <text x="540" y="350" fill="#ffffff" fontSize="12" fontWeight="bold" textAnchor="middle">MASTER BEDROOM</text>
              <text x="540" y="368" fill="#38bdf8" fontSize="10" textAnchor="middle" fontFamily="JetBrains Mono">14&apos; - 0&quot; × 13&apos; - 0&quot;</text>
              <text x="540" y="384" fill="#a7f3d0" fontSize="8" textAnchor="middle" fontFamily="JetBrains Mono">[VASTU: NAIRUTYA / SW]</text>

              {/* Attached Toilet */}
              <text x="705" y="350" fill="#ffffff" fontSize="10" fontWeight="bold" textAnchor="middle">ATT. TOILET</text>
              <text x="705" y="366" fill="#f43f5e" fontSize="9" textAnchor="middle" fontFamily="JetBrains Mono">5&apos; × 8&apos; (DROP 300)</text>

              {/* Entrance Foyer */}
              <text x="190" y="105" fill="#f59e0b" fontSize="10" fontWeight="bold" textAnchor="middle">ENTRANCE PORCH</text>
            </g>
          )}

          {/* Vastu Compass Icon */}
          <g transform="translate(80, 100)">
            <circle cx="0" cy="0" r="22" fill="#0f172a" stroke="#d4af37" strokeWidth="1.5" />
            <path d="M 0 -18 L 5 0 L 0 5 L -5 0 Z" fill="#ef4444" />
            <path d="M 0 18 L 5 0 L 0 -5 L -5 0 Z" fill="#94a3b8" />
            <text x="0" y="-8" fill="#ffffff" fontSize="8" fontWeight="bold" textAnchor="middle">N</text>
          </g>

          {/* Dimension Lines */}
          {showDimensions && (
            <g fontFamily="JetBrains Mono" fontSize="9" fill="#38bdf8" stroke="#38bdf8">
              {/* Outer Top Width */}
              <line x1="120" y1="40" x2="780" y2="40" strokeWidth="1" markerEnd="url(#arrow)" markerStart="url(#arrow)" />
              <text x="450" y="34" textAnchor="middle" stroke="none">TOTAL PLOT WIDTH: 40&apos; - 0&quot; (12192 MM)</text>

              {/* Outer Left Length */}
              <line x1="100" y1="60" x2="100" y2="440" strokeWidth="1" markerEnd="url(#arrow)" markerStart="url(#arrow)" />
              <text x="90" y="250" textAnchor="middle" stroke="none" transform="rotate(-90 90 250)">TOTAL DEPTH: 30&apos; - 0&quot; (9144 MM)</text>
            </g>
          )}
        </g>
      );

    case 'site-plan':
      return (
        <g>
          {/* Plot Boundary */}
          <rect x="100" y="50" width="700" height="380" fill="#0f172a" stroke="#d4af37" strokeWidth="2.5" />
          
          {/* Road in Front */}
          <rect x="60" y="440" width="780" height="50" fill="#1e293b" stroke="#64748b" strokeWidth="1" />
          <line x1="60" y1="465" x2="840" y2="465" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="8,6" />
          <text x="450" y="470" fill="#f8fafc" fontSize="12" fontWeight="bold" textAnchor="middle" fontFamily="Plus Jakarta Sans">9.00 M WIDE MUNICIPAL ROAD (RIGHT OF WAY)</text>

          {/* Building Footprint (Setback Margins) */}
          <rect x="220" y="110" width="460" height="260" fill="#1e3a8a" fillOpacity="0.4" stroke="#38bdf8" strokeWidth="3" />

          {/* Setback Annotations */}
          {showDimensions && (
            <g fontFamily="JetBrains Mono" fontSize="10" fill="#f59e0b" stroke="#f59e0b">
              {/* Front Setback */}
              <line x1="450" y1="370" x2="450" y2="440" strokeWidth="1.2" markerEnd="url(#arrow-gold)" markerStart="url(#arrow-gold)" />
              <text x="460" y="410" stroke="none">FRONT SETBACK: 3.00 M (10&apos;-0&quot;)</text>

              {/* Rear Setback */}
              <line x1="450" y1="50" x2="450" y2="110" strokeWidth="1.2" markerEnd="url(#arrow-gold)" markerStart="url(#arrow-gold)" />
              <text x="460" y="85" stroke="none">REAR SETBACK: 2.00 M (6&apos;-6&quot;)</text>

              {/* Left Side Setback */}
              <line x1="100" y1="240" x2="220" y2="240" strokeWidth="1.2" markerEnd="url(#arrow-gold)" markerStart="url(#arrow-gold)" />
              <text x="160" y="230" textAnchor="middle" stroke="none">SIDE: 1.5 M</text>

              {/* Right Side Setback */}
              <line x1="680" y1="240" x2="800" y2="240" strokeWidth="1.2" markerEnd="url(#arrow-gold)" markerStart="url(#arrow-gold)" />
              <text x="740" y="230" textAnchor="middle" stroke="none">SIDE: 1.5 M</text>
            </g>
          )}

          {/* Utilities: Sump, Borewell, Septic, Rainwater Pit */}
          {showLayers && (
            <g>
              {/* Underground Sump */}
              <rect x="120" y="380" width="70" height="45" fill="#0284c7" stroke="#e0f2fe" strokeWidth="1" rx="4" />
              <text x="155" y="405" fill="#ffffff" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="JetBrains Mono">UGWT (8000L)</text>

              {/* Borewell */}
              <circle cx="140" cy="80" r="14" fill="#0369a1" stroke="#38bdf8" strokeWidth="1.5" />
              <text x="140" y="83" fill="#ffffff" fontSize="7" fontWeight="bold" textAnchor="middle" fontFamily="JetBrains Mono">BORE</text>

              {/* Septic Tank */}
              <rect x="710" y="380" width="70" height="45" fill="#475569" stroke="#94a3b8" strokeWidth="1" rx="4" />
              <text x="745" y="405" fill="#ffffff" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="JetBrains Mono">SEPTIC TANK</text>

              {/* Rainwater Harvesting Pit */}
              <circle cx="750" cy="85" r="16" fill="#047857" stroke="#6ee7b7" strokeWidth="1.5" />
              <text x="750" y="88" fill="#ffffff" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="JetBrains Mono">RWH PIT</text>
            </g>
          )}

          {/* Plot Information Label */}
          {showLabels && (
            <g fontFamily="Plus Jakarta Sans">
              <text x="450" y="220" fill="#ffffff" fontSize="16" fontWeight="bold" textAnchor="middle">PROPOSED G+1 RESIDENTIAL BUILDING</text>
              <text x="450" y="245" fill="#38bdf8" fontSize="12" textAnchor="middle" fontFamily="JetBrains Mono">BUILT-UP AREA: 1850 SQ. FT. (171.8 SQ. M.)</text>
              <text x="450" y="265" fill="#d4af37" fontSize="11" textAnchor="middle" fontFamily="JetBrains Mono">PLOT NO. 67/A • SHOBHA DEVI NAGAR, SOLAPUR</text>
            </g>
          )}
        </g>
      );

    case 'views-3d':
      return (
        <g>
          {/* Isometric / 3D Perspective Villa Structure */}
          {/* Ground Floor Base */}
          <polygon points="250,380 650,380 750,280 350,280" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />

          {/* Ground Floor Walls (Front & Right) */}
          <polygon points="250,380 500,380 500,240 250,240" fill="#0f172a" stroke="#d4af37" strokeWidth="2" />
          <polygon points="500,380 680,300 680,180 500,240" fill="#1e293b" stroke="#d4af37" strokeWidth="2" />

          {/* First Floor Cantilever Projection */}
          <polygon points="220,240 520,240 520,100 220,100" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
          <polygon points="520,240 700,180 700,60 520,100" fill="#334155" stroke="#38bdf8" strokeWidth="2" />

          {/* Wooden Louver Texture / CNC Jali */}
          {[120, 140, 160, 180, 200, 220].map((y) => (
            <line key={`louver-${y}`} x1="240" y1={y} x2="330" y2={y} stroke="#f59e0b" strokeWidth="2" />
          ))}

          {/* Glass Balcony with Spigots */}
          <polygon points="340,240 510,240 510,180 340,180" fill="#38bdf8" fillOpacity="0.3" stroke="#e0f2fe" strokeWidth="1.5" />
          <circle cx="360" cy="235" r="3" fill="#cbd5e1" />
          <circle cx="420" cy="235" r="3" fill="#cbd5e1" />
          <circle cx="490" cy="235" r="3" fill="#cbd5e1" />

          {/* Modern Pergola on Terrace */}
          <polygon points="220,100 520,100 600,40 300,40" fill="#0f172a" stroke="#d4af37" strokeWidth="1.5" />
          {[260, 310, 360, 410, 460, 510].map((x) => (
            <line key={`pergola-${x}`} x1={x} y1="100" x2={x + 60} y2="40" stroke="#d4af37" strokeWidth="2" />
          ))}

          {/* Architectural Lighting Cones */}
          <polygon points="245,245 230,300 260,300" fill="#fbbf24" fillOpacity="0.25" />
          <polygon points="495,245 480,300 510,300" fill="#fbbf24" fillOpacity="0.25" />

          {/* Material & Feature Callouts */}
          {showLabels && (
            <g fontFamily="JetBrains Mono" fontSize="10">
              <line x1="285" y1="150" x2="140" y2="150" stroke="#f59e0b" strokeWidth="1" />
              <circle cx="285" cy="150" r="3" fill="#f59e0b" />
              <text x="130" y="153" fill="#f59e0b" textAnchor="end">HPL WOODEN TEXTURE LOUVERS</text>

              <line x1="430" y1="210" x2="550" y2="280" stroke="#38bdf8" strokeWidth="1" />
              <circle cx="430" cy="210" r="3" fill="#38bdf8" />
              <text x="560" y="284" fill="#38bdf8">12MM TOUGHENED GLASS BALCONY</text>

              <line x1="400" y1="70" x2="520" y2="25" stroke="#d4af37" strokeWidth="1" />
              <circle cx="400" cy="70" r="3" fill="#d4af37" />
              <text x="530" y="28" fill="#d4af37">MS PERGOLA CANOPY (TERRACE)</text>
            </g>
          )}
        </g>
      );

    case 'working-drawings':
      return (
        <g>
          {/* Detailed Structural Grid with Wall Offsets */}
          <rect x="140" y="70" width="620" height="340" fill="#0a0f1d" stroke="#ffffff" strokeWidth="3" />
          
          {/* Masonry Hatch & Thicknesses */}
          <rect x="140" y="70" width="230" height="20" fill="url(#hatch-brick)" stroke="#ffffff" strokeWidth="1.5" />
          <rect x="530" y="70" width="230" height="20" fill="url(#hatch-brick)" stroke="#ffffff" strokeWidth="1.5" />
          <rect x="140" y="390" width="620" height="20" fill="url(#hatch-brick)" stroke="#ffffff" strokeWidth="1.5" />

          {/* Columns (Hatched Concrete) */}
          <rect x="130" y="60" width="30" height="30" fill="url(#hatch-concrete)" stroke="#d4af37" strokeWidth="2" />
          <rect x="435" y="60" width="30" height="30" fill="url(#hatch-concrete)" stroke="#d4af37" strokeWidth="2" />
          <rect x="740" y="60" width="30" height="30" fill="url(#hatch-concrete)" stroke="#d4af37" strokeWidth="2" />
          
          <rect x="130" y="385" width="30" height="30" fill="url(#hatch-concrete)" stroke="#d4af37" strokeWidth="2" />
          <rect x="435" y="385" width="30" height="30" fill="url(#hatch-concrete)" stroke="#d4af37" strokeWidth="2" />
          <rect x="740" y="385" width="30" height="30" fill="url(#hatch-concrete)" stroke="#d4af37" strokeWidth="2" />

          {/* Internal Partition Walls with Exact Clearances */}
          <line x1="450" y1="90" x2="450" y2="385" stroke="#ffffff" strokeWidth="3" />
          <line x1="140" y1="240" x2="450" y2="240" stroke="#ffffff" strokeWidth="3" />

          {/* Door Openings (Clear Masonry Dimensions) */}
          <rect x="370" y="70" width="60" height="20" fill="#0f172a" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="3,2" />
          <text x="400" y="84" fill="#f59e0b" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="JetBrains Mono">MD 1200</text>

          {/* Multi-tier Dimension Strings */}
          {showDimensions && (
            <g fontFamily="JetBrains Mono" fontSize="9" fill="#38bdf8" stroke="#38bdf8">
              {/* String 1: Wall to Opening */}
              <line x1="140" y1="45" x2="370" y2="45" strokeWidth="1" markerEnd="url(#arrow)" markerStart="url(#arrow)" />
              <text x="255" y="38" textAnchor="middle" stroke="none">2300 mm</text>

              {/* String 2: Door Opening */}
              <line x1="370" y1="45" x2="430" y2="45" strokeWidth="1" markerEnd="url(#arrow)" markerStart="url(#arrow)" />
              <text x="400" y="38" textAnchor="middle" stroke="none">1200 mm</text>

              {/* String 3: Opening to Next Column */}
              <line x1="430" y1="45" x2="760" y2="45" strokeWidth="1" markerEnd="url(#arrow)" markerStart="url(#arrow)" />
              <text x="595" y="38" textAnchor="middle" stroke="none">3300 mm</text>

              {/* Side Dimensions */}
              <line x1="110" y1="70" x2="110" y2="240" strokeWidth="1" markerEnd="url(#arrow)" markerStart="url(#arrow)" />
              <text x="95" y="155" textAnchor="middle" stroke="none" transform="rotate(-90 95 155)">1700 mm</text>

              <line x1="110" y1="240" x2="110" y2="410" strokeWidth="1" markerEnd="url(#arrow)" markerStart="url(#arrow)" />
              <text x="95" y="325" textAnchor="middle" stroke="none" transform="rotate(-90 95 325)">1700 mm</text>
            </g>
          )}

          {showLabels && (
            <g fontFamily="JetBrains Mono">
              <text x="290" y="160" fill="#ffffff" fontSize="11" fontWeight="bold" textAnchor="middle">HALL (CARPET: 3.45m × 4.80m)</text>
              <text x="290" y="178" fill="#a7f3d0" fontSize="9" textAnchor="middle">CLEAR SILL: 900mm | LINTEL: 2100mm</text>
              <text x="600" y="240" fill="#ffffff" fontSize="11" fontWeight="bold" textAnchor="middle">BEDROOM (3.80m × 3.60m)</text>
              <text x="600" y="258" fill="#d4af37" fontSize="9" textAnchor="middle">DROP SLAB: 0.00mm (FLUSH FFL)</text>
            </g>
          )}
        </g>
      );

    case 'elevation-drawings':
      return (
        <g>
          {/* Ground Level Line */}
          <line x1="80" y1="420" x2="820" y2="420" stroke="#64748b" strokeWidth="3" />
          <text x="100" y="435" fill="#94a3b8" fontSize="10" fontFamily="JetBrains Mono">GROUND LEVEL (+0.00 M)</text>

          {/* Plinth Level Line */}
          <line x1="120" y1="390" x2="780" y2="390" stroke="#f59e0b" strokeWidth="2" strokeDasharray="6,3" />
          <text x="100" y="385" fill="#f59e0b" fontSize="10" fontFamily="JetBrains Mono">PLINTH LEVEL (+0.60 M)</text>

          {/* Ground Floor Elevation Box */}
          <rect x="180" y="250" width="540" height="140" fill="#131e33" stroke="#ffffff" strokeWidth="2" />
          {/* Main Entrance Door */}
          <rect x="220" y="290" width="60" height="100" fill="#78350f" stroke="#d4af37" strokeWidth="2" />
          <circle cx="230" cy="340" r="2" fill="#d4af37" />
          {/* Ground Floor Window */}
          <rect x="330" y="300" width="100" height="70" fill="#0284c7" fillOpacity="0.4" stroke="#e0f2fe" strokeWidth="1.5" />
          {/* Chajja over Ground Window */}
          <polygon points="320,295 440,295 445,300 315,300" fill="#38bdf8" stroke="#ffffff" strokeWidth="1" />

          {/* First Floor Slab Band */}
          <rect x="160" y="235" width="580" height="15" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.5" />

          {/* First Floor Elevation Box */}
          <rect x="180" y="95" width="540" height="140" fill="#0f172a" stroke="#ffffff" strokeWidth="2" />
          {/* First Floor Balcony */}
          <rect x="200" y="175" width="180" height="60" fill="#38bdf8" fillOpacity="0.25" stroke="#38bdf8" strokeWidth="1.5" />
          {/* First Floor Sliding Door */}
          <rect x="230" y="135" width="120" height="100" fill="#1e293b" stroke="#ffffff" strokeWidth="1" />
          {/* Decorative Texture Fins on Right */}
          <rect x="520" y="95" width="160" height="140" fill="#1e3a8a" fillOpacity="0.3" stroke="#f59e0b" strokeWidth="1" />
          {[110, 130, 150, 170, 190, 210].map((y) => (
            <line key={`fin-${y}`} x1="530" y1={y} x2="670" y2={y} stroke="#f59e0b" strokeWidth="1.5" />
          ))}

          {/* Terrace Parapet Wall */}
          <rect x="180" y="55" width="540" height="40" fill="#1e293b" stroke="#ffffff" strokeWidth="2" />
          <rect x="175" y="50" width="550" height="8" fill="#d4af37" stroke="#ffffff" strokeWidth="1" />

          {/* Height Level Datums on Right */}
          {showDimensions && (
            <g fontFamily="JetBrains Mono" fontSize="9" fill="#38bdf8">
              {/* Level Markers */}
              <line x1="730" y1="50" x2="820" y2="50" stroke="#d4af37" strokeWidth="1" strokeDasharray="3,2" />
              <text x="825" y="54" fill="#d4af37">TERRACE TOP (+7.75 M)</text>

              <line x1="730" y1="95" x2="820" y2="95" stroke="#38bdf8" strokeWidth="1" strokeDasharray="3,2" />
              <text x="825" y="99">FIRST FLOOR SLAB (+6.70 M)</text>

              <line x1="730" y1="235" x2="820" y2="235" stroke="#38bdf8" strokeWidth="1" strokeDasharray="3,2" />
              <text x="825" y="239">GROUND FLOOR SLAB (+3.65 M)</text>

              <line x1="730" y1="390" x2="820" y2="390" stroke="#f59e0b" strokeWidth="1" strokeDasharray="3,2" />
              <text x="825" y="394" fill="#f59e0b">PLINTH LEVEL (+0.60 M)</text>
            </g>
          )}

          {showLabels && (
            <text x="450" y="30" fill="#ffffff" fontSize="14" fontWeight="bold" textAnchor="middle" fontFamily="Plus Jakarta Sans">
              FRONT ARCHITECTURAL ELEVATION (FACING NORTH)
            </text>
          )}
        </g>
      );

    case 'section-drawings':
      return (
        <g>
          {/* Section Cut through Staircase and Toilet */}
          {/* Foundation Footing & PCC */}
          <rect x="150" y="410" width="100" height="40" fill="url(#hatch-concrete)" stroke="#64748b" strokeWidth="1.5" />
          <rect x="130" y="450" width="140" height="20" fill="#334155" stroke="#94a3b8" strokeWidth="1" />
          <text x="200" y="464" fill="#94a3b8" fontSize="8" textAnchor="middle" fontFamily="JetBrains Mono">PCC 1:4:8 (150mm)</text>

          <rect x="650" y="410" width="100" height="40" fill="url(#hatch-concrete)" stroke="#64748b" strokeWidth="1.5" />
          <rect x="630" y="450" width="140" height="20" fill="#334155" stroke="#94a3b8" strokeWidth="1" />

          {/* Plinth Beam with DPC */}
          <rect x="170" y="350" width="560" height="30" fill="url(#hatch-concrete)" stroke="#d4af37" strokeWidth="2" />
          <line x1="170" y1="350" x2="730" y2="350" stroke="#f43f5e" strokeWidth="2" />
          <text x="450" y="370" fill="#d4af37" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="JetBrains Mono">PLINTH BEAM (230 × 380 MM) + DPC 50MM</text>

          {/* Ground Floor Slab & Sunken Slab in Toilet */}
          {/* Main Slab */}
          <rect x="170" y="210" width="280" height="18" fill="url(#hatch-concrete)" stroke="#38bdf8" strokeWidth="1.5" />
          {/* Sunken Slab (Dropped by 300mm) */}
          <rect x="450" y="240" width="130" height="18" fill="url(#hatch-concrete)" stroke="#f43f5e" strokeWidth="1.5" />
          <line x1="450" y1="210" x2="450" y2="240" stroke="#f43f5e" strokeWidth="2" />
          <line x1="580" y1="240" x2="580" y2="210" stroke="#f43f5e" strokeWidth="2" />
          <rect x="580" y="210" width="150" height="18" fill="url(#hatch-concrete)" stroke="#38bdf8" strokeWidth="1.5" />

          {/* Concrete Staircase Flight (Steps) */}
          <path 
            d="M 190 350 L 215 350 L 215 330 L 240 330 L 240 310 L 265 310 L 265 290 L 290 290 L 290 270 L 330 270 L 330 290 L 305 290 L 280 310 L 255 330 L 230 350 L 190 350 Z" 
            fill="url(#hatch-concrete)" 
            stroke="#ffffff" 
            strokeWidth="1.5" 
          />

          {/* First Floor Slab & Roof Slab */}
          <rect x="170" y="70" width="560" height="18" fill="url(#hatch-concrete)" stroke="#38bdf8" strokeWidth="1.5" />

          {/* Section Annotations */}
          {showDimensions && (
            <g fontFamily="JetBrains Mono" fontSize="9" fill="#38bdf8">
              {/* Floor to Floor Clear Height */}
              <line x1="745" y1="70" x2="745" y2="210" stroke="#38bdf8" strokeWidth="1" markerEnd="url(#arrow)" markerStart="url(#arrow)" />
              <text x="755" y="145" textAnchor="start">CLEAR HT: 3050 MM (10&apos;-0&quot;)</text>

              {/* Sunken Drop Annotation */}
              <line x1="515" y1="210" x2="515" y2="240" stroke="#f43f5e" strokeWidth="1" markerEnd="url(#arrow)" markerStart="url(#arrow)" />
              <text x="525" y="228" fill="#f43f5e">DROP 300 MM</text>

              {/* Stair Riser / Tread */}
              <text x="210" y="260" fill="#a7f3d0">RISER: 150 MM</text>
              <text x="210" y="275" fill="#a7f3d0">TREAD: 275 MM</text>
            </g>
          )}

          {showLabels && (
            <text x="450" y="35" fill="#ffffff" fontSize="13" fontWeight="bold" textAnchor="middle" fontFamily="Plus Jakarta Sans">
              LONGITUDINAL SECTION A-A&apos; (THROUGH STAIRCASE & TOILET)
            </text>
          )}
        </g>
      );

    case 'electrical-layout':
      return (
        <g>
          {/* Room Boundary Walls */}
          <rect x="120" y="70" width="660" height="360" fill="#0d111d" stroke="#ffffff" strokeWidth="2.5" />
          <line x1="450" y1="70" x2="450" y2="430" stroke="#ffffff" strokeWidth="2" />
          <line x1="120" y1="250" x2="450" y2="250" stroke="#ffffff" strokeWidth="2" />

          {/* Main Distribution Board (MDB) */}
          <rect x="130" y="90" width="24" height="40" fill="#ef4444" stroke="#ffffff" strokeWidth="1.5" />
          <text x="160" y="115" fill="#ef4444" fontSize="10" fontWeight="bold" fontFamily="JetBrains Mono">MDB (MCB + ELCB 30mA)</text>

          {/* Ceiling Fan Points */}
          {[
            { cx: 280, cy: 160, label: 'CF-1' },
            { cx: 280, cy: 340, label: 'CF-2' },
            { cx: 600, cy: 250, label: 'CF-3' }
          ].map((pt) => (
            <g key={pt.label}>
              <circle cx={pt.cx} cy={pt.cy} r="16" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.5" />
              {/* Fan Blades Icon */}
              <circle cx={pt.cx} cy={pt.cy} r="4" fill="#38bdf8" />
              <line x1={pt.cx - 12} y1={pt.cy} x2={pt.cx + 12} y2={pt.cy} stroke="#38bdf8" strokeWidth="2" />
              <line x1={pt.cx} y1={pt.cy - 12} x2={pt.cx} y2={pt.cy + 12} stroke="#38bdf8" strokeWidth="2" />
              <text x={pt.cx} y={pt.cy + 28} fill="#38bdf8" fontSize="9" textAnchor="middle" fontFamily="JetBrains Mono">{pt.label}</text>
            </g>
          ))}

          {/* Switchboards (SB-1, SB-2...) */}
          {[
            { x: 125, y: 170, name: 'SB-1 (8 Module)' },
            { x: 440, y: 170, name: 'SB-2 (6 Module)' },
            { x: 460, y: 310, name: 'SB-3 (12 Module 2-Way)' },
            { x: 765, y: 200, name: 'SB-4 (AC Point 20A)' }
          ].map((sb) => (
            <g key={sb.name}>
              <rect x={sb.x - 5} y={sb.y - 5} width="16" height="16" fill="#d4af37" stroke="#ffffff" strokeWidth="1" />
              <text x={sb.x + 18} y={sb.y + 7} fill="#d4af37" fontSize="9" fontWeight="bold" fontFamily="JetBrains Mono">{sb.name}</text>
            </g>
          ))}

          {/* Conduit Routing Paths */}
          {showLayers && (
            <g stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="5,4" fill="none">
              <path d="M 142 110 L 280 160" />
              <path d="M 280 160 L 450 170" />
              <path d="M 280 160 L 280 340" />
              <path d="M 280 340 L 460 310" />
              <path d="M 450 170 L 600 250" />
              <path d="M 600 250 L 765 200" />
            </g>
          )}

          {/* Spot / COB Ceiling Lights (Yellow Circles) */}
          {[
            { cx: 200, cy: 110 }, { cx: 360, cy: 110 },
            { cx: 200, cy: 210 }, { cx: 360, cy: 210 },
            { cx: 520, cy: 140 }, { cx: 680, cy: 140 },
            { cx: 520, cy: 360 }, { cx: 680, cy: 360 }
          ].map((spot, i) => (
            <g key={`spot-${i}`}>
              <circle cx={spot.cx} cy={spot.cy} r="6" fill="#facc15" stroke="#ca8a04" strokeWidth="1" />
              <circle cx={spot.cx} cy={spot.cy} r="10" fill="none" stroke="#facc15" strokeWidth="0.5" opacity="0.5" />
            </g>
          ))}

          {/* Electrical Legend Block */}
          {showLabels && (
            <g transform="translate(130, 370)" fontFamily="JetBrains Mono" fontSize="8">
              <rect x="0" y="0" width="280" height="50" fill="#0f172a" stroke="#d4af37" strokeWidth="1" rx="4" />
              <text x="10" y="14" fill="#d4af37" fontWeight="bold">ELECTRICAL LEGEND (IS 732 COMPLIANT):</text>
              <circle cx="15" cy="28" r="4" fill="#facc15" />
              <text x="25" y="31" fill="#cbd5e1">7W Warm COB Light</text>
              <rect x="120" y="24" width="8" height="8" fill="#d4af37" />
              <text x="135" y="31" fill="#cbd5e1">Modular Switchboard</text>
              <line x1="210" y1="28" x2="230" y2="28" stroke="#f59e0b" strokeWidth="2" strokeDasharray="3,2" />
              <text x="235" y="31" fill="#cbd5e1">25mm PVC Conduit</text>
            </g>
          )}
        </g>
      );

    case 'plumbing-layout':
      return (
        <g>
          {/* Floor Plan Outline */}
          <rect x="120" y="60" width="660" height="380" fill="#0c121e" stroke="#ffffff" strokeWidth="2.5" />
          <line x1="500" y1="60" x2="500" y2="440" stroke="#ffffff" strokeWidth="2" />
          <line x1="500" y1="260" x2="780" y2="260" stroke="#ffffff" strokeWidth="2" />

          {/* Kitchen Zone (Sink + Water Inlet) */}
          <rect x="140" y="80" width="120" height="60" fill="#1e293b" stroke="#38bdf8" strokeWidth="1" />
          <circle cx="200" cy="110" r="10" fill="#0284c7" />
          <text x="200" y="130" fill="#ffffff" fontSize="9" textAnchor="middle" fontFamily="JetBrains Mono">KITCHEN SINK</text>

          {/* Master Toilet Zone */}
          <rect x="520" y="280" width="240" height="140" fill="#1e293b" stroke="#f43f5e" strokeWidth="1" />
          {/* Wall-Hung WC */}
          <ellipse cx="560" cy="350" rx="14" ry="20" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.5" />
          <rect x="546" y="325" width="28" height="12" fill="#cbd5e1" />
          <text x="560" y="380" fill="#cbd5e1" fontSize="8" textAnchor="middle" fontFamily="JetBrains Mono">WC</text>

          {/* Wash Basin */}
          <ellipse cx="640" cy="310" rx="18" ry="12" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.5" />
          <text x="640" y="330" fill="#cbd5e1" fontSize="8" textAnchor="middle" fontFamily="JetBrains Mono">BASIN</text>

          {/* Shower Area */}
          <rect x="690" y="330" width="60" height="80" fill="#0284c7" fillOpacity="0.2" stroke="#38bdf8" strokeWidth="1" strokeDasharray="3,2" />
          <circle cx="720" cy="370" r="8" fill="#38bdf8" />
          <text x="720" y="390" fill="#38bdf8" fontSize="8" textAnchor="middle" fontFamily="JetBrains Mono">SHOWER</text>

          {/* Cold Water Supply Line (Blue Pipe) */}
          <path d="M 80 400 L 80 110 L 200 110" fill="none" stroke="#0284c7" strokeWidth="2.5" />
          <path d="M 80 400 L 520 400 L 520 350 L 560 350" fill="none" stroke="#0284c7" strokeWidth="2.5" />
          <path d="M 520 350 L 640 310" fill="none" stroke="#0284c7" strokeWidth="2" />
          <path d="M 520 350 L 720 370" fill="none" stroke="#0284c7" strokeWidth="2" />

          {/* Hot Water Supply Line (Red Pipe) */}
          <path d="M 660 370 L 640 310" fill="none" stroke="#ef4444" strokeWidth="2" strokeDasharray="4,2" />
          <path d="M 660 370 L 720 370" fill="none" stroke="#ef4444" strokeWidth="2" strokeDasharray="4,2" />

          {/* Drainage Waste Stack & Nahani Traps (Orange Pipe 110mm) */}
          <circle cx="760" cy="350" r="12" fill="#78350f" stroke="#f59e0b" strokeWidth="2" />
          <text x="760" y="353" fill="#ffffff" fontSize="7" fontWeight="bold" textAnchor="middle" fontFamily="JetBrains Mono">110mm</text>
          <text x="760" y="375" fill="#f59e0b" fontSize="8" textAnchor="middle" fontFamily="JetBrains Mono">SOIL STACK</text>

          <circle cx="760" cy="300" r="10" fill="#0f766e" stroke="#14b8a6" strokeWidth="2" />
          <text x="760" y="303" fill="#ffffff" fontSize="7" fontWeight="bold" textAnchor="middle" fontFamily="JetBrains Mono">75mm</text>
          <text x="760" y="320" fill="#14b8a6" fontSize="8" textAnchor="middle" fontFamily="JetBrains Mono">WASTE STACK</text>

          {/* Inspection Chamber (IC) */}
          <rect x="790" y="410" width="40" height="40" fill="#1e293b" stroke="#d4af37" strokeWidth="2" />
          <text x="810" y="435" fill="#d4af37" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="JetBrains Mono">IC-1</text>
          <line x1="760" y1="360" x2="790" y2="420" stroke="#f59e0b" strokeWidth="3" markerEnd="url(#arrow-gold)" />

          {showLabels && (
            <g transform="translate(130, 360)" fontFamily="JetBrains Mono" fontSize="8">
              <rect x="0" y="0" width="310" height="55" fill="#0f172a" stroke="#38bdf8" strokeWidth="1" rx="4" />
              <text x="10" y="14" fill="#38bdf8" fontWeight="bold">PLUMBING SPECIFICATIONS (IS 1742):</text>
              <line x1="10" y1="28" x2="35" y2="28" stroke="#0284c7" strokeWidth="3" />
              <text x="45" y="31" fill="#cbd5e1">CPVC SDR 11 Cold Water</text>
              <line x1="180" y1="28" x2="205" y2="28" stroke="#ef4444" strokeWidth="3" strokeDasharray="3,2" />
              <text x="215" y="31" fill="#cbd5e1">CPVC Hot Water</text>
              <line x1="10" y1="44" x2="35" y2="44" stroke="#f59e0b" strokeWidth="3" />
              <text x="45" y="47" fill="#cbd5e1">110mm SWR Soil Waste</text>
              <line x1="180" y1="44" x2="205" y2="44" stroke="#14b8a6" strokeWidth="3" />
              <text x="215" y="47" fill="#cbd5e1">75mm Waste Water</text>
            </g>
          )}
        </g>
      );

    case 'opening-schedule':
      return (
        <g>
          {/* Master Schedule Table Header */}
          <rect x="80" y="50" width="740" height="40" fill="#1e293b" stroke="#d4af37" strokeWidth="2" />
          <text x="450" y="75" fill="#d4af37" fontSize="14" fontWeight="bold" textAnchor="middle" fontFamily="Plus Jakarta Sans">
            SCHEDULE OF OPENINGS — DOORS, WINDOWS & VENTILATORS (IS 4021 / NBC)
          </text>

          {/* Table Columns */}
          <rect x="80" y="90" width="740" height="340" fill="#0c101d" stroke="#334155" strokeWidth="1" />
          
          {/* Header Row */}
          <rect x="80" y="90" width="740" height="30" fill="#172554" stroke="#334155" strokeWidth="1" />
          <g fontFamily="JetBrains Mono" fontSize="10" fontWeight="bold" fill="#ffffff">
            <text x="110" y="110">MARK</text>
            <text x="180" y="110">TYPE</text>
            <text x="300" y="110">WIDTH × HEIGHT</text>
            <text x="450" y="110">SILL / LINTEL</text>
            <text x="590" y="110">FRAME & SHUTTER MATERIAL</text>
            <text x="770" y="110">QTY</text>
          </g>

          {/* Table Data Rows */}
          {[
            { mark: 'MD', type: 'Main Entrance Door', dim: "1200 × 2100 (4'×7')", levels: '0.00 / +2100', mat: '1st Quality CP Teak Wood Frame & Carved Shutter', qty: '01', color: '#d4af37' },
            { mark: 'D1', type: 'Bedroom Door', dim: "900 × 2100 (3'×7')", levels: '0.00 / +2100', mat: 'Red Meranti Frame + 35mm Waterproof Flush', qty: '04', color: '#38bdf8' },
            { mark: 'D2', type: 'Toilet / Balcony Door', dim: "750 × 2100 (2'6\"×7')", levels: '0.00 / +2100', mat: 'Granite Frame + FRP/WPC Waterproof Shutter', qty: '03', color: '#f43f5e' },
            { mark: 'W1', type: 'Living / Bed Window', dim: "1500 × 1200 (5'×4')", levels: '+900 / +2100', mat: '3-Track UPVC (Glass + Mosquito Mesh)', qty: '05', color: '#a7f3d0' },
            { mark: 'W2', type: 'Kitchen Window', dim: "1200 × 1050 (4'×3'6\")", levels: '+1050 / +2100', mat: 'Granite Sill + Anodized Aluminum 3-Track', qty: '02', color: '#f59e0b' },
            { mark: 'V1', type: 'Toilet Ventilator', dim: "600 × 600 (2'×2')", levels: '+1500 / +2100', mat: 'Louvered Frosted Glass + Exhaust Fan Cutout', qty: '03', color: '#cbd5e1' }
          ].map((row, index) => {
            const y = 145 + index * 45;
            return (
              <g key={row.mark} fontFamily="JetBrains Mono" fontSize="9">
                <line x1="80" y1={y + 15} x2="820" y2={y + 15} stroke="#1e293b" strokeWidth="1" />
                {/* Badge Mark */}
                <rect x="95" y={y - 12} width="32" height="20" fill={row.color} rx="4" />
                <text x="111" y={y + 2} fill="#000000" fontWeight="bold" textAnchor="middle">{row.mark}</text>
                
                <text x="180" y={y + 2} fill="#ffffff" fontWeight="bold">{row.type}</text>
                <text x="300" y={y + 2} fill="#38bdf8">{row.dim}</text>
                <text x="450" y={y + 2} fill="#facc15">{row.levels}</text>
                <text x="590" y={y + 2} fill="#cbd5e1" className="text-[8px]">{row.mat}</text>
                <text x="780" y={y + 2} fill="#ffffff" fontWeight="bold">{row.qty}</text>
              </g>
            );
          })}
        </g>
      );

    case 'roof-plan':
      return (
        <g>
          {/* Terrace Boundary */}
          <rect x="120" y="60" width="660" height="380" fill="#0d1424" stroke="#ffffff" strokeWidth="3" />
          
          {/* Parapet Wall Thickness */}
          <rect x="120" y="60" width="660" height="380" fill="none" stroke="#d4af37" strokeWidth="8" />
          <text x="140" y="50" fill="#d4af37" fontSize="10" fontFamily="JetBrains Mono">PARAPET WALL (1050 MM HT) WITH RCC COPING</text>

          {/* Staircase Cabin Headroom Slab */}
          <rect x="150" y="90" width="180" height="150" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
          <text x="240" y="160" fill="#38bdf8" fontSize="12" fontWeight="bold" textAnchor="middle" fontFamily="Plus Jakarta Sans">STAIR CABIN ROOF</text>
          <text x="240" y="180" fill="#94a3b8" fontSize="9" textAnchor="middle" fontFamily="JetBrains Mono">+9.80 M LEVEL</text>

          {/* Overhead Water Tank (OHT) Foundation Slab */}
          <rect x="170" y="270" width="140" height="130" fill="#0284c7" fillOpacity="0.4" stroke="#38bdf8" strokeWidth="2" />
          <circle cx="240" cy="335" r="45" fill="#0369a1" stroke="#ffffff" strokeWidth="1.5" />
          <text x="240" y="335" fill="#ffffff" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="JetBrains Mono">OHT 2000L</text>
          <text x="240" y="350" fill="#a7f3d0" fontSize="8" textAnchor="middle" fontFamily="JetBrains Mono">(RCC PEDESTAL)</text>

          {/* Solar Water Heater Zone */}
          <rect x="420" y="90" width="180" height="100" fill="#f59e0b" fillOpacity="0.2" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="4,2" />
          <text x="510" y="145" fill="#f59e0b" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="JetBrains Mono">SOLAR WATER HEATER (300 LPD)</text>

          {/* Terrace Slope Arrows (1:100 Gradient towards Rain Spouts) */}
          <line x1="680" y1="120" x2="740" y2="80" stroke="#38bdf8" strokeWidth="2" markerEnd="url(#arrow)" />
          <text x="680" y="95" fill="#38bdf8" fontSize="9" fontFamily="JetBrains Mono">SLOPE 1:100</text>

          <line x1="680" y1="360" x2="740" y2="400" stroke="#38bdf8" strokeWidth="2" markerEnd="url(#arrow)" />
          <text x="680" y="390" fill="#38bdf8" fontSize="9" fontFamily="JetBrains Mono">SLOPE 1:100</text>

          {/* Rainwater Downspouts (Khura 450x450mm) */}
          <rect x="740" y="65" width="30" height="30" fill="#f43f5e" stroke="#ffffff" strokeWidth="1.5" />
          <text x="755" y="84" fill="#ffffff" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="JetBrains Mono">RWP</text>
          
          <rect x="740" y="405" width="30" height="30" fill="#f43f5e" stroke="#ffffff" strokeWidth="1.5" />
          <text x="755" y="424" fill="#ffffff" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="JetBrains Mono">RWP</text>

          {showLabels && (
            <g transform="translate(370, 270)" fontFamily="JetBrains Mono" fontSize="9">
              <rect x="0" y="0" width="380" height="85" fill="#0f172a" stroke="#d4af37" strokeWidth="1" rx="4" />
              <text x="15" y="20" fill="#d4af37" fontWeight="bold">TERRACE WATERPROOFING SPECIFICATIONS:</text>
              <text x="15" y="38" fill="#cbd5e1">• Brick-Bat Coba 120mm average with chemical admixture</text>
              <text x="15" y="54" fill="#cbd5e1">• 75mm × 75mm rounded cement vatta along parapet junction</text>
              <text x="15" y="70" fill="#cbd5e1">• Thermal reflective solar cool roof tiles on top finish</text>
            </g>
          )}
        </g>
      );

    case 'flooring-plan':
      return (
        <g>
          {/* Room Boundaries */}
          <rect x="120" y="70" width="660" height="360" fill="#0a0e1a" stroke="#ffffff" strokeWidth="2.5" />
          <line x1="450" y1="70" x2="450" y2="430" stroke="#ffffff" strokeWidth="2" />
          <line x1="120" y1="260" x2="450" y2="260" stroke="#ffffff" strokeWidth="2" />

          {/* Living Room Tile Pattern (Large Format 800x1600mm) */}
          <rect x="125" y="75" width="320" height="180" fill="url(#hatch-tile)" stroke="#38bdf8" strokeWidth="1" />
          
          {/* Master Datum Starting Point (0,0) */}
          <circle cx="135" cy="85" r="8" fill="#ef4444" stroke="#ffffff" strokeWidth="1.5" />
          <line x1="135" y1="85" x2="190" y2="50" stroke="#ef4444" strokeWidth="1" />
          <text x="195" y="52" fill="#ef4444" fontSize="9" fontWeight="bold" fontFamily="JetBrains Mono">
            TILE STARTING DATUM (0,0)
          </text>

          {/* Bedroom Tile Pattern (Wooden Finish Plank) */}
          <rect x="125" y="265" width="320" height="160" fill="#1e293b" stroke="#f59e0b" strokeWidth="1" />
          {[285, 305, 325, 345, 365, 385, 405].map((y) => (
            <line key={`plank-${y}`} x1="125" y1={y} x2="445" y2={y} stroke="#78350f" strokeWidth="1.5" />
          ))}

          {/* Master Bedroom Tiles */}
          <rect x="455" y="75" width="320" height="350" fill="url(#hatch-tile)" stroke="#38bdf8" strokeWidth="1" />

          {/* 100mm Skirting Detail Callout */}
          {showLabels && (
            <g transform="translate(480, 220)" fontFamily="JetBrains Mono" fontSize="9">
              <rect x="0" y="0" width="270" height="90" fill="#0f172a" stroke="#d4af37" strokeWidth="1" rx="4" />
              <text x="10" y="18" fill="#d4af37" fontWeight="bold">FLOORING SCHEDULE & SPECIFICATIONS:</text>
              <text x="10" y="36" fill="#ffffff">HALL: 800 × 1600 mm Glazed Vitrified</text>
              <text x="10" y="52" fill="#f59e0b">BEDROOM: 200 × 1200 mm Wooden Finish</text>
              <text x="10" y="68" fill="#38bdf8">SKIRTING: 100mm Flush with wall plaster</text>
              <text x="10" y="84" fill="#a7f3d0">GROUT: Epoxy Water-repellent (2mm)</text>
            </g>
          )}
        </g>
      );

    case 'furniture-layout':
      return (
        <g>
          {/* Room Shell */}
          <rect x="120" y="70" width="660" height="360" fill="#0f1424" stroke="#ffffff" strokeWidth="3" />
          <line x1="450" y1="70" x2="450" y2="430" stroke="#ffffff" strokeWidth="2.5" />
          <line x1="120" y1="260" x2="450" y2="260" stroke="#ffffff" strokeWidth="2.5" />

          {/* Living Room: L-Shaped Sofa & Center Table */}
          {/* L-Sofa */}
          <path d="M 160 100 L 320 100 L 320 150 L 210 150 L 210 220 L 160 220 Z" fill="#334155" stroke="#94a3b8" strokeWidth="1.5" />
          <text x="240" y="130" fill="#ffffff" fontSize="9" fontWeight="bold" fontFamily="Plus Jakarta Sans">6-SEATER L-SOFA</text>

          {/* Center Coffee Table */}
          <rect x="230" y="165" width="80" height="45" fill="#1e293b" stroke="#d4af37" strokeWidth="1.5" rx="4" />
          <text x="270" y="192" fill="#d4af37" fontSize="8" textAnchor="middle" fontFamily="JetBrains Mono">COFFEE TABLE</text>

          {/* TV Console Unit on Wall */}
          <rect x="420" y="110" width="20" height="120" fill="#78350f" stroke="#ffffff" strokeWidth="1" />
          <text x="430" y="170" fill="#ffffff" fontSize="8" textAnchor="middle" fontFamily="JetBrains Mono" transform="rotate(-90 430 170)">65&quot; TV CONSOLE</text>

          {/* Bedroom 1: King Bed & Side Tables */}
          <rect x="200" y="290" width="140" height="120" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.5" rx="4" />
          {/* Pillows */}
          <rect x="210" y="295" width="50" height="30" fill="#ffffff" stroke="#94a3b8" strokeWidth="1" rx="2" />
          <rect x="280" y="295" width="50" height="30" fill="#ffffff" stroke="#94a3b8" strokeWidth="1" rx="2" />
          <text x="270" y="360" fill="#ffffff" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="Plus Jakarta Sans">KING BED (1800×2000)</text>

          {/* Side Tables */}
          <rect x="150" y="295" width="35" height="35" fill="#475569" stroke="#94a3b8" strokeWidth="1" />
          <rect x="355" y="295" width="35" height="35" fill="#475569" stroke="#94a3b8" strokeWidth="1" />

          {/* Master Bed Room (Right Wing): Bed + 6-Door Wardrobe */}
          <rect x="520" y="150" width="150" height="140" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.5" rx="4" />
          <rect x="535" y="155" width="55" height="35" fill="#ffffff" stroke="#94a3b8" rx="2" />
          <rect x="605" y="155" width="55" height="35" fill="#ffffff" stroke="#94a3b8" rx="2" />
          <text x="595" y="230" fill="#ffffff" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="Plus Jakarta Sans">MASTER BED</text>

          {/* Full Height Wardrobe */}
          <rect x="730" y="90" width="40" height="240" fill="#78350f" stroke="#d4af37" strokeWidth="1.5" />
          <text x="750" y="210" fill="#d4af37" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="JetBrains Mono" transform="rotate(-90 750 210)">
            600mm WARDROBE
          </text>

          {/* Ergonomic Circulation Paths */}
          {showDimensions && (
            <g fontFamily="JetBrains Mono" fontSize="9" fill="#a7f3d0" stroke="#a7f3d0">
              <line x1="330" y1="185" x2="410" y2="185" strokeWidth="1" markerEnd="url(#arrow)" markerStart="url(#arrow)" />
              <text x="370" y="175" textAnchor="middle" stroke="none">900mm PASSAGE</text>
            </g>
          )}
        </g>
      );

    case 'typical-details':
      return (
        <g>
          {/* RCC Isolated Footing & Column Reinforcement Detail */}
          {/* Footing Section */}
          <polygon points="180,450 420,450 360,370 240,370" fill="url(#hatch-concrete)" stroke="#ffffff" strokeWidth="2" />
          <rect x="160" y="450" width="280" height="25" fill="#334155" stroke="#94a3b8" strokeWidth="1" />
          <text x="300" y="467" fill="#ffffff" fontSize="8" textAnchor="middle" fontFamily="JetBrains Mono">PCC 1:4:8 BASE</text>

          {/* Footing Rebar Mesh (Bottom 12mm TMT @ 125mm c/c) */}
          <line x1="190" y1="440" x2="410" y2="440" stroke="#ef4444" strokeWidth="3" />
          <line x1="190" y1="440" x2="190" y2="400" stroke="#ef4444" strokeWidth="3" />
          <line x1="410" y1="440" x2="410" y2="400" stroke="#ef4444" strokeWidth="3" />

          {/* Column Rising Up */}
          <rect x="275" y="100" width="50" height="270" fill="url(#hatch-concrete)" stroke="#ffffff" strokeWidth="2" />
          
          {/* Column Vertical Bars (TMT Fe-550D) */}
          <line x1="285" y1="100" x2="285" y2="435" stroke="#38bdf8" strokeWidth="3" />
          <line x1="285" y1="435" x2="230" y2="435" stroke="#38bdf8" strokeWidth="3" />
          <line x1="315" y1="100" x2="315" y2="435" stroke="#38bdf8" strokeWidth="3" />
          <line x1="315" y1="435" x2="370" y2="435" stroke="#38bdf8" strokeWidth="3" />

          {/* Column Lateral Ties / Stirrups with 135° Anti-Earthquake Hooks */}
          {[130, 160, 190, 220, 250, 280, 310, 340].map((y) => (
            <line key={`tie-${y}`} x1="280" y1={y} x2="320" y2={y} stroke="#f59e0b" strokeWidth="2" />
          ))}

          {/* Column-Beam Junction Detailing on Right */}
          <rect x="520" y="80" width="50" height="340" fill="url(#hatch-concrete)" stroke="#ffffff" strokeWidth="1.5" />
          <rect x="420" y="200" width="360" height="40" fill="url(#hatch-concrete)" stroke="#ffffff" strokeWidth="1.5" />

          {/* Extra Top Negative Rebar (L/4 zone) */}
          <line x1="430" y1="210" x2="520" y2="210" stroke="#ef4444" strokeWidth="3" />
          <line x1="570" y1="210" x2="660" y2="210" stroke="#ef4444" strokeWidth="3" />

          {/* Rebar Callout Notes */}
          {showLabels && (
            <g fontFamily="JetBrains Mono" fontSize="9">
              <line x1="285" y1="150" x2="160" y2="150" stroke="#38bdf8" strokeWidth="1" />
              <text x="150" y="153" fill="#38bdf8" textAnchor="end">4 NOS 16mm + 4 NOS 12mm Fe-550D</text>

              <line x1="320" y1="220" x2="420" y2="140" stroke="#f59e0b" strokeWidth="1" />
              <text x="425" y="143" fill="#f59e0b">8mm RING @ 100mm c/c (135° HOOKS)</text>

              <line x1="300" y1="440" x2="160" y2="390" stroke="#ef4444" strokeWidth="1" />
              <text x="150" y="393" fill="#ef4444" textAnchor="end">12mm @ 125mm c/c BOTH WAYS</text>

              <rect x="580" y="300" width="220" height="60" fill="#0f172a" stroke="#d4af37" strokeWidth="1" rx="4" />
              <text x="590" y="318" fill="#d4af37" fontWeight="bold">STRUCTURAL STANDARDS:</text>
              <text x="590" y="334" fill="#ffffff">IS 456:2000 & IS 13920:2016</text>
              <text x="590" y="348" fill="#a7f3d0">M25 GRADE CONCRETE (1:1:2)</text>
            </g>
          )}
        </g>
      );

    case 'toilet-details':
      return (
        <g>
          {/* Sunken Slab Cross Section with Plumbing Trap & Wall Dado */}
          {/* Main Floor Slab */}
          <rect x="100" y="260" width="200" height="20" fill="url(#hatch-concrete)" stroke="#ffffff" strokeWidth="1.5" />
          
          {/* Sunken Slab (300mm Deep) */}
          <rect x="300" y="320" width="340" height="20" fill="url(#hatch-concrete)" stroke="#f43f5e" strokeWidth="2" />
          <line x1="300" y1="260" x2="300" y2="320" stroke="#f43f5e" strokeWidth="2" />
          <line x1="640" y1="320" x2="640" y2="260" stroke="#f43f5e" strokeWidth="2" />
          <rect x="640" y="260" width="160" height="20" fill="url(#hatch-concrete)" stroke="#ffffff" strokeWidth="1.5" />

          {/* Multi-Layer Waterproofing Membrane */}
          <path d="M 290 260 L 300 260 L 300 320 L 640 320 L 640 260 L 650 260" fill="none" stroke="#38bdf8" strokeWidth="3" />

          {/* Lightweight Cinder / Autoclaved Filling */}
          <rect x="302" y="275" width="336" height="45" fill="#334155" opacity="0.6" />

          {/* Sanitary Fixtures */}
          {/* Wall-Mounted WC Pan on Wall */}
          <rect x="320" y="160" width="50" height="60" fill="#ffffff" stroke="#94a3b8" strokeWidth="2" rx="4" />
          <text x="345" y="195" fill="#0f172a" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="JetBrains Mono">WC</text>
          {/* Flush Valve / Concealed Cistern */}
          <rect x="300" y="120" width="15" height="120" fill="#64748b" />
          <circle cx="308" cy="140" r="4" fill="#38bdf8" />

          {/* Shower & Wall Mixer on Right Wall */}
          {/* Shower Rose (2100mm from FFL) */}
          <rect x="580" y="60" width="40" height="10" fill="#cbd5e1" />
          <path d="M 600 70 L 570 140 L 630 140 Z" fill="#38bdf8" fillOpacity="0.2" />
          <text x="600" y="50" fill="#38bdf8" fontSize="8" textAnchor="middle" fontFamily="JetBrains Mono">SHOWER (+2100)</text>

          {/* Wall Diverter (+1050mm) */}
          <circle cx="635" cy="180" r="10" fill="#d4af37" stroke="#ffffff" strokeWidth="1.5" />
          <text x="635" y="205" fill="#d4af37" fontSize="8" textAnchor="middle" fontFamily="JetBrains Mono">DIVERTER (+1050)</text>

          {/* Deep Seal Nahani Trap with SS Jali */}
          <rect x="520" y="260" width="30" height="30" fill="#0284c7" stroke="#ffffff" strokeWidth="1.5" />
          <line x1="535" y1="290" x2="535" y2="350" stroke="#f59e0b" strokeWidth="4" />
          <line x1="535" y1="350" x2="680" y2="350" stroke="#f59e0b" strokeWidth="4" markerEnd="url(#arrow-gold)" />

          {/* Height Dimension Strings */}
          {showDimensions && (
            <g fontFamily="JetBrains Mono" fontSize="9" fill="#38bdf8">
              <line x1="280" y1="260" x2="280" y2="320" stroke="#f43f5e" strokeWidth="1.5" markerEnd="url(#arrow)" markerStart="url(#arrow)" />
              <text x="270" y="295" fill="#f43f5e" textAnchor="end">SUNKEN DROP: 300 MM</text>
            </g>
          )}

          {showLabels && (
            <g transform="translate(670, 80)" fontFamily="JetBrains Mono" fontSize="8">
              <rect x="0" y="0" width="200" height="100" fill="#0f172a" stroke="#d4af37" strokeWidth="1" rx="4" />
              <text x="10" y="16" fill="#d4af37" fontWeight="bold">TOILET EXECUTION SPECS:</text>
              <text x="10" y="32" fill="#ffffff">• 48-Hour Ponding Test</text>
              <text x="10" y="48" fill="#ffffff">• 2-Coat Brushbond Polymer</text>
              <text x="10" y="64" fill="#38bdf8">• 7&apos;-0&quot; Full Height Wall Dado</text>
              <text x="10" y="80" fill="#a7f3d0">• Anti-Cockroach Trap Jali</text>
              <text x="10" y="94" fill="#f59e0b">• 1:50 Floor Slope to Trap</text>
            </g>
          )}
        </g>
      );

    default:
      return null;
  }
}
