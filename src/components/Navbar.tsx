import React, { useState, useEffect } from 'react';
import { COMPANY_INFO, ENGINEERS } from '../data/companyData';
import { 
  Building, 
  Phone, 
  Compass, 
  Calculator, 
  CreditCard, 
  Menu, 
  X, 
  MessageCircle, 
  HardHat,
  Award
} from 'lucide-react';

interface Props {
  onOpenCardModal: () => void;
  onOpenQuoteModal: () => void;
}

export const Navbar: React.FC<Props> = ({ onOpenCardModal, onOpenQuoteModal }) => {
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
      isScrolled 
        ? 'bg-[#F5F2EE]/95 backdrop-blur-md border-b border-[#D1CEC8] shadow-sm py-2.5' 
        : 'bg-[#F5F2EE]/80 backdrop-blur-xs border-b border-[#D1CEC8]/60 py-3.5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo & Editorial Masthead */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-sm bg-[#1A1A1A] border border-[#1A1A1A] flex items-center justify-center shadow-sm group-hover:scale-102 transition-transform">
              <Building className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="font-serif text-lg sm:text-xl font-bold tracking-tight text-[#1A1A1A] flex items-center gap-1.5">
                <span>SKYBUILD</span>
                <span className="text-[10px] font-mono-cad font-bold text-white px-1.5 py-0.5 rounded-xs bg-[#1A1A1A] tracking-widest uppercase">
                  CONSTRUCTIONS
                </span>
              </div>
              <div className="text-[11px] font-script italic text-[#736E65]">
                The signature of Excellence • Solapur
              </div>
            </div>
          </a>

          {/* Desktop Navigation Links (Editorial Style) */}
          <nav className="hidden lg:flex items-center gap-7 text-xs font-semibold text-[#1A1A1A] tracking-wider uppercase">
            <a href="#drawings-suite" className="hover:text-black transition-colors flex items-center gap-1.5 group">
              <Compass className="w-3.5 h-3.5 text-[#736E65] group-hover:text-black" />
              <span>15 Detail Drawings</span>
            </a>
            <a href="#services" className="hover:text-black transition-colors flex items-center gap-1.5 group">
              <HardHat className="w-3.5 h-3.5 text-[#736E65] group-hover:text-black" />
              <span>Services</span>
            </a>
            <a href="#calculator" className="hover:text-black transition-colors flex items-center gap-1.5 group">
              <Calculator className="w-3.5 h-3.5 text-[#736E65] group-hover:text-black" />
              <span>Cost Estimator</span>
            </a>
            <a href="#engineers" className="hover:text-black transition-colors">
              Engineers
            </a>
            <button
              onClick={onOpenCardModal}
              className="hover:text-black transition-colors flex items-center gap-1.5 text-[#1A1A1A]"
            >
              <CreditCard className="w-3.5 h-3.5 text-[#736E65]" />
              <span>Visiting Card</span>
            </button>
          </nav>

          {/* Contact & CTA Buttons */}
          <div className="hidden sm:flex items-center gap-2.5">
            {/* Quick Call Direct Link for Er. Sohel & Er. Umarfarukh */}
            <a
              href="tel:+919021991150"
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-sm bg-white hover:bg-[#FAF8F5] border border-[#D1CEC8] text-[#1A1A1A] text-xs font-mono-cad font-medium transition-colors shadow-xs"
              title="Call Er. Sohel Shaikh"
            >
              <Phone className="w-3 h-3 text-[#1A1A1A]" />
              <span>+91 90219 91150</span>
            </a>
            <a
              href="tel:+919322431931"
              className="hidden xl:flex items-center gap-1.5 px-2.5 py-1.5 rounded-sm bg-white hover:bg-[#FAF8F5] border border-[#D1CEC8] text-[#1A1A1A] text-xs font-mono-cad font-medium transition-colors shadow-xs"
              title="Call Er. Umarfarukh Vasan"
            >
              <Phone className="w-3 h-3 text-[#1A1A1A]" />
              <span>+91 9322431931</span>
            </a>

            <button
              onClick={onOpenQuoteModal}
              className="flex items-center gap-1.5 px-4 py-1.5 rounded-sm bg-[#1A1A1A] hover:bg-black text-white font-bold text-xs uppercase tracking-wider shadow-sm transition-all active:scale-95"
            >
              <MessageCircle className="w-3.5 h-3.5 text-white" />
              <span>Get Quotation</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={onOpenCardModal}
              className="p-2 rounded-sm bg-white border border-[#D1CEC8] text-[#1A1A1A]"
              title="View Visiting Card"
            >
              <CreditCard className="w-4 h-4" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-sm bg-white border border-[#D1CEC8] text-[#1A1A1A]"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer (Editorial Parchment) */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-3 p-4 bg-[#FAF8F5] border border-[#D1CEC8] rounded-md shadow-xl space-y-3">
            <div className="grid grid-cols-2 gap-2 text-xs font-medium">
              <a
                href="#drawings-suite"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2.5 rounded-sm bg-white border border-[#D1CEC8] text-[#1A1A1A] hover:bg-[#F5F2EE] flex items-center gap-2"
              >
                <Compass className="w-4 h-4 text-[#1A1A1A]" />
                <span>15 Drawings</span>
              </a>
              <a
                href="#services"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2.5 rounded-sm bg-white border border-[#D1CEC8] text-[#1A1A1A] hover:bg-[#F5F2EE] flex items-center gap-2"
              >
                <HardHat className="w-4 h-4 text-[#1A1A1A]" />
                <span>Services</span>
              </a>
              <a
                href="#calculator"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2.5 rounded-sm bg-white border border-[#D1CEC8] text-[#1A1A1A] hover:bg-[#F5F2EE] flex items-center gap-2"
              >
                <Calculator className="w-4 h-4 text-[#1A1A1A]" />
                <span>Cost Estimator</span>
              </a>
              <a
                href="#engineers"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2.5 rounded-sm bg-white border border-[#D1CEC8] text-[#1A1A1A] hover:bg-[#F5F2EE] flex items-center gap-2"
              >
                <Award className="w-4 h-4 text-[#1A1A1A]" />
                <span>Engineers</span>
              </a>
            </div>

            <div className="pt-2 border-t border-[#D1CEC8] space-y-2">
              <div className="text-[11px] text-[#736E65] font-mono-cad uppercase tracking-wider">Direct Call Engineers:</div>
              <div className="grid grid-cols-2 gap-2">
                <a
                  href="tel:+919322431931"
                  className="p-2 rounded-sm bg-white text-[11px] text-center font-mono-cad text-[#1A1A1A] border border-[#D1CEC8]"
                >
                  Er. Umarfarukh<br /><strong>+91 9322431931</strong>
                </a>
                <a
                  href="tel:+919021991150"
                  className="p-2 rounded-sm bg-white text-[11px] text-center font-mono-cad text-[#1A1A1A] border border-[#D1CEC8]"
                >
                  Er. Sohel Shaikh<br /><strong>+91 90219 91150</strong>
                </a>
              </div>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenQuoteModal();
                }}
                className="w-full py-2.5 rounded-sm bg-[#1A1A1A] text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm"
              >
                <MessageCircle className="w-4 h-4" />
                Request 15 Drawings / Construction Quote
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
