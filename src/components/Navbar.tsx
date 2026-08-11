import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronRight, Calculator, Bot, Phone, Shield, ArrowRight } from 'lucide-react';
import { AryvokLogo } from './AryvokLogo';

interface NavbarProps {
  onOpenDemo: (solutionTitle?: string) => void;
  onOpenQuote: () => void;
  onToggleAiChat: () => void;
  isAiChatOpen: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenDemo,
  onOpenQuote,
  onToggleAiChat,
  isAiChatOpen,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('accueil');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = ['accueil', 'services', 'solutions', 'contact'];
      const scrollPosition = window.scrollY + 120;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinks = [
    { id: 'accueil', label: 'Accueil' },
    { id: 'services', label: 'Services' },
    { id: 'solutions', label: 'Nos Solutions' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-md shadow-slate-200/50 py-3'
          : 'bg-white/90 backdrop-blur-sm border-b border-slate-200/60 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <button
            id="nav-logo-btn"
            onClick={() => scrollTo('accueil')}
            className="flex items-center text-left group focus:outline-none"
          >
            <AryvokLogo variant="full" showTagline={false} />
          </button>

          {/* Desktop Navigation */}
          <nav id="desktop-nav-links" className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  id={`nav-link-${link.id}`}
                  onClick={() => scrollTo(link.id)}
                  className={`px-3 py-2 text-sm font-medium rounded-lg transition-all ${
                    isActive
                      ? 'text-blue-700 bg-blue-50 border border-blue-200 font-semibold'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Right Action Controls */}
          <div className="hidden lg:flex items-center space-x-2.5">
            <a
              id="nav-whatsapp-btn"
              href="https://wa.me/2250759935206?text=Bonjour%20ARYVOK%20TECH%2C%20je%20souhaite%20des%20informations%20sur%20vos%20services."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 transition-colors"
              title="Discuter sur WhatsApp"
            >
              <svg className="w-4 h-4 fill-emerald-600" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.285-.143-1.685-.832-1.946-.927-.261-.095-.451-.143-.641.143-.19.285-.736.927-.903 1.117-.166.19-.333.214-.618.071-.285-.143-1.204-.444-2.293-1.415-.847-.756-1.42-1.688-1.586-1.974-.167-.285-.018-.439.125-.581.129-.128.285-.333.428-.5.143-.167.19-.285.285-.476.095-.19.048-.357-.024-.5-.071-.143-.641-1.545-.879-2.116-.231-.555-.466-.48-.641-.489l-.547-.01c-.19 0-.5.071-.761.357-.261.285-.999.975-.999 2.38 0 1.404 1.023 2.76 1.166 2.951.143.19 2.012 3.073 4.876 4.312.682.295 1.214.471 1.629.603.686.218 1.311.187 1.805.114.551-.082 1.685-.689 1.923-1.355.238-.666.238-1.236.166-1.356-.072-.12-.262-.19-.547-.333z" />
              </svg>
              <span>WhatsApp</span>
            </a>

            <button
              id="nav-ai-assistant-btn"
              onClick={onToggleAiChat}
              className={`flex items-center space-x-1.5 px-3 py-2 rounded-lg text-xs font-semibold border transition-all ${
                isAiChatOpen
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm shadow-indigo-500/30'
                  : 'bg-indigo-50 text-indigo-700 border-indigo-200 hover:bg-indigo-100'
              }`}
            >
              <Bot className="w-4 h-4 text-indigo-600" />
              <span>Assistant AI</span>
            </button>

            <button
              id="nav-quote-btn"
              onClick={onOpenQuote}
              className="flex items-center space-x-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-slate-700 bg-slate-100 border border-slate-200 hover:bg-slate-200/80 transition-colors"
            >
              <Calculator className="w-4 h-4 text-blue-600" />
              <span>Devis</span>
            </button>

            <button
              id="nav-demo-btn"
              onClick={() => onOpenDemo()}
              className="flex items-center space-x-2 px-4 py-2 rounded-lg text-xs font-bold text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 shadow-md shadow-blue-600/20 transition-all transform hover:-translate-y-0.5"
            >
              <span>Demander une démo</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center space-x-2">
            <button
              id="mobile-ai-chat-btn"
              onClick={onToggleAiChat}
              className="p-2 rounded-lg bg-indigo-50 border border-indigo-200 text-indigo-700"
              aria-label="Assistant AI"
            >
              <Bot className="w-5 h-5" />
            </button>

            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2.5 rounded-xl bg-slate-100 border border-slate-200 text-slate-700 hover:text-slate-900"
              aria-label="Toggle Navigation Menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {isMobileMenuOpen && (
        <div id="mobile-menu-drawer" className="md:hidden bg-white/98 border-b border-slate-200 px-4 pt-3 pb-6 space-y-3 mt-2 shadow-xl">
          <div className="space-y-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  id={`mobile-link-${link.id}`}
                  onClick={() => scrollTo(link.id)}
                  className={`w-full text-left px-4 py-3 rounded-xl text-base font-medium flex items-center justify-between transition-colors ${
                    isActive
                      ? 'bg-blue-50 text-blue-700 border border-blue-200 font-semibold'
                      : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <span>{link.label}</span>
                  <ChevronRight className={`w-4 h-4 ${isActive ? 'text-blue-600' : 'text-slate-400'}`} />
                </button>
              );
            })}
          </div>

          <div className="pt-3 border-t border-slate-200 space-y-2">
            <a
              id="mobile-whatsapp-btn"
              href="https://wa.me/2250759935206?text=Bonjour%20ARYVOK%20TECH%2C%20je%20souhaite%20des%20informations%20sur%20vos%20services."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 rounded-xl font-bold text-center text-sm text-white bg-emerald-600 hover:bg-emerald-700 shadow-md shadow-emerald-600/20 flex items-center justify-center space-x-2"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.285-.143-1.685-.832-1.946-.927-.261-.095-.451-.143-.641.143-.19.285-.736.927-.903 1.117-.166.19-.333.214-.618.071-.285-.143-1.204-.444-2.293-1.415-.847-.756-1.42-1.688-1.586-1.974-.167-.285-.018-.439.125-.581.129-.128.285-.333.428-.5.143-.167.19-.285.285-.476.095-.19.048-.357-.024-.5-.071-.143-.641-1.545-.879-2.116-.231-.555-.466-.48-.641-.489l-.547-.01c-.19 0-.5.071-.761.357-.261.285-.999.975-.999 2.38 0 1.404 1.023 2.76 1.166 2.951.143.19 2.012 3.073 4.876 4.312.682.295 1.214.471 1.629.603.686.218 1.311.187 1.805.114.551-.082 1.685-.689 1.923-1.355.238-.666.238-1.236.166-1.356-.072-.12-.262-.19-.547-.333z" />
              </svg>
              <span>Discuter sur WhatsApp</span>
            </a>

            <button
              id="mobile-demo-btn"
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenDemo();
              }}
              className="w-full py-3 rounded-xl font-bold text-center text-sm text-white bg-gradient-to-r from-blue-600 to-indigo-600 shadow-md shadow-blue-600/20 flex items-center justify-center space-x-2"
            >
              <span>Demander une démo</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              id="mobile-quote-btn"
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenQuote();
              }}
              className="w-full py-3 rounded-xl font-semibold text-center text-sm text-slate-700 bg-slate-100 border border-slate-200 flex items-center justify-center space-x-2"
            >
              <Calculator className="w-4 h-4 text-blue-600" />
              <span>Calculer un devis instantané</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
