import React, { useState, useEffect } from 'react';
import { DETAIL_DESIGN_DRAWINGS } from '../data/drawingsData';
import { COMPANY_INFO, ENGINEERS } from '../data/companyData';
import { 
  X, 
  CheckCircle2, 
  Send, 
  FileSpreadsheet, 
  Building, 
  Phone, 
  MapPin,
  Sparkles,
  MessageCircle,
  ShieldCheck
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  initialDrawingId?: number;
  initialService?: string;
}

export const QuotationModal: React.FC<Props> = ({ 
  isOpen, 
  onClose, 
  initialDrawingId,
  initialService 
}) => {
  const [clientName, setClientName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [location, setLocation] = useState<string>('Solapur');
  const [plotArea, setPlotArea] = useState<string>('1200 Sq. Ft.');
  const [projectType, setProjectType] = useState<string>('Residential Bungalow (G+1)');
  const [selectedDrawings, setSelectedDrawings] = useState<number[]>([]);
  const [selectAllDrawings, setSelectAllDrawings] = useState<boolean>(true);
  const [includeCivilWork, setIncludeCivilWork] = useState<boolean>(true);
  const [notes, setNotes] = useState<string>('');
  const [submitted, setSubmitted] = useState<boolean>(false);

  useEffect(() => {
    if (selectAllDrawings) {
      setSelectedDrawings(DETAIL_DESIGN_DRAWINGS.map(d => d.id));
    } else if (initialDrawingId) {
      setSelectedDrawings([initialDrawingId]);
    }
  }, [selectAllDrawings, initialDrawingId]);

  if (!isOpen) return null;

  const toggleDrawing = (id: number) => {
    setSelectAllDrawings(false);
    if (selectedDrawings.includes(id)) {
      setSelectedDrawings(selectedDrawings.filter(item => item !== id));
    } else {
      setSelectedDrawings([...selectedDrawings, id]);
    }
  };

  const handleSelectAll = (checked: boolean) => {
    setSelectAllDrawings(checked);
    if (checked) {
      setSelectedDrawings(DETAIL_DESIGN_DRAWINGS.map(d => d.id));
    } else {
      setSelectedDrawings([]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });

    const drawingNames = DETAIL_DESIGN_DRAWINGS
      .filter(d => selectedDrawings.includes(d.id))
      .map(d => `#${d.id} ${d.title}`)
      .join('\n• ');

    const whatsappMsg = `*SKYBUILD CONSTRUCTIONS - PROJECT INQUIRY*
----------------------------------------
*Client Name:* ${clientName || 'Valued Client'}
*Phone:* ${phone || 'Not provided'}
*Plot Location:* ${location}
*Plot / Built-up Size:* ${plotArea}
*Project Type:* ${projectType}
*Civil Construction Execution:* ${includeCivilWork ? 'Yes (Turnkey / Civil)' : 'Drawings Only'}

*Selected Design Drawings (${selectedDrawings.length}/15):*
• ${drawingNames || 'All 15 Detailed Drawings Package'}

*Additional Notes:*
${notes || 'Looking forward to initial site visit & consultation.'}
----------------------------------------
Sent via SkyBuild Constructions Web Portal`;

    window.open(`https://wa.me/919322431931?text=${encodeURIComponent(whatsappMsg)}`, '_blank');
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#1A1A1A]/80 backdrop-blur-sm animate-in fade-in overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-[#FAF8F5] border border-[#D1CEC8] rounded-sm shadow-2xl p-5 sm:p-7 text-[#1A1A1A] max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#D1CEC8]">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#1A1A1A]" />
              <span className="font-serif text-base sm:text-lg font-bold text-[#1A1A1A] tracking-wider">
                GET OFFICIAL DRAWING &amp; CIVIL QUOTE
              </span>
            </div>
            <p className="text-xs text-[#736E65] font-serif-editorial italic mt-0.5">
              Direct consultation with <strong className="text-[#1A1A1A]">Er. Umarfarukh Vasan</strong> &amp; <strong className="text-[#1A1A1A]">Er. Sohel Shaikh</strong>
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-sm text-[#736E65] hover:text-[#1A1A1A] hover:bg-[#EBE7E0] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="text-center py-10 space-y-4">
            <div className="w-14 h-14 rounded-full bg-[#1A1A1A] text-white flex items-center justify-center mx-auto shadow-xs">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-serif font-bold text-[#1A1A1A]">Inquiry Forwarded Successfully!</h3>
            <p className="text-sm text-[#4A4742] max-w-md mx-auto font-serif-editorial italic">
              Your drawing package requirements have been formatted and dispatched to our engineers on WhatsApp. Er. Umarfarukh &amp; Er. Sohel will review and connect with you shortly.
            </p>
            <div className="pt-4 flex justify-center gap-3">
              <button
                onClick={() => { setSubmitted(false); onClose(); }}
                className="px-6 py-2.5 rounded-sm bg-[#1A1A1A] text-white font-bold text-xs uppercase tracking-wider hover:bg-black shadow-xs"
              >
                Close Window
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* 2-Column User Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#1A1A1A] uppercase tracking-wider mb-1.5">
                  Your Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Rahul Patil"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="w-full bg-white border border-[#D1CEC8] rounded-sm px-3.5 py-2 text-xs text-[#1A1A1A] placeholder-[#999] focus:outline-none focus:border-[#1A1A1A] shadow-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1A1A1A] uppercase tracking-wider mb-1.5">
                  Mobile / WhatsApp Number *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. +91 98765 43210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-white border border-[#D1CEC8] rounded-sm px-3.5 py-2 text-xs text-[#1A1A1A] placeholder-[#999] focus:outline-none focus:border-[#1A1A1A] shadow-xs"
                />
              </div>
            </div>

            {/* Location & Dimensions */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#1A1A1A] uppercase tracking-wider mb-1.5">
                  Plot Location (Solapur)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Nai Zindagi, Jule Solapur"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full bg-white border border-[#D1CEC8] rounded-sm px-3.5 py-2 text-xs text-[#1A1A1A] placeholder-[#999] focus:outline-none focus:border-[#1A1A1A] shadow-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1A1A1A] uppercase tracking-wider mb-1.5">
                  Plot Area / Size
                </label>
                <input
                  type="text"
                  placeholder="e.g. 30 × 40 (1200 Sq. Ft.)"
                  value={plotArea}
                  onChange={(e) => setPlotArea(e.target.value)}
                  className="w-full bg-white border border-[#D1CEC8] rounded-sm px-3.5 py-2 text-xs text-[#1A1A1A] placeholder-[#999] focus:outline-none focus:border-[#1A1A1A] shadow-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1A1A1A] uppercase tracking-wider mb-1.5">
                  Project Type
                </label>
                <select
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  className="w-full bg-white border border-[#D1CEC8] rounded-sm px-3.5 py-2 text-xs text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A] shadow-xs"
                >
                  <option value="Residential Bungalow (G+1)">Residential Bungalow (G+1)</option>
                  <option value="Multi-Story Residential (G+2 / G+3)">Multi-Story Residential (G+2 / G+3)</option>
                  <option value="Commercial Complex / Showroom">Commercial Complex / Showroom</option>
                  <option value="Renovation & Remodeling">Renovation &amp; Remodeling</option>
                  <option value="Industrial Shed / Warehouse">Industrial Shed / Warehouse</option>
                </select>
              </div>
            </div>

            {/* Drawing Package Selection (All 15 Items Checklist) */}
            <div className="bg-white rounded-sm border border-[#D1CEC8] p-4 space-y-3 shadow-xs">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-[#1A1A1A] uppercase tracking-wider flex items-center gap-2">
                  <FileSpreadsheet className="w-4 h-4 text-[#1A1A1A]" />
                  Select Required Drawings ({selectedDrawings.length} / 15 Selected)
                </label>
                <label className="text-xs text-[#1A1A1A] font-bold flex items-center gap-1.5 cursor-pointer uppercase tracking-wider">
                  <input
                    type="checkbox"
                    checked={selectAllDrawings}
                    onChange={(e) => handleSelectAll(e.target.checked)}
                    className="w-3.5 h-3.5 rounded-xs text-[#1A1A1A] bg-white border-[#D1CEC8]"
                  />
                  <span>Select Full 15 Package</span>
                </label>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-48 overflow-y-auto p-1 scrollbar-none">
                {DETAIL_DESIGN_DRAWINGS.map((dwg) => {
                  const isChecked = selectedDrawings.includes(dwg.id);
                  return (
                    <div
                      key={dwg.id}
                      onClick={() => toggleDrawing(dwg.id)}
                      className={`p-2 rounded-sm border text-xs cursor-pointer flex items-center gap-2 transition-all ${
                        isChecked
                          ? 'bg-[#FAF8F5] border-[#1A1A1A] text-[#1A1A1A] font-bold shadow-xs'
                          : 'bg-white border-[#EBE7E0] text-[#736E65] hover:text-[#1A1A1A] hover:border-[#D1CEC8]'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => {}}
                        className="w-3.5 h-3.5 rounded-xs text-[#1A1A1A] bg-white border-[#D1CEC8] shrink-0"
                      />
                      <span className="truncate text-[11px]">
                        {dwg.id}. {dwg.title}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Turnkey Civil Execution Option */}
            <div className="p-3 bg-white rounded-sm border border-[#D1CEC8] flex items-center justify-between shadow-xs">
              <label className="flex items-center gap-2.5 cursor-pointer text-xs text-[#1A1A1A]">
                <input
                  type="checkbox"
                  checked={includeCivilWork}
                  onChange={(e) => setIncludeCivilWork(e.target.checked)}
                  className="w-4 h-4 rounded-xs text-[#1A1A1A] bg-white border-[#D1CEC8]"
                />
                <div>
                  <span className="font-bold text-[#1A1A1A]">Include Turnkey Civil Construction &amp; Material</span>
                  <span className="text-[#736E65] block text-[11px]">We provide end-to-end execution with site supervision and quality assurance</span>
                </div>
              </label>
            </div>

            {/* Notes */}
            <div>
              <label className="block text-xs font-bold text-[#1A1A1A] uppercase tracking-wider mb-1.5">
                Specific Customization or Requirements
              </label>
              <textarea
                rows={2}
                placeholder="Mention any specific Vastu preferences, number of bedrooms, budget range, or site constraints..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full bg-white border border-[#D1CEC8] rounded-sm px-3.5 py-2 text-xs text-[#1A1A1A] placeholder-[#999] focus:outline-none focus:border-[#1A1A1A] shadow-xs"
              />
            </div>

            {/* Submit Button */}
            <div className="pt-3 border-t border-[#D1CEC8] flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="text-[11px] text-[#736E65] font-mono-cad flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#1A1A1A]" />
                <span>Zero-commitment initial engineering consultation</span>
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto px-6 py-3 rounded-sm bg-[#1A1A1A] hover:bg-black text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-xs transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Send Quotation Request via WhatsApp</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
