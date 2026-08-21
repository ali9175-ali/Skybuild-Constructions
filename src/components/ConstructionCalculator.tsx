import React, { useState } from 'react';
import { COMPANY_INFO } from '../data/companyData';
import { 
  Calculator, 
  Layers, 
  Building2, 
  FileText, 
  CheckCircle2, 
  Download, 
  MessageCircle, 
  Sparkles, 
  HardHat,
  HelpCircle
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const ConstructionCalculator: React.FC = () => {
  const [areaSqFt, setAreaSqFt] = useState<number>(1500);
  const [floors, setFloors] = useState<number>(2); // G+1 = 2 floors
  const [qualityTier, setQualityTier] = useState<'standard' | 'premium' | 'luxury'>('premium');
  const [includeFullDrawings, setIncludeFullDrawings] = useState<boolean>(true);
  const [includeSupervision, setIncludeSupervision] = useState<boolean>(true);

  // Rate calculations based on current Solapur market & IS engineering standards
  const tierRates = {
    standard: {
      label: 'Standard Basic Quality',
      ratePerSqFt: 1550,
      cementGrade: 'PPC 43 / 53 Grade',
      steelGrade: 'Fe-500 TMT Rebars',
      flooring: 'Vitrified Tiles (2\' × 2\')',
      paint: 'Apex Exterior + Tractor Emulsion'
    },
    premium: {
      label: 'Premium Quality (Recommended)',
      ratePerSqFt: 1850,
      cementGrade: 'Ultratech 53 Grade OPC/PPC',
      steelGrade: 'Tata Tiscon / JSW Fe-550D TMT',
      flooring: 'Large Format Glazed Vitrified (4\' × 2\')',
      paint: 'Apex Ultima + Royale Luxury Emulsion'
    },
    luxury: {
      label: 'Ultra Luxury & Designer Finish',
      ratePerSqFt: 2350,
      cementGrade: 'Ready Mix Concrete (RMC) M25/M30',
      steelGrade: 'Primary Steel Fe-550D Corrosion Resistant',
      flooring: 'Italian Marble / 800×1600 GVT Tiles',
      paint: 'PU Finish / Texture / Designer Facade'
    }
  };

  const totalBuiltUpArea = areaSqFt * (floors === 1 ? 1 : floors === 2 ? 1.85 : 2.7);
  const baseCivilCost = totalBuiltUpArea * tierRates[qualityTier].ratePerSqFt;
  
  // 15 Detail Design Drawings package (typically ₹25 - ₹35 per sq ft or fixed package)
  const drawingsCost = includeFullDrawings ? Math.round(totalBuiltUpArea * 25) : 0;
  const supervisionCost = includeSupervision ? Math.round(baseCivilCost * 0.04) : 0;
  const grandTotalCost = baseCivilCost + drawingsCost;

  // Material estimations per standard Civil thumb rules
  const cementBags = Math.round(totalBuiltUpArea * 0.42);
  const steelKg = Math.round(totalBuiltUpArea * 3.85);
  const sandBrass = Math.round((totalBuiltUpArea * 1.8) / 100);
  const aggregateBrass = Math.round((totalBuiltUpArea * 1.35) / 100);
  const bricksCount = Math.round(totalBuiltUpArea * 8.5);

  const formatINR = (val: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(val);
  };

  const handleShareWhatsApp = () => {
    confetti({
      particleCount: 70,
      spread: 60,
      origin: { y: 0.7 }
    });

    const msg = `*SKYBUILD CONSTRUCTIONS - ESTIMATION ENQUIRY*
----------------------------------
*Plot / Built-up Area:* ${areaSqFt} Sq. Ft.
*Floors:* ${floors === 1 ? 'Ground Only' : floors === 2 ? 'G+1 Residence' : 'G+2 Complex'}
*Quality Tier:* ${tierRates[qualityTier].label}
*15 Detail Drawings Package:* ${includeFullDrawings ? 'Yes Included' : 'No'}
*Estimated Total Budget:* ${formatINR(grandTotalCost)}
----------------------------------
*Material Estimates:*
• Cement: ~${cementBags} Bags
• Steel: ~${steelKg} Kg (Fe-550D)
• Bricks: ~${bricksCount} Units
----------------------------------
Please schedule a site visit in Solapur for official measurement.`;

    window.open(`https://wa.me/919322431931?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <section id="calculator" className="py-16 sm:py-24 bg-[#FAF8F5] text-[#1A1A1A] relative border-b border-[#D1CEC8]">
      <div className="absolute inset-0 bg-editorial-dot opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-white border border-[#D1CEC8] text-[#1A1A1A] text-[10px] font-mono-cad font-bold uppercase tracking-[0.2em] mb-3 shadow-xs">
            <Calculator className="w-3.5 h-3.5 text-[#1A1A1A]" />
            Engineering Cost &amp; Material Estimator
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#1A1A1A] tracking-tight">
            CIVIL ESTIMATION &amp; DRAWINGS CALCULATOR
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#4A4742] font-serif-editorial italic">
            Get instant transparent calculations for your residential or commercial project in Solapur.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Input Controls (6 Cols) */}
          <div className="lg:col-span-6 bg-white rounded-sm border border-[#D1CEC8] p-6 space-y-6 shadow-xs">
            <h3 className="text-lg font-serif font-bold text-[#1A1A1A] border-b border-[#EBE7E0] pb-3 flex items-center gap-2">
              <Building2 className="w-5 h-5 text-[#1A1A1A]" />
              Project Parameters
            </h3>

            {/* Built up Area Slider */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-bold text-[#1A1A1A] uppercase tracking-wider">
                  Plot / Ground Footprint Area (Sq. Ft.)
                </label>
                <span className="font-mono-cad text-sm font-bold text-white bg-[#1A1A1A] px-2 py-0.5 rounded-xs">
                  {areaSqFt} SQ. FT.
                </span>
              </div>
              <input
                type="range"
                min={400}
                max={5000}
                step={50}
                value={areaSqFt}
                onChange={(e) => setAreaSqFt(Number(e.target.value))}
                className="w-full h-2 bg-[#EBE7E0] rounded-sm appearance-none cursor-pointer accent-[#1A1A1A]"
              />
              <div className="flex justify-between text-[10px] font-mono-cad text-[#736E65] mt-1">
                <span>400 Sq. Ft.</span>
                <span>2500 Sq. Ft.</span>
                <span>5000 Sq. Ft.</span>
              </div>
            </div>

            {/* Number of Floors */}
            <div>
              <label className="text-xs font-bold text-[#1A1A1A] uppercase tracking-wider block mb-2">
                Building Structure / Floors
              </label>
              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { value: 1, label: 'Ground Only' },
                  { value: 2, label: 'G + 1 Floor' },
                  { value: 3, label: 'G + 2 Floors' }
                ].map((item) => (
                  <button
                    key={item.value}
                    onClick={() => setFloors(item.value)}
                    className={`py-2 px-3 rounded-sm text-xs uppercase tracking-wider border transition-all ${
                      floors === item.value
                        ? 'bg-[#1A1A1A] text-white border-[#1A1A1A] font-bold shadow-xs'
                        : 'bg-[#FAF8F5] text-[#4A4742] border-[#D1CEC8] hover:border-[#1A1A1A] font-medium'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Quality Tier Selector */}
            <div>
              <label className="text-xs font-bold text-[#1A1A1A] uppercase tracking-wider block mb-2">
                Construction Quality &amp; Material Grade
              </label>
              <div className="space-y-2.5">
                {(['standard', 'premium', 'luxury'] as const).map((tierKey) => {
                  const t = tierRates[tierKey];
                  const isSelected = qualityTier === tierKey;
                  return (
                    <div
                      key={tierKey}
                      onClick={() => setQualityTier(tierKey)}
                      className={`p-3.5 rounded-sm border cursor-pointer transition-all ${
                        isSelected
                          ? 'bg-[#FAF8F5] border-2 border-[#1A1A1A] shadow-xs'
                          : 'bg-white border-[#D1CEC8] hover:border-[#736E65]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className={`text-xs font-bold ${isSelected ? 'text-[#1A1A1A]' : 'text-[#4A4742]'}`}>
                          {t.label}
                        </span>
                        <span className="text-xs font-mono-cad font-bold text-[#1A1A1A]">
                          ₹{t.ratePerSqFt} / Sq.Ft.
                        </span>
                      </div>
                      <div className="text-[11px] text-[#736E65] mt-1 flex flex-wrap gap-x-3 gap-y-0.5">
                        <span>• {t.steelGrade}</span>
                        <span>• {t.cementGrade}</span>
                        <span>• {t.flooring}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Checkbox add-ons */}
            <div className="pt-3 border-t border-[#EBE7E0] space-y-3">
              <label className="flex items-center gap-3 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={includeFullDrawings}
                  onChange={(e) => setIncludeFullDrawings(e.target.checked)}
                  className="w-4 h-4 rounded-xs text-[#1A1A1A] focus:ring-[#1A1A1A] bg-white border-[#D1CEC8]"
                />
                <div className="text-xs">
                  <span className="font-bold text-[#1A1A1A]">Include 15 Detail Design Drawings Package</span>
                  <span className="text-[#736E65] block text-[11px]">Includes all 15 CAD sheets, structural vetting &amp; municipal sanction sets</span>
                </div>
              </label>
            </div>
          </div>

          {/* Right: Calculated Summary & Material Quantities (6 Cols) */}
          <div className="lg:col-span-6 space-y-6">
            {/* Main Total Cost Card (Editorial Dark Slate Block) */}
            <div className="bg-[#1A1A1A] text-white rounded-sm border border-[#1A1A1A] p-6 relative overflow-hidden shadow-md">
              <div className="text-xs font-mono-cad text-[#D1CEC8] uppercase tracking-widest">
                ESTIMATED CIVIL BUDGET
              </div>
              <div className="text-3xl sm:text-4xl font-serif font-bold text-white my-2">
                {formatINR(grandTotalCost)}
              </div>
              <div className="text-xs text-[#D1CEC8]">
                Total Built-up Area: <strong className="text-white font-mono-cad">{Math.round(totalBuiltUpArea)} Sq. Ft.</strong>
              </div>

              {/* Breakdown */}
              <div className="mt-4 pt-4 border-t border-white/15 space-y-2 text-xs font-mono-cad">
                <div className="flex justify-between text-[#D1CEC8]">
                  <span>Civil Construction ({tierRates[qualityTier].label}):</span>
                  <span className="text-white font-bold">{formatINR(baseCivilCost)}</span>
                </div>
                {includeFullDrawings && (
                  <div className="flex justify-between text-[#D1CEC8]">
                    <span>15 Detailed Design Drawings Package:</span>
                    <span className="text-white font-bold">{formatINR(drawingsCost)}</span>
                  </div>
                )}
              </div>

              {/* WhatsApp & Call Buttons */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  onClick={handleShareWhatsApp}
                  className="py-3 px-4 rounded-sm bg-white hover:bg-[#FAF8F5] text-[#1A1A1A] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-xs transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Send Quote WhatsApp
                </button>
                <a
                  href="tel:+919322431931"
                  className="py-3 px-4 rounded-sm bg-[#333] hover:bg-[#444] text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 border border-white/20 transition-colors"
                >
                  <HardHat className="w-4 h-4" />
                  Call Er. Umarfarukh
                </a>
              </div>
            </div>

            {/* Estimated Material Quantities Breakdown Card */}
            <div className="bg-white rounded-sm border border-[#D1CEC8] p-6 shadow-xs">
              <h4 className="text-xs font-bold text-[#1A1A1A] uppercase tracking-wider mb-4 flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#1A1A1A]" />
                Approximate Material Requirement (IS Thumb Rules)
              </h4>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div className="bg-[#FAF8F5] p-3 rounded-sm border border-[#D1CEC8]">
                  <div className="text-[10px] text-[#736E65] uppercase font-mono-cad">Cement (53G)</div>
                  <div className="text-base font-serif font-bold text-[#1A1A1A] mt-1">{cementBags}</div>
                  <div className="text-[10px] text-[#736E65]">Bags (50 kg each)</div>
                </div>

                <div className="bg-[#FAF8F5] p-3 rounded-sm border border-[#D1CEC8]">
                  <div className="text-[10px] text-[#736E65] uppercase font-mono-cad">TMT Rebars</div>
                  <div className="text-base font-serif font-bold text-[#1A1A1A] mt-1">~{steelKg}</div>
                  <div className="text-[10px] text-[#736E65]">Kilograms (Fe-550D)</div>
                </div>

                <div className="bg-[#FAF8F5] p-3 rounded-sm border border-[#D1CEC8]">
                  <div className="text-[10px] text-[#736E65] uppercase font-mono-cad">Bricks / Blocks</div>
                  <div className="text-base font-serif font-bold text-[#1A1A1A] mt-1">~{bricksCount}</div>
                  <div className="text-[10px] text-[#736E65]">Units</div>
                </div>

                <div className="bg-[#FAF8F5] p-3 rounded-sm border border-[#D1CEC8]">
                  <div className="text-[10px] text-[#736E65] uppercase font-mono-cad">River / M-Sand</div>
                  <div className="text-base font-serif font-bold text-[#1A1A1A] mt-1">~{sandBrass}</div>
                  <div className="text-[10px] text-[#736E65]">Brass (approx)</div>
                </div>

                <div className="bg-[#FAF8F5] p-3 rounded-sm border border-[#D1CEC8]">
                  <div className="text-[10px] text-[#736E65] uppercase font-mono-cad">Aggregates (20mm)</div>
                  <div className="text-base font-serif font-bold text-[#1A1A1A] mt-1">~{aggregateBrass}</div>
                  <div className="text-[10px] text-[#736E65]">Brass (approx)</div>
                </div>

                <div className="bg-[#FAF8F5] p-3 rounded-sm border border-[#D1CEC8]">
                  <div className="text-[10px] text-[#736E65] uppercase font-mono-cad">Drawing Sheets</div>
                  <div className="text-base font-serif font-bold text-[#1A1A1A] mt-1">15</div>
                  <div className="text-[10px] text-[#736E65]">Detailed CAD Sets</div>
                </div>
              </div>

              <p className="text-[10px] text-[#736E65] mt-4 leading-normal font-serif-editorial italic">
                * Note: Exact quantities depend on structural soil test reports, foundation depth, and architectural customization. Contact our engineering desk in Solapur for a signed BOQ.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
