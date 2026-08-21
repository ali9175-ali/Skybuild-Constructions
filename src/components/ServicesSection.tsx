import React from 'react';
import { SERVICES } from '../data/companyData';
import { 
  Compass, 
  HardHat, 
  Building, 
  Users, 
  Award, 
  CheckCircle2, 
  ArrowRight,
  Sparkles
} from 'lucide-react';

interface Props {
  onRequestQuote?: (serviceTitle?: string) => void;
}

export const ServicesSection: React.FC<Props> = ({ onRequestQuote }) => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Compass':
        return <Compass className="w-5 h-5 text-[#1A1A1A]" />;
      case 'HardHat':
        return <HardHat className="w-5 h-5 text-[#1A1A1A]" />;
      case 'Building':
        return <Building className="w-5 h-5 text-[#1A1A1A]" />;
      case 'Users':
        return <Users className="w-5 h-5 text-[#1A1A1A]" />;
      case 'Award':
        return <Award className="w-5 h-5 text-[#1A1A1A]" />;
      default:
        return <Building className="w-5 h-5 text-[#1A1A1A]" />;
    }
  };

  return (
    <section id="services" className="py-16 sm:py-24 bg-[#F5F2EE] text-[#1A1A1A] relative border-b border-[#D1CEC8]">
      {/* Editorial Dot Grid */}
      <div className="absolute inset-0 bg-editorial-dot opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-white border border-[#D1CEC8] text-[#1A1A1A] text-[10px] font-mono-cad font-bold uppercase tracking-[0.2em] mb-3 shadow-xs">
            <HardHat className="w-3.5 h-3.5 text-[#1A1A1A]" />
            Core Engineering Competencies
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#1A1A1A] tracking-tight">
            OUR COMPREHENSIVE SERVICES
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#4A4742] font-serif-editorial italic">
            From initial architectural concept and 15 detail drawings to RCC casting, municipal approvals, and lifetime structural safety.
          </p>
        </div>

        {/* 5 Core Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, index) => (
            <div
              key={service.id}
              className={`group bg-white rounded-sm border border-[#D1CEC8] hover:border-[#1A1A1A] p-6 transition-all duration-300 flex flex-col justify-between shadow-xs hover:shadow-md ${
                index === 0 ? 'md:col-span-2 lg:col-span-1 ring-1 ring-[#D1CEC8]' : ''
              }`}
            >
              <div>
                {/* Header with Icon & Index */}
                <div className="flex items-center justify-between mb-4">
                  <div className="w-11 h-11 rounded-sm bg-[#FAF8F5] border border-[#D1CEC8] flex items-center justify-center group-hover:border-[#1A1A1A] transition-colors">
                    {getIcon(service.iconName)}
                  </div>
                  <span className="font-mono-cad text-xs font-bold text-[#736E65] group-hover:text-[#1A1A1A] transition-colors">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="text-lg font-serif font-bold text-[#1A1A1A] group-hover:text-[#1A1A1A] transition-colors mb-1">
                  {service.title}
                </h3>
                <p className="text-xs text-[#736E65] font-serif-editorial italic font-medium mb-3">
                  {service.tagline}
                </p>

                <p className="text-xs text-[#4A4742] leading-relaxed mb-5">
                  {service.description}
                </p>

                {/* Deliverables List */}
                <div className="space-y-2 mb-6 pt-4 border-t border-[#EBE7E0]">
                  <div className="text-[11px] font-mono-cad text-[#736E65] uppercase tracking-wider">
                    KEY DELIVERABLES:
                  </div>
                  {service.deliverables.map((item, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-[#4A4742]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#1A1A1A] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Card Footer */}
              <div className="pt-4 border-t border-[#EBE7E0] flex items-center justify-between text-[11px] font-mono-cad text-[#736E65]">
                <span className="truncate max-w-[170px]">{service.standards}</span>
                {onRequestQuote && (
                  <button
                    onClick={() => onRequestQuote(service.title)}
                    className="inline-flex items-center gap-1 text-[#1A1A1A] hover:underline font-bold uppercase tracking-wider text-[11px] transition-colors"
                  >
                    <span>Inquire</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          ))}

          {/* 6th Box: Turnkey Guarantee Card in Dark Ink Editorial Style */}
          <div className="bg-[#1A1A1A] text-white rounded-sm border border-[#1A1A1A] p-6 flex flex-col justify-between relative overflow-hidden shadow-md">
            <div>
              <div className="w-11 h-11 rounded-sm bg-white/10 border border-white/20 flex items-center justify-center mb-4">
                <Sparkles className="w-5 h-5 text-white" />
              </div>

              <div className="text-xs font-mono-cad text-[#D1CEC8] font-bold uppercase tracking-wider mb-1">
                COMPLETE TURNKEY SOLUTION
              </div>
              <h3 className="text-xl font-serif font-bold text-white mb-2">
                FROM BLUEPRINT TO HOUSEWARMING (GRUH PRAVESH)
              </h3>
              <p className="text-xs text-[#D1CEC8] leading-relaxed mb-4">
                We handle the entire spectrum: 15 Detail Drawings, Municipal Approvals, Soil Testing, Fe-550D Steel Binding, M25 Concrete Casting, Plumbing, Electrical, and Luxury Tile Finishes.
              </p>
            </div>

            <div className="pt-4 border-t border-white/10">
              <a
                href="#calculator"
                className="w-full py-2.5 px-4 rounded-sm bg-white hover:bg-[#FAF8F5] text-[#1A1A1A] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors shadow-xs"
              >
                <span>Calculate Project Construction Cost</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

