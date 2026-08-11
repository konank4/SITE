import React from 'react';
import { MapPin, Phone, Mail, ArrowUp } from 'lucide-react';
import { COMPANY_INFO } from '../data/aryvokData';
import { AryvokLogo } from './AryvokLogo';

export const Footer: React.FC = () => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-white text-slate-600 border-t border-slate-200 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-200">
          
          {/* Brand & Summary */}
          <div className="lg:col-span-4 space-y-4">
            <button
              onClick={() => scrollTo('accueil')}
              className="flex items-center text-left focus:outline-none group"
            >
              <AryvokLogo variant="full" showTagline={true} />
            </button>

            <p className="text-sm text-slate-600 leading-relaxed font-normal">
              {COMPANY_INFO.name} — Expertise IT et solutions numériques pour accompagner votre transformation digitale.
            </p>

            <div className="text-xs text-slate-500 pt-2">
              <span className="font-semibold text-slate-700 block">Certifications & Normes:</span>
              <span>Conformité ISO / APDP Côte d'Ivoire / Chiffrement AES-256</span>
            </div>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Services</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => scrollTo('services')} className="hover:text-blue-600 transition-colors">
                  Formation
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('services')} className="hover:text-blue-600 transition-colors">
                  Bases de Données
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('services')} className="hover:text-blue-600 transition-colors">
                  Sécurité
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('services')} className="hover:text-blue-600 transition-colors">
                  Architecture
                </button>
              </li>
            </ul>
          </div>

          {/* Liens Rapides */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Liens Rapides</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => scrollTo('accueil')} className="hover:text-blue-600 transition-colors">
                  Accueil
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('services')} className="hover:text-blue-600 transition-colors">
                  Services
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('solutions')} className="hover:text-blue-600 transition-colors">
                  Nos Solutions
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('contact')} className="hover:text-blue-600 transition-colors">
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Contact</h4>
            <div className="space-y-2.5 text-sm">
              <p className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-blue-600 mt-1 flex-shrink-0" />
                <span>75008 Abidjan, Côte d'Ivoire</span>
              </p>
              <p className="flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-blue-600 flex-shrink-0" />
                <span className="font-mono text-slate-900">{COMPANY_INFO.phone}</span>
              </p>
              <a
                href={COMPANY_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2.5 text-emerald-700 hover:text-emerald-800 font-medium transition-colors"
              >
                <svg className="w-4 h-4 fill-emerald-600 flex-shrink-0" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.285-.143-1.685-.832-1.946-.927-.261-.095-.451-.143-.641.143-.19.285-.736.927-.903 1.117-.166.19-.333.214-.618.071-.285-.143-1.204-.444-2.293-1.415-.847-.756-1.42-1.688-1.586-1.974-.167-.285-.018-.439.125-.581.129-.128.285-.333.428-.5.143-.167.19-.285.285-.476.095-.19.048-.357-.024-.5-.071-.143-.641-1.545-.879-2.116-.231-.555-.466-.48-.641-.489l-.547-.01c-.19 0-.5.071-.761.357-.261.285-.999.975-.999 2.38 0 1.404 1.023 2.76 1.166 2.951.143.19 2.012 3.073 4.876 4.312.682.295 1.214.471 1.629.603.686.218 1.311.187 1.805.114.551-.082 1.685-.689 1.923-1.355.238-.666.238-1.236.166-1.356-.072-.12-.262-.19-.547-.333z" />
                </svg>
                <span className="font-mono">{COMPANY_INFO.whatsapp}</span>
              </a>
              <p className="flex items-center space-x-2.5">
                <Mail className="w-4 h-4 text-blue-600 flex-shrink-0" />
                <span>{COMPANY_INFO.email}</span>
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 space-y-4 sm:space-y-0">
          <div>
            © 2025 ARYVOK. Tous droits réservés. Expertise IT & Solutions Numériques.
          </div>

          <button
            onClick={scrollToTop}
            className="p-2.5 rounded-xl bg-slate-100 border border-slate-200 hover:bg-slate-200 text-slate-700 hover:text-slate-900 transition-colors flex items-center space-x-2 font-medium"
          >
            <span>Haut de page</span>
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

      </div>
    </footer>
  );
};
