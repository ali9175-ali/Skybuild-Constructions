import React from 'react';
import { COMPANY_INFO, SERVICES } from '../data/companyData';
import { DETAIL_DESIGN_DRAWINGS } from '../data/drawingsData';
import { 
  Building, 
  MapPin, 
  ShieldCheck, 
  Award, 
  Handshake, 
  CreditCard,
  ChevronUp
} from 'lucide-react';

interface Props {
  onOpenCardModal: () => void;
  onOpenQuoteModal: () => void;
}

export const Footer: React.FC<Props> = ({ onOpenCardModal }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#FAF8F5] text-[#1A1A1A] relative border-t border-[#D1CEC8]">
      {/* 1. Monochromatic Top Architectural Credo Ribbon */}
      <div className="bg-[#1A1A1A] text-white py-3.5 px-4 shadow-sm border-b border-[#1A1A1A]">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-around gap-4 text-xs font-mono-cad font-bold uppercase tracking-[0.18em]">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-white" />
            <span>SAFETY IN EVERY STEP</span>
          </div>
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-white" />
            <span>QUALITY IN EVERY DETAIL</span>
          </div>
          <div className="flex items-center gap-2">
            <Handshake className="w-4 h-4 text-white" />
            <span>TRUST IN EVERY PROJECT</span>
          </div>
        </div>
      </div>

      {/* 2. Main Footer Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
          {/* Brand & Slogan (4 Cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-sm bg-[#1A1A1A] flex items-center justify-center text-white shadow-xs">
                <Building className="w-5 h-5" />
              </div>
              <div>
                <div className="font-serif text-xl font-bold text-[#1A1A1A] tracking-tight">
                  SKYBUILD CONSTRUCTIONS
                </div>
                <div className="text-xs font-serif-editorial italic text-[#736E65]">
                  The signature of Excellence
                </div>
              </div>
            </div>

            <div className="bg-white p-4 rounded-sm border border-[#D1CEC8] space-y-1 shadow-xs">
              <div className="text-[11px] font-mono-cad text-[#1A1A1A] uppercase font-bold tracking-wider">
                BUILDING BETTER TOMORROWS
              </div>
              <div className="text-sm font-serif-editorial italic text-[#4A4742]">
                &ldquo;Brick by Brick, Dream by Dream&rdquo;
              </div>
            </div>

            <p className="text-xs text-[#4A4742] leading-relaxed">
              Solapur&apos;s premier civil engineering consultancy specializing in 15 detail design drawings, municipal sanction approvals, structural load optimization, and turnkey quality construction.
            </p>

            <button
              onClick={onOpenCardModal}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-sm bg-white hover:bg-[#FAF8F5] border border-[#D1CEC8] hover:border-[#1A1A1A] text-xs font-bold uppercase tracking-wider text-[#1A1A1A] transition-colors shadow-xs"
            >
              <CreditCard className="w-3.5 h-3.5" />
              View Digital Visiting Card
            </button>
          </div>

          {/* 15 Detail Design Drawings Quick Links (3 Cols) */}
          <div className="lg:col-span-3 space-y-3">
            <div className="text-xs font-mono-cad text-[#1A1A1A] font-bold uppercase tracking-widest pb-1 border-b border-[#D1CEC8]">
              15 DETAIL DRAWINGS
            </div>
            <ul className="space-y-1.5 text-xs text-[#4A4742]">
              {DETAIL_DESIGN_DRAWINGS.slice(0, 8).map((d) => (
                <li key={d.id}>
                  <a href="#drawings-suite" className="hover:text-[#1A1A1A] hover:underline transition-colors flex items-center gap-1.5">
                    <span className="text-[10px] font-mono-cad text-[#736E65]">#{d.id}</span>
                    <span>{d.title}</span>
                  </a>
                </li>
              ))}
              <li>
                <a href="#drawings-suite" className="text-[#1A1A1A] hover:underline text-[11px] font-bold uppercase tracking-wider block pt-1">
                  + View all 15 CAD sheets →
                </a>
              </li>
            </ul>
          </div>

          {/* Services & Standards (2 Cols) */}
          <div className="lg:col-span-2 space-y-3">
            <div className="text-xs font-mono-cad text-[#1A1A1A] font-bold uppercase tracking-widest pb-1 border-b border-[#D1CEC8]">
              OUR SERVICES
            </div>
            <ul className="space-y-1.5 text-xs text-[#4A4742]">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <a href="#services" className="hover:text-[#1A1A1A] hover:underline transition-colors">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>

            <div className="pt-2 text-[11px] font-mono-cad text-[#736E65] space-y-0.5">
              <div>• IS 962 Drawing Code</div>
              <div>• IS 456 RCC Standard</div>
              <div>• NBC 2016 Guidelines</div>
            </div>
          </div>

          {/* Contact & Engineers (3 Cols) */}
          <div className="lg:col-span-3 space-y-3">
            <div className="text-xs font-mono-cad text-[#1A1A1A] font-bold uppercase tracking-widest pb-1 border-b border-[#D1CEC8]">
              CONTACT ENGINEERS
            </div>
            
            <div className="space-y-2 text-xs">
              <div className="p-2.5 rounded-sm bg-white border border-[#D1CEC8] shadow-xs">
                <div className="text-[#1A1A1A] font-bold">Er. UMARFARUKH VASAN</div>
                <div className="text-[10px] text-[#736E65] font-mono-cad">Civil Engineer</div>
                <a href="tel:+919322431931" className="text-[#1A1A1A] font-mono-cad font-bold text-[11px] hover:underline block mt-0.5">
                  📞 +91 9322431931
                </a>
              </div>

              <div className="p-2.5 rounded-sm bg-white border border-[#D1CEC8] shadow-xs">
                <div className="text-[#1A1A1A] font-bold">Er. SOHEL SHAIKH</div>
                <div className="text-[10px] text-[#736E65] font-mono-cad">Civil Engineer</div>
                <a href="tel:+919021991150" className="text-[#1A1A1A] font-mono-cad font-bold text-[11px] hover:underline block mt-0.5">
                  📞 +91 90219 91150
                </a>
              </div>

              <div className="flex items-start gap-2 text-[11px] text-[#4A4742] pt-1">
                <MapPin className="w-4 h-4 text-[#1A1A1A] shrink-0 mt-0.5" />
                <span>Shobha Devi nagar, Plot No. 67/A, Nai Zindagi, Solapur</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="mt-12 pt-6 border-t border-[#D1CEC8] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#736E65]">
          <div>
            © {new Date().getFullYear()} <strong className="text-[#1A1A1A]">SKYBUILD CONSTRUCTIONS</strong>. All Rights Reserved. Solapur, Maharashtra.
          </div>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-[#1A1A1A] hover:underline transition-colors font-medium"
          >
            <span>Back to top</span>
            <ChevronUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};

