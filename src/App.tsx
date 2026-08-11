import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { SolutionsSection } from './components/SolutionsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { DemoRequestModal } from './components/DemoRequestModal';
import { QuoteEstimatorModal } from './components/QuoteEstimatorModal';
import { AiAssistantWidget } from './components/AiAssistantWidget';
import { Bot } from 'lucide-react';

export default function App() {
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  const [demoSolutionTitle, setDemoSolutionTitle] = useState<string | undefined>(undefined);

  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [quoteServiceTitle, setQuoteServiceTitle] = useState<string | undefined>(undefined);

  const [isAiChatOpen, setIsAiChatOpen] = useState(false);

  const handleOpenDemo = (solutionTitle?: string) => {
    setDemoSolutionTitle(solutionTitle);
    setIsDemoModalOpen(true);
  };

  const handleOpenQuote = (serviceTitle?: string) => {
    setQuoteServiceTitle(serviceTitle);
    setIsQuoteModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-blue-600 selection:text-white antialiased">
      {/* Fixed Sticky Header Navbar */}
      <Navbar
        onOpenDemo={handleOpenDemo}
        onOpenQuote={() => handleOpenQuote()}
        onToggleAiChat={() => setIsAiChatOpen(!isAiChatOpen)}
        isAiChatOpen={isAiChatOpen}
      />

      {/* Main Page Layout */}
      <main>
        {/* 1. Hero / Accueil */}
        <Hero
          onOpenDemo={() => handleOpenDemo()}
          onOpenQuote={() => handleOpenQuote()}
        />

        {/* 2. Nos Services */}
        <ServicesSection
          onOpenQuote={(title) => handleOpenQuote(title)}
        />

        {/* 3. Nos Solutions */}
        <SolutionsSection
          onOpenDemo={(title) => handleOpenDemo(title)}
        />

        {/* 4. Ce que disent nos clients */}
        <TestimonialsSection />

        {/* 6. Contactez-nous */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating WhatsApp Button (Bottom Left) */}
      <WhatsAppButton variant="floating" label="WhatsApp" />

      {/* Floating Assistant Trigger Button (Bottom Right) */}
      {!isAiChatOpen && (
        <button
          id="floating-ai-trigger"
          onClick={() => setIsAiChatOpen(true)}
          className="fixed bottom-6 right-6 z-40 p-3.5 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white shadow-2xl shadow-blue-600/40 border border-blue-400/30 flex items-center space-x-2 transition-all transform hover:scale-105 group"
          aria-label="Ouvrir l'assistant AI ARYVOK"
        >
          <div className="relative">
            <Bot className="w-6 h-6 text-cyan-200 group-hover:rotate-12 transition-transform" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-slate-950" />
          </div>
          <span className="hidden sm:inline font-bold text-xs tracking-wide">
            Assistant ARYVOK
          </span>
        </button>
      )}

      {/* Interactive Modals & Assistant Widget */}
      <DemoRequestModal
        isOpen={isDemoModalOpen}
        onClose={() => setIsDemoModalOpen(false)}
        initialSolutionTitle={demoSolutionTitle}
      />

      <QuoteEstimatorModal
        isOpen={isQuoteModalOpen}
        onClose={() => setIsQuoteModalOpen(false)}
        initialService={quoteServiceTitle}
      />

      <AiAssistantWidget
        isOpen={isAiChatOpen}
        onClose={() => setIsAiChatOpen(false)}
        onOpenDemo={handleOpenDemo}
        onOpenQuote={() => handleOpenQuote()}
      />
    </div>
  );
}
