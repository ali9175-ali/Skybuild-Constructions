import React from 'react';
import { ENGINEERS, COMPANY_INFO } from '../data/companyData';
import { 
  HardHat, 
  Phone, 
  Award, 
  CheckCircle2, 
  MapPin, 
  MessageCircle
} from 'lucide-react';

export const EngineersSpotlight: React.FC = () => {
  return (
    <section id="engineers" className="py-16 sm:py-24 bg-[#F5F2EE] text-[#1A1A1A] relative border-b border-[#D1CEC8]">
      <div className="absolute inset-0 bg-editorial-dot opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-white border border-[#D1CEC8] text-[#1A1A1A] text-[10px] font-mono-cad font-bold uppercase tracking-[0.2em] mb-3 shadow-xs">
            <Award className="w-3.5 h-3.5 text-[#1A1A1A]" />
            Engineering Leadership &amp; Field Expertise
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#1A1A1A] tracking-tight">
            MEET OUR CIVIL ENGINEERS
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#4A4742] font-serif-editorial italic">
            Dedicated civil engineering practitioners ensuring precision CAD drawings, robust structural designs, and strict on-site quality control across Solapur.
          </p>
        </div>

        {/* 2 Engineers Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {ENGINEERS.map((eng, idx) => (
            <div
              key={idx}
              className="bg-white rounded-sm border border-[#D1CEC8] hover:border-[#1A1A1A] p-6 sm:p-8 transition-all duration-300 relative overflow-hidden flex flex-col justify-between group shadow-xs hover:shadow-md"
            >
              <div>
                {/* Header with Avatar & Title */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-sm bg-[#1A1A1A] flex items-center justify-center text-white shadow-xs shrink-0">
                    <HardHat className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#1A1A1A] group-hover:text-black transition-colors">
                      {eng.name}
                    </h3>
                    <div className="text-xs font-mono-cad text-[#1A1A1A] font-bold tracking-widest uppercase mt-0.5">
                      {eng.title}
                    </div>
                    <div className="text-xs text-[#736E65] font-serif-editorial italic">
                      {eng.role}
                    </div>
                  </div>
                </div>

                {/* Bio */}
                <p className="text-xs sm:text-sm text-[#4A4742] leading-relaxed mb-6">
                  {eng.bio}
                </p>

                {/* Specializations */}
                <div className="space-y-2 mb-6 pt-4 border-t border-[#EBE7E0]">
                  <div className="text-[11px] font-mono-cad text-[#736E65] uppercase tracking-wider">
                    AREAS OF SPECIALIZATION:
                  </div>
                  <div className="grid grid-cols-1 gap-2">
                    {eng.specialization.map((spec, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-[#4A4742]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#1A1A1A] shrink-0" />
                        <span>{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Direct Contact Action */}
              <div className="pt-4 border-t border-[#EBE7E0] flex items-center justify-between gap-3">
                <a
                  href={`tel:${eng.phone.replace(/\s+/g, '')}`}
                  className="flex-1 py-2.5 px-3 rounded-sm bg-[#FAF8F5] hover:bg-white border border-[#D1CEC8] hover:border-[#1A1A1A] text-[#1A1A1A] text-xs font-mono-cad font-bold flex items-center justify-center gap-2 transition-colors shadow-xs"
                >
                  <Phone className="w-3.5 h-3.5 text-[#1A1A1A]" />
                  <span>{eng.phone}</span>
                </a>

                <a
                  href={`https://wa.me/${eng.phone.replace(/[^0-9]/g, '')}?text=Hello%20${encodeURIComponent(eng.name)},%20I%20want%20to%20discuss%20an%20architectural%20drawing%20and%20civil%20construction%20project%20in%20Solapur.`}
                  target="_blank"
                  rel="noreferrer"
                  className="py-2.5 px-4 rounded-sm bg-[#1A1A1A] hover:bg-black text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-xs transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Office Location Banner */}
        <div className="mt-12 max-w-5xl mx-auto bg-white rounded-sm border border-[#D1CEC8] p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xs">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-sm bg-[#FAF8F5] border border-[#D1CEC8] flex items-center justify-center shrink-0">
              <MapPin className="w-6 h-6 text-[#1A1A1A]" />
            </div>
            <div>
              <div className="text-xs font-mono-cad text-[#736E65] font-bold uppercase tracking-wider">
                SOLAPUR REGISTERED OFFICE
              </div>
              <div className="text-base sm:text-lg font-serif font-bold text-[#1A1A1A] mt-0.5">
                Shobha Devi nagar, Plot No. 67/A, Nai Zindagi, Solapur
              </div>
              <div className="text-xs text-[#736E65] mt-1 font-serif-editorial italic">
                {COMPANY_INFO.workingHours}
              </div>
            </div>
          </div>

          <a
            href="https://maps.google.com/?q=Nai+Zindagi+Solapur"
            target="_blank"
            rel="noreferrer"
            className="px-5 py-2.5 rounded-sm bg-[#FAF8F5] hover:bg-white border border-[#D1CEC8] hover:border-[#1A1A1A] text-xs font-bold uppercase tracking-wider text-[#1A1A1A] whitespace-nowrap transition-colors flex items-center gap-2 shadow-xs"
          >
            <MapPin className="w-3.5 h-3.5 text-[#1A1A1A]" />
            Get Directions
          </a>
        </div>
      </div>
    </section>
  );
};

