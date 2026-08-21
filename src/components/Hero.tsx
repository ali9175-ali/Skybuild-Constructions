import React from 'react';
import { COMPANY_INFO, ENGINEERS } from '../data/companyData';
import { 
  Building, 
  Compass, 
  ShieldCheck, 
  Award, 
  Handshake, 
  Phone, 
  CreditCard, 
  ChevronRight, 
  MapPin,
  ArrowRight,
  HardHat,
  FileCheck
} from 'lucide-react';

interface Props {
  onOpenCardModal: () => void;
  onOpenQuoteModal: () => void;
}

export const Hero: React.FC<Props> = ({ onOpenCardModal, onOpenQuoteModal }) => {
  return (
    <section className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 overflow-hidden bg-[#F5F2EE] text-[#1A1A1A]">
      {/* Background Architectural Blueprint Grid & Dot Matrix */}
      <div className="absolute inset-0 bg-blueprint-grid opacity-60 pointer-events-none" />
      <div className="absolute top-1/4 right-5 w-96 h-96 bg-[#EBE7E0] rounded-full blur-3xl pointer-events-none opacity-60" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Brand Hero Text & Slogans (7 Cols) */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Top Engineer & Location Tag */}
            <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2 px-3.5 py-1.5 rounded-sm bg-white border border-[#D1CEC8] text-xs text-[#1A1A1A] shadow-xs">
              <span className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-[11px]">
                <HardHat className="w-3.5 h-3.5 text-[#1A1A1A]" /> Er. Umarfarukh Vasan &amp; Er. Sohel Shaikh
              </span>
              <span className="text-[#D1CEC8] hidden sm:inline">•</span>
              <span className="text-[#736E65] flex items-center gap-1 font-mono-cad text-[11px]">
                <MapPin className="w-3 h-3 text-[#1A1A1A]" /> Solapur, Maharashtra
              </span>
            </div>

            {/* Main Brand Title with Editorial Serif Display */}
            <div className="space-y-2">
              <div className="text-[11px] sm:text-xs font-mono-cad tracking-[0.25em] text-[#736E65] uppercase font-bold">
                PRACTICE OF CIVIL ENGINEERING &amp; ARCHITECTURAL DRAWINGS
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold tracking-tight leading-[1.08] text-[#1A1A1A]">
                <span>SKYBUILD</span><br />
                <span className="italic font-normal font-serif-editorial text-[#3D3A35]">CONSTRUCTIONS</span>
              </h1>
              <p className="text-xl sm:text-2xl font-script text-[#736E65] italic">
                &ldquo;The signature of Excellence&rdquo;
              </p>
            </div>

            {/* Slogans from Visiting Card in Editorial Card Container */}
            <div className="p-5 sm:p-6 rounded-sm bg-white border border-[#D1CEC8] shadow-xs space-y-1.5 text-left relative">
              <div className="text-[10px] font-mono-cad font-bold text-[#736E65] tracking-[0.2em] uppercase">
                {COMPANY_INFO.bannerHeading}
              </div>
              <div className="text-lg sm:text-xl font-serif-editorial italic text-[#1A1A1A]">
                &ldquo;{COMPANY_INFO.bannerSub}&rdquo;
              </div>
              <p className="text-xs sm:text-sm text-[#4A4742] pt-1 leading-relaxed">
                Comprehensive engineering suite delivering <strong className="text-[#1A1A1A] font-semibold">15 Detail Design Drawings</strong>, Municipal Sanctions, Structural RCC Design, Turnkey Civil Work, and Rigorous Site Supervision in Solapur.
              </p>
            </div>

            {/* Call to Actions (Editorial High Contrast) */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-2">
              <a
                href="#drawings-suite"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-sm bg-[#1A1A1A] hover:bg-black text-white font-bold text-xs uppercase tracking-widest shadow-sm transition-all transform active:scale-95"
              >
                <Compass className="w-4 h-4 text-white" />
                Explore 15 Detail Drawings
                <ArrowRight className="w-4 h-4 text-white" />
              </a>

              <button
                onClick={onOpenCardModal}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-sm bg-white hover:bg-[#FAF8F5] border border-[#D1CEC8] hover:border-[#1A1A1A] text-[#1A1A1A] text-xs font-bold uppercase tracking-wider transition-all shadow-xs"
              >
                <CreditCard className="w-4 h-4 text-[#1A1A1A]" />
                View Official Visiting Card
              </button>
            </div>

            {/* Stats Badges (Editorial Paper Blocks) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-4 border-t border-[#D1CEC8]">
              {COMPANY_INFO.stats.map((stat, i) => (
                <div key={i} className="text-left bg-white p-3 rounded-sm border border-[#D1CEC8] shadow-xs">
                  <div className="text-xl font-serif font-bold text-[#1A1A1A]">{stat.value}</div>
                  <div className="text-[10px] text-[#736E65] font-mono-cad uppercase tracking-wider leading-tight mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Interactive Digital Visiting Card Preview (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col items-center">
            {/* Card Widget Box */}
            <div className="w-full max-w-md bg-white rounded-sm border border-[#D1CEC8] shadow-md p-5 sm:p-6 relative overflow-hidden group">
              {/* Header Stamp */}
              <div className="flex items-center justify-between pb-3 border-b border-[#D1CEC8]">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#1A1A1A]" />
                  <span className="text-[10px] font-mono-cad text-[#1A1A1A] font-bold tracking-widest uppercase">
                    OFFICIAL VISITING CARD
                  </span>
                </div>
                <button
                  onClick={onOpenCardModal}
                  className="text-xs text-[#736E65] hover:text-[#1A1A1A] font-semibold flex items-center gap-1 transition-colors uppercase tracking-wider text-[11px]"
                >
                  <span>Open 3D Card</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Card Mini Preview Body */}
              <div 
                onClick={onOpenCardModal}
                className="my-4 p-5 rounded-sm bg-[#FAF8F5] text-[#1A1A1A] border border-[#D1CEC8] cursor-pointer hover:border-[#1A1A1A] transition-all relative overflow-hidden shadow-xs"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div className="font-serif text-lg font-bold tracking-tight text-[#1A1A1A]">
                      SKYBUILD
                    </div>
                    <div className="text-[9px] font-mono-cad tracking-[0.2em] text-[#736E65] font-bold uppercase">
                      CONSTRUCTIONS
                    </div>
                    <div className="text-[11px] font-script italic text-[#736E65] mt-0.5">
                      The signature of Excellence
                    </div>
                  </div>

                  <div className="w-10 h-10 rounded-sm bg-[#1A1A1A] flex items-center justify-center text-white">
                    <Building className="w-5 h-5" />
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-[#D1CEC8] space-y-1.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#1A1A1A]">
                    <HardHat className="w-3.5 h-3.5 text-[#1A1A1A]" />
                    <span>Er. UMARFARUKH VASAN</span>
                    <span className="text-[9px] text-[#736E65] font-mono-cad ml-auto">CIVIL ENG.</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#1A1A1A]">
                    <HardHat className="w-3.5 h-3.5 text-[#1A1A1A]" />
                    <span>Er. SOHEL SHAIKH</span>
                    <span className="text-[9px] text-[#736E65] font-mono-cad ml-auto">CIVIL ENG.</span>
                  </div>
                </div>

                <div className="mt-3 pt-2.5 border-t border-[#D1CEC8] text-[10px] font-mono-cad text-[#4A4742] flex flex-wrap items-center justify-between gap-1">
                  <span>📞 +91 90219 91150 / +91 9322431931</span>
                  <span>📍 Solapur</span>
                </div>
              </div>

              {/* 3 Core Pillars List */}
              <div className="space-y-2 mt-2">
                {COMPANY_INFO.pillars.map((pillar, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 p-2.5 rounded-sm bg-[#FAF8F5] border border-[#D1CEC8] text-xs">
                    {idx === 0 && <ShieldCheck className="w-4 h-4 text-[#1A1A1A] shrink-0" />}
                    {idx === 1 && <Award className="w-4 h-4 text-[#1A1A1A] shrink-0" />}
                    {idx === 2 && <Handshake className="w-4 h-4 text-[#1A1A1A] shrink-0" />}
                    <div>
                      <span className="font-bold text-[#1A1A1A] tracking-wide">{pillar.title}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Direct Booking Call Buttons */}
              <div className="mt-4 pt-3 border-t border-[#D1CEC8] flex items-center justify-between gap-2">
                <a
                  href="tel:+919322431931"
                  className="flex-1 py-2 px-3 rounded-sm bg-white hover:bg-[#F5F2EE] text-xs font-mono-cad font-medium text-center text-[#1A1A1A] border border-[#D1CEC8] flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Phone className="w-3 h-3 text-[#1A1A1A]" />
                  Er. Umarfarukh
                </a>
                <a
                  href="tel:+919021991150"
                  className="flex-1 py-2 px-3 rounded-sm bg-white hover:bg-[#F5F2EE] text-xs font-mono-cad font-medium text-center text-[#1A1A1A] border border-[#D1CEC8] flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Phone className="w-3 h-3 text-[#1A1A1A]" />
                  Er. Sohel
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
