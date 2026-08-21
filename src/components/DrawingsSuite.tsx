import React, { useState } from 'react';
import { DETAIL_DESIGN_DRAWINGS } from '../data/drawingsData';
import { DrawingItem } from '../types';
import { InteractiveBlueprintViewer } from './InteractiveBlueprintViewer';
import { 
  CheckCircle2, 
  Search, 
  FileSpreadsheet, 
  BookOpen, 
  ShieldCheck, 
  Compass, 
  Layers, 
  MessageSquare
} from 'lucide-react';

interface Props {
  onSelectDrawingForQuote?: (drawingId: number) => void;
  onRequestQuote?: () => void;
}

export const DrawingsSuite: React.FC<Props> = ({ onSelectDrawingForQuote, onRequestQuote }) => {
  const [activeDrawingId, setActiveDrawingId] = useState<number>(1);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['All', 'Architectural', 'Structural', 'MEP & Services', 'Execution Details', 'Site & Spatial'];

  const filteredDrawings = DETAIL_DESIGN_DRAWINGS.filter(d => {
    const matchesCategory = activeCategory === 'All' || d.category === activeCategory;
    const matchesSearch = 
      d.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.sheetNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (d.marathiHindiTitle && d.marathiHindiTitle.toLowerCase().includes(searchQuery.toLowerCase())) ||
      d.purpose.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const activeDrawing: DrawingItem = DETAIL_DESIGN_DRAWINGS.find(d => d.id === activeDrawingId) || DETAIL_DESIGN_DRAWINGS[0];

  return (
    <section id="drawings-suite" className="py-16 sm:py-24 bg-[#EBE7E0]/60 text-[#1A1A1A] relative border-t border-b border-[#D1CEC8]">
      {/* Architectural blueprint grid backdrop */}
      <div className="absolute inset-0 bg-blueprint-grid opacity-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header (Editorial Masthead) */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-white border border-[#D1CEC8] text-[#1A1A1A] text-[10px] font-mono-cad font-bold uppercase tracking-[0.2em] mb-3 shadow-xs">
            <Compass className="w-3.5 h-3.5 text-[#1A1A1A]" />
            Complete Architectural &amp; Engineering Drawing Portfolio
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#1A1A1A] tracking-tight">
            15 DETAIL DESIGN DRAWINGS
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#4A4742] font-serif-editorial italic">
            Engineered precision from excavation centerline marking to the final plumbing slope. 
            Compliant with <span className="text-[#1A1A1A] font-semibold not-italic">IS 962</span>, <span className="text-[#1A1A1A] font-semibold not-italic">IS 456</span> &amp; <span className="text-[#1A1A1A] font-semibold not-italic">NBC 2016</span>.
          </p>
        </div>

        {/* Filter bar & Search */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8 bg-white p-3 rounded-sm border border-[#D1CEC8] shadow-xs">
          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-none">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 rounded-sm text-xs font-semibold whitespace-nowrap uppercase tracking-wider transition-all ${
                  activeCategory === cat
                    ? 'bg-[#1A1A1A] text-white shadow-xs'
                    : 'text-[#736E65] hover:text-[#1A1A1A] hover:bg-[#FAF8F5]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-[#736E65] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search 15 drawings (e.g. Toilet, Roof, Grid)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#FAF8F5] border border-[#D1CEC8] rounded-sm pl-9 pr-4 py-1.5 text-xs text-[#1A1A1A] placeholder-[#736E65] focus:outline-none focus:border-[#1A1A1A]"
            />
          </div>
        </div>

        {/* Horizontal Drawing Selector Chips (All 15 Items) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5 mb-8">
          {filteredDrawings.map((dwg) => {
            const isSelected = dwg.id === activeDrawingId;
            return (
              <button
                key={dwg.id}
                onClick={() => setActiveDrawingId(dwg.id)}
                className={`group relative text-left p-3 rounded-sm border transition-all duration-200 flex flex-col justify-between ${
                  isSelected
                    ? 'bg-white border-[#1A1A1A] shadow-md ring-1 ring-[#1A1A1A]'
                    : 'bg-white/80 border-[#D1CEC8] hover:border-[#1A1A1A] hover:bg-white'
                }`}
              >
                <div className="flex items-center justify-between gap-1 mb-1.5">
                  <span className={`text-[10px] font-mono-cad font-bold px-1.5 py-0.5 rounded-xs ${
                    isSelected ? 'bg-[#1A1A1A] text-white' : 'bg-[#EBE7E0] text-[#4A4742]'
                  }`}>
                    {dwg.sheetNo}
                  </span>
                  <span className="text-[10px] text-[#736E65] font-mono-cad">#{dwg.id}</span>
                </div>
                <div className={`text-xs font-bold leading-snug line-clamp-1 ${
                  isSelected ? 'text-[#1A1A1A]' : 'text-[#4A4742] group-hover:text-[#1A1A1A]'
                }`}>
                  {dwg.title}
                </div>
                <div className="text-[10px] text-[#736E65] mt-1 truncate">
                  {dwg.category}
                </div>
              </button>
            );
          })}
        </div>

        {/* Master Active Drawing Stage & Technical Specifications */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Interactive CAD Canvas (8 Cols) */}
          <div className="lg:col-span-8 space-y-4">
            <InteractiveBlueprintViewer drawing={activeDrawing} />

            {/* Quick Actions underneath Canvas */}
            <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-sm border border-[#D1CEC8] shadow-xs">
              <div className="flex items-center gap-2 text-xs text-[#4A4742]">
                <ShieldCheck className="w-4 h-4 text-[#1A1A1A]" />
                <span className="font-medium">Site Ready Specification • Certified by Er. Umarfarukh Vasan &amp; Er. Sohel Shaikh</span>
              </div>

              <div className="flex items-center gap-2">
                {onSelectDrawingForQuote && (
                  <button
                    onClick={() => onSelectDrawingForQuote(activeDrawing.id)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-sm bg-white hover:bg-[#FAF8F5] border border-[#D1CEC8] hover:border-[#1A1A1A] text-[#1A1A1A] text-xs font-bold uppercase tracking-wider transition-colors shadow-xs"
                  >
                    <FileSpreadsheet className="w-3.5 h-3.5" />
                    Add #{activeDrawing.id} to Quote
                  </button>
                )}
                {onRequestQuote && (
                  <button
                    onClick={onRequestQuote}
                    className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-sm bg-[#1A1A1A] hover:bg-black text-white text-xs font-bold uppercase tracking-wider transition-all shadow-sm"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    Consult Engineers
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Right: Technical Dossier, Deliverables, IS Standards & Checklists (4 Cols) */}
          <div className="lg:col-span-4 space-y-4">
            {/* Sheet Overview Card */}
            <div className="bg-white rounded-sm border border-[#D1CEC8] p-5 shadow-xs relative overflow-hidden">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono-cad text-white bg-[#1A1A1A] px-2 py-0.5 rounded-xs font-bold">
                  {activeDrawing.sheetNo}
                </span>
                <span className="text-xs text-[#736E65] bg-[#FAF8F5] border border-[#D1CEC8] px-2 py-0.5 rounded-xs font-medium">
                  {activeDrawing.category}
                </span>
              </div>

              <h3 className="text-xl font-serif font-bold text-[#1A1A1A] mb-1">
                {activeDrawing.title}
              </h3>
              {activeDrawing.marathiHindiTitle && (
                <p className="text-xs text-[#736E65] font-serif-editorial italic font-medium mb-3">
                  {activeDrawing.marathiHindiTitle}
                </p>
              )}

              <p className="text-xs text-[#4A4742] leading-relaxed mb-4">
                {activeDrawing.description}
              </p>

              <div className="p-3 bg-[#FAF8F5] rounded-sm border border-[#D1CEC8] text-xs space-y-1.5 font-mono-cad">
                <div className="flex justify-between text-[#736E65]">
                  <span>STANDARD SCALE:</span>
                  <span className="text-[#1A1A1A] font-bold">{activeDrawing.scale}</span>
                </div>
                <div className="flex justify-between text-[#736E65]">
                  <span>IS CODE COMPLIANCE:</span>
                  <span className="text-[#1A1A1A] font-bold">{activeDrawing.isCodeRef}</span>
                </div>
              </div>
            </div>

            {/* Key Engineering Parameters */}
            <div className="bg-white rounded-sm border border-[#D1CEC8] p-5 shadow-xs">
              <h4 className="text-xs font-bold text-[#1A1A1A] uppercase tracking-wider mb-3 flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#1A1A1A]" />
                Key Engineering Parameters
              </h4>
              <div className="space-y-2">
                {activeDrawing.keyParameters.map((param, i) => (
                  <div key={i} className="flex flex-col bg-[#FAF8F5] p-2.5 rounded-sm border border-[#D1CEC8]">
                    <span className="text-[11px] text-[#736E65] uppercase tracking-wide">{param.label}</span>
                    <span className="text-xs font-mono-cad font-bold text-[#1A1A1A] mt-0.5">{param.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Package Deliverables Included */}
            <div className="bg-white rounded-sm border border-[#D1CEC8] p-5 shadow-xs">
              <h4 className="text-xs font-bold text-[#1A1A1A] uppercase tracking-wider mb-3 flex items-center gap-2">
                <FileSpreadsheet className="w-4 h-4 text-[#1A1A1A]" />
                Deliverables in this Sheet
              </h4>
              <ul className="space-y-2 text-xs text-[#4A4742]">
                {activeDrawing.deliverables.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#1A1A1A] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Site Quality Checklist */}
            <div className="bg-white rounded-sm border border-[#D1CEC8] p-5 shadow-xs">
              <h4 className="text-xs font-bold text-[#1A1A1A] uppercase tracking-wider mb-3 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#1A1A1A]" />
                Site Execution Checklist
              </h4>
              <ul className="space-y-2 text-xs text-[#4A4742]">
                {activeDrawing.checklist.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#1A1A1A] shrink-0 mt-1.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
