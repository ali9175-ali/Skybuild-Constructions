import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { DrawingsSuite } from './components/DrawingsSuite';
import { ServicesSection } from './components/ServicesSection';
import { ConstructionCalculator } from './components/ConstructionCalculator';
import { EngineersSpotlight } from './components/EngineersSpotlight';
import { VisitingCardModal } from './components/VisitingCardModal';
import { QuotationModal } from './components/QuotationModal';
import { Footer } from './components/Footer';
import { 
  Phone, 
  MessageCircle, 
  CreditCard, 
  Compass, 
  HardHat,
  ChevronUp,
  FileCheck
} from 'lucide-react';

export default function App() {
  const [isCardModalOpen, setIsCardModalOpen] = useState<boolean>(false);
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState<boolean>(false);
  const [selectedDrawingId, setSelectedDrawingId] = useState<number | undefined>(undefined);
  const [selectedService, setSelectedService] = useState<string | undefined>(undefined);

  const handleSelectDrawingForQuote = (drawingId: number) => {
    setSelectedDrawingId(drawingId);
    setIsQuoteModalOpen(true);
  };

  const handleRequestQuote = (serviceTitle?: string) => {
    setSelectedService(serviceTitle);
    setSelectedDrawingId(undefined);
    setIsQuoteModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F5F2EE] text-[#1A1A1A] flex flex-col font-sans selection:bg-[#1A1A1A] selection:text-white">
      {/* 1. Top Navbar */}
      <Navbar 
        onOpenCardModal={() => setIsCardModalOpen(true)}
        onOpenQuoteModal={() => handleRequestQuote()}
      />

      {/* 2. Main Page Content */}
      <main className="flex-grow">
        {/* Hero Section with Brand, Slogan, and Digital Card Preview */}
        <Hero 
          onOpenCardModal={() => setIsCardModalOpen(true)}
          onOpenQuoteModal={() => handleRequestQuote()}
        />

        {/* 15 Detail Design Drawings Interactive CAD Blueprints Explorer */}
        <DrawingsSuite 
          onSelectDrawingForQuote={handleSelectDrawingForQuote}
          onRequestQuote={() => handleRequestQuote()}
        />

        {/* Core Services from the Business Card */}
        <ServicesSection 
          onRequestQuote={handleRequestQuote}
        />

        {/* Civil Construction & Estimation Calculator */}
        <ConstructionCalculator />

        {/* Leadership & Civil Engineers Spotlight */}
        <EngineersSpotlight />
      </main>

      {/* 3. Footer */}
      <Footer 
        onOpenCardModal={() => setIsCardModalOpen(true)}
        onOpenQuoteModal={() => handleRequestQuote()}
      />

      {/* Floating Action Quick Access Dock */}
      <aside aria-label="Quick Actions" className="fixed bottom-5 right-5 z-40 flex flex-col gap-2.5">
        <button
          onClick={() => setIsCardModalOpen(true)}
          className="w-12 h-12 rounded-full bg-white hover:bg-[#FAF8F5] border border-[#1A1A1A] text-[#1A1A1A] shadow-lg flex items-center justify-center transition-transform hover:scale-110"
          title="Open Official Digital Visiting Card"
        >
          <CreditCard className="w-5 h-5" />
        </button>

        <a
          href="https://wa.me/919322431931?text=Hello%20SkyBuild%20Constructions,%20I%20want%20to%20inquire%20about%20your%2015%20Detail%20Design%20Drawings%20and%20Civil%20Engineering%20Services%20in%20Solapur."
          target="_blank"
          rel="noreferrer"
          className="w-12 h-12 rounded-full bg-[#1A1A1A] hover:bg-black text-white border border-[#1A1A1A] shadow-xl flex items-center justify-center transition-transform hover:scale-110"
          title="Direct WhatsApp Inquiry with Engineers"
        >
          <MessageCircle className="w-5 h-5" />
        </a>
      </aside>

      {/* 4. Modals */}
      <VisitingCardModal 
        isOpen={isCardModalOpen} 
        onClose={() => setIsCardModalOpen(false)} 
      />

      <QuotationModal 
        isOpen={isQuoteModalOpen} 
        onClose={() => setIsQuoteModalOpen(false)}
        initialDrawingId={selectedDrawingId}
        initialService={selectedService}
      />
    </div>
  );
}
