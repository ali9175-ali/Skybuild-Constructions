import React, { useState } from 'react';
import { COMPANY_INFO, ENGINEERS } from '../data/companyData';
import { 
  X, 
  RotateCw, 
  Phone, 
  MapPin, 
  Share2, 
  Download, 
  ShieldCheck, 
  Award, 
  Handshake, 
  Compass, 
  HardHat, 
  Building, 
  Users, 
  CheckCircle,
  ExternalLink,
  MessageCircle
} from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const VisitingCardModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleDownloadVCard = () => {
    const vCardData = `BEGIN:VCARD
VERSION:3.0
FN:SkyBuild Constructions (Er. Umarfarukh & Er. Sohel)
ORG:SkyBuild Constructions
TITLE:Civil Engineers & Architectural Planning
TEL;TYPE=WORK,VOICE:+919322431931
TEL;TYPE=CELL,VOICE:+919021991150
ADR;TYPE=WORK:;;Plot No. 67/A, Nai Zindagi, Shobha Devi nagar;Solapur;Maharashtra;413006;India
NOTE:15 Detail Design Drawings, Turnkey Civil Work, Renovation, Supervision
END:VCARD`;

    const blob = new Blob([vCardData], { type: 'text/vcard;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'SkyBuild_Constructions_Solapur.vcf');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'SKYBUILD CONSTRUCTIONS - Solapur',
          text: 'Er. Umarfarukh Vasan & Er. Sohel Shaikh | Civil Engineers & 15 Detailed Design Drawings',
          url: window.location.href,
        });
      } catch {
        // Ignored
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A1A1A]/80 backdrop-blur-sm animate-in fade-in">
      <div className="relative w-full max-w-2xl bg-[#FAF8F5] border border-[#D1CEC8] rounded-sm shadow-2xl p-4 sm:p-6 text-[#1A1A1A] overflow-hidden">
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#D1CEC8]">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#1A1A1A]" />
            <span className="font-serif text-sm sm:text-base font-bold text-[#1A1A1A] tracking-wider">
              OFFICIAL DIGITAL VISITING CARD
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-sm text-[#736E65] hover:text-[#1A1A1A] hover:bg-[#EBE7E0] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 3D Card Container */}
        <div className="perspective-1000 my-4 flex justify-center">
          <div 
            className={`relative w-full max-w-[560px] h-[310px] sm:h-[330px] rounded-sm transition-transform duration-700 transform-style-3d cursor-pointer shadow-md ${
              isFlipped ? 'rotate-y-180' : ''
            }`}
            onClick={() => setIsFlipped(!isFlipped)}
            style={{ transformStyle: 'preserve-3d', transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
          >
            {/* FRONT SIDE (Crisp Architectural Paper with Ink Accents) */}
            <div 
              className="absolute inset-0 w-full h-full rounded-sm bg-white text-[#1A1A1A] p-5 sm:p-6 flex flex-col justify-between overflow-hidden backface-hidden border-2 border-[#1A1A1A] shadow-sm"
              style={{ backfaceVisibility: 'hidden' }}
            >
              {/* Construction Crane & Building Wireframe Background */}
              <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-10 pointer-events-none flex items-center justify-end pr-2">
                <svg viewBox="0 0 300 300" className="w-full h-full stroke-[#1A1A1A] fill-none" strokeWidth="1.5">
                  <path d="M 150 280 L 150 20 L 290 20 L 290 280 Z" />
                  <line x1="150" y1="60" x2="290" y2="60" />
                  <line x1="150" y1="120" x2="290" y2="120" />
                  <line x1="150" y1="180" x2="290" y2="180" />
                  <line x1="150" y1="240" x2="290" y2="240" />
                  <line x1="150" y1="20" x2="290" y2="280" />
                  <line x1="150" y1="280" x2="290" y2="20" />
                  {/* Tower Crane */}
                  <line x1="60" y1="280" x2="60" y2="40" strokeWidth="3" />
                  <line x1="30" y1="40" x2="160" y2="40" strokeWidth="3" />
                  <line x1="130" y1="40" x2="130" y2="100" strokeWidth="1" strokeDasharray="3,3" />
                </svg>
              </div>

              {/* Ink Vertical Divider Line */}
              <div className="absolute top-4 bottom-4 left-[44%] w-[1px] bg-[#D1CEC8] hidden sm:block" />

              {/* Front Content: 2 Columns */}
              <div className="relative z-10 grid grid-cols-1 sm:grid-cols-12 gap-3 h-full">
                {/* Left Col: Brand Logo & Title */}
                <div className="sm:col-span-5 flex flex-col justify-center items-center sm:items-start text-center sm:text-left pr-2">
                  {/* Circular Ink SkyBuild Icon */}
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-sm bg-[#1A1A1A] p-2 flex items-center justify-center shadow-xs mb-2 text-white">
                    <Building className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
                  </div>

                  <h3 className="text-xl sm:text-2xl font-serif font-bold tracking-tight text-[#1A1A1A]">
                    SKYBUILD
                  </h3>
                  <div className="text-[9px] sm:text-[10px] font-mono-cad tracking-[0.25em] text-[#736E65] uppercase font-bold">
                    CONSTRUCTIONS
                  </div>
                  <div className="text-[12px] sm:text-[14px] font-serif-editorial italic text-[#4A4742] mt-1">
                    The signature of Excellence
                  </div>
                </div>

                {/* Right Col: Engineers, Phones, Address */}
                <div className="sm:col-span-7 flex flex-col justify-between sm:pl-4 space-y-2">
                  {/* Engineers */}
                  <div className="space-y-2.5">
                    {ENGINEERS.map((eng, idx) => (
                      <div key={idx} className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-sm bg-[#FAF8F5] border border-[#D1CEC8] flex items-center justify-center text-[#1A1A1A] font-bold text-xs shrink-0 shadow-xs">
                          <HardHat className="w-4 h-4 text-[#1A1A1A]" />
                        </div>
                        <div>
                          <div className="text-xs sm:text-sm font-bold text-[#1A1A1A] uppercase tracking-wide">
                            {eng.name}
                          </div>
                          <div className="text-[10px] font-mono-cad text-[#736E65] tracking-wider uppercase">
                            {eng.title}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Contact Info */}
                  <div className="pt-2 border-t border-[#EBE7E0] space-y-1 text-xs">
                    <div className="flex items-center gap-2 text-[#1A1A1A] font-semibold">
                      <Phone className="w-3.5 h-3.5 text-[#1A1A1A]" />
                      <span className="font-mono-cad">+91 9322431931 / +91 90219 91150</span>
                    </div>
                    <div className="flex items-start gap-2 text-[#4A4742] text-[10px] sm:text-[11px] leading-tight font-serif-editorial italic">
                      <MapPin className="w-3.5 h-3.5 text-[#1A1A1A] shrink-0 mt-0.5" />
                      <span>Shobha Devi nagar, Plot No. 67/A, Nai Zindagi, Solapur</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* BACK SIDE (Ink Black Architectural Theme) */}
            <div 
              className="absolute inset-0 w-full h-full rounded-sm bg-[#1A1A1A] text-[#FAF8F5] p-4 sm:p-5 flex flex-col justify-between overflow-hidden backface-hidden border-2 border-[#1A1A1A] rotate-y-180"
              style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
            >
              {/* Skyline & Crane Silhouette */}
              <div className="absolute right-0 top-0 bottom-10 w-1/2 opacity-20 pointer-events-none flex items-center justify-end">
                <svg viewBox="0 0 200 200" className="w-full h-full fill-white stroke-none">
                  <polygon points="120,200 120,80 150,80 150,200" />
                  <polygon points="160,200 160,50 190,50 190,200" />
                  <polygon points="90,200 90,110 115,110 115,200" />
                  {/* Crane */}
                  <line x1="40" y1="200" x2="40" y2="40" stroke="white" strokeWidth="2" />
                  <line x1="10" y1="40" x2="110" y2="40" stroke="white" strokeWidth="2" />
                </svg>
              </div>

              {/* Back Content Grid */}
              <div className="relative z-10 grid grid-cols-1 sm:grid-cols-12 gap-3 flex-1">
                {/* Left: Our Services list */}
                <div className="sm:col-span-7">
                  <div className="text-[11px] font-mono-cad font-bold text-white uppercase tracking-widest pb-1 border-b border-white/20 mb-2">
                    OUR SERVICES
                  </div>
                  <ul className="space-y-1 text-[10px] sm:text-[11px] font-medium text-[#D1CEC8]">
                    <li className="flex items-center gap-1.5">
                      <Compass className="w-3 h-3 text-white" />
                      <span>PLANNING AND DESIGN</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <HardHat className="w-3 h-3 text-white" />
                      <span>ALL CIVIL RELATED WORK</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Building className="w-3 h-3 text-white" />
                      <span>RENOVATION AND REMODELING</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Users className="w-3 h-3 text-white" />
                      <span>PROJECT SUPERVISION AND MANAGEMENT</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Award className="w-3 h-3 text-white" />
                      <span>QUALITY ASSURANCE</span>
                    </li>
                  </ul>
                </div>

                {/* Right: Slogans */}
                <div className="sm:col-span-5 flex flex-col justify-center text-center sm:text-right">
                  <div className="text-[11px] font-serif font-bold text-white uppercase tracking-wider">
                    BUILDING BETTER TOMORROWS
                  </div>
                  <div className="text-[13px] sm:text-[15px] font-serif-editorial italic text-[#D1CEC8] mt-1">
                    Brick by Brick, Dream by Dream
                  </div>
                </div>
              </div>

              {/* Bottom Footer Strip with 3 Core Pillars */}
              <div className="relative z-10 -mx-4 -mb-4 sm:-mx-5 sm:-mb-5 bg-white text-[#1A1A1A] px-3 py-1.5 text-[9px] sm:text-[10px] font-mono-cad font-bold flex items-center justify-around uppercase tracking-wider border-t border-[#1A1A1A]">
                <div className="flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-[#1A1A1A]" />
                  <span>SAFETY IN EVERY STEP</span>
                </div>
                <div className="flex items-center gap-1">
                  <Award className="w-3 h-3 text-[#1A1A1A]" />
                  <span>QUALITY IN EVERY DETAIL</span>
                </div>
                <div className="flex items-center gap-1">
                  <Handshake className="w-3 h-3 text-[#1A1A1A]" />
                  <span>TRUST IN EVERY PROJECT</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Card Interaction Helper */}
        <div className="text-center text-xs text-[#736E65] mt-2 flex items-center justify-center gap-2">
          <RotateCw className="w-3.5 h-3.5 text-[#1A1A1A]" />
          <span>Click the card or button below to flip (Front / Back)</span>
        </div>

        {/* Bottom Actions */}
        <div className="mt-5 pt-4 border-t border-[#D1CEC8] grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <button
            onClick={() => setIsFlipped(!isFlipped)}
            className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-sm bg-white hover:bg-[#FAF8F5] border border-[#D1CEC8] hover:border-[#1A1A1A] text-xs font-bold uppercase tracking-wider text-[#1A1A1A] transition-colors shadow-xs"
          >
            <RotateCw className="w-3.5 h-3.5 text-[#1A1A1A]" />
            Flip Card
          </button>

          <button
            onClick={handleDownloadVCard}
            className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-sm bg-white hover:bg-[#FAF8F5] border border-[#D1CEC8] hover:border-[#1A1A1A] text-xs font-bold uppercase tracking-wider text-[#1A1A1A] transition-colors shadow-xs"
          >
            <Download className="w-3.5 h-3.5 text-[#1A1A1A]" />
            Save Contact
          </button>

          <button
            onClick={handleShare}
            className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-sm bg-white hover:bg-[#FAF8F5] border border-[#D1CEC8] hover:border-[#1A1A1A] text-xs font-bold uppercase tracking-wider text-[#1A1A1A] transition-colors shadow-xs"
          >
            <Share2 className="w-3.5 h-3.5 text-[#1A1A1A]" />
            {copied ? 'Link Copied!' : 'Share Card'}
          </button>

          <a
            href="tel:+919322431931"
            className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-sm bg-[#1A1A1A] hover:bg-black text-white text-xs font-bold uppercase tracking-wider transition-all shadow-xs"
          >
            <Phone className="w-3.5 h-3.5" />
            Call Now
          </a>
        </div>
      </div>
    </div>
  );
};
