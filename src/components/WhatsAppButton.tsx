import React from 'react';
import { COMPANY_INFO } from '../data/aryvokData';

interface WhatsAppButtonProps {
  variant?: 'floating' | 'button' | 'card' | 'inline';
  className?: string;
  label?: string;
}

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({
  variant = 'floating',
  className = '',
  label = 'Discuter sur WhatsApp',
}) => {
  const whatsappUrl = COMPANY_INFO.whatsappUrl;

  if (variant === 'floating') {
    return (
      <a
        id="floating-whatsapp-btn"
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`fixed bottom-6 left-6 z-40 p-3.5 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white shadow-2xl shadow-emerald-500/40 border border-emerald-400/30 flex items-center space-x-2.5 transition-all transform hover:scale-105 group focus:outline-none ${className}`}
        aria-label="Discuter sur WhatsApp avec ARYVOK TECH"
      >
        <div className="relative flex items-center justify-center">
          <svg
            className="w-7 h-7 fill-current group-hover:rotate-6 transition-transform"
            viewBox="0 0 24 24"
          >
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.285-.143-1.685-.832-1.946-.927-.261-.095-.451-.143-.641.143-.19.285-.736.927-.903 1.117-.166.19-.333.214-.618.071-.285-.143-1.204-.444-2.293-1.415-.847-.756-1.42-1.688-1.586-1.974-.167-.285-.018-.439.125-.581.129-.128.285-.333.428-.5.143-.167.19-.285.285-.476.095-.19.048-.357-.024-.5-.071-.143-.641-1.545-.879-2.116-.231-.555-.466-.48-.641-.489l-.547-.01c-.19 0-.5.071-.761.357-.261.285-.999.975-.999 2.38 0 1.404 1.023 2.76 1.166 2.951.143.19 2.012 3.073 4.876 4.312.682.295 1.214.471 1.629.603.686.218 1.311.187 1.805.114.551-.082 1.685-.689 1.923-1.355.238-.666.238-1.236.166-1.356-.072-.12-.262-.19-.547-.333z" />
          </svg>
          <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-white border-2 border-emerald-600 animate-ping" />
        </div>
        <span className="hidden sm:inline font-bold text-xs tracking-wide">
          {label}
        </span>
      </a>
    );
  }

  if (variant === 'button') {
    return (
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center space-x-2.5 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-semibold text-sm shadow-md hover:shadow-lg transition-all ${className}`}
      >
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.285-.143-1.685-.832-1.946-.927-.261-.095-.451-.143-.641.143-.19.285-.736.927-.903 1.117-.166.19-.333.214-.618.071-.285-.143-1.204-.444-2.293-1.415-.847-.756-1.42-1.688-1.586-1.974-.167-.285-.018-.439.125-.581.129-.128.285-.333.428-.5.143-.167.19-.285.285-.476.095-.19.048-.357-.024-.5-.071-.143-.641-1.545-.879-2.116-.231-.555-.466-.48-.641-.489l-.547-.01c-.19 0-.5.071-.761.357-.261.285-.999.975-.999 2.38 0 1.404 1.023 2.76 1.166 2.951.143.19 2.012 3.073 4.876 4.312.682.295 1.214.471 1.629.603.686.218 1.311.187 1.805.114.551-.082 1.685-.689 1.923-1.355.238-.666.238-1.236.166-1.356-.072-.12-.262-.19-.547-.333z" />
        </svg>
        <span>{label}</span>
      </a>
    );
  }

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`p-6 rounded-2xl bg-gradient-to-br from-emerald-500/10 via-emerald-50 to-white border border-emerald-200 hover:border-emerald-400 transition-all group flex items-start space-x-4 shadow-sm hover:shadow-md ${className}`}
    >
      <div className="w-12 h-12 rounded-xl bg-emerald-500 text-white flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
        <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.285-.143-1.685-.832-1.946-.927-.261-.095-.451-.143-.641.143-.19.285-.736.927-.903 1.117-.166.19-.333.214-.618.071-.285-.143-1.204-.444-2.293-1.415-.847-.756-1.42-1.688-1.586-1.974-.167-.285-.018-.439.125-.581.129-.128.285-.333.428-.5.143-.167.19-.285.285-.476.095-.19.048-.357-.024-.5-.071-.143-.641-1.545-.879-2.116-.231-.555-.466-.48-.641-.489l-.547-.01c-.19 0-.5.071-.761.357-.261.285-.999.975-.999 2.38 0 1.404 1.023 2.76 1.166 2.951.143.19 2.012 3.073 4.876 4.312.682.295 1.214.471 1.629.603.686.218 1.311.187 1.805.114.551-.082 1.685-.689 1.923-1.355.238-.666.238-1.236.166-1.356-.072-.12-.262-.19-.547-.333z" />
        </svg>
      </div>
      <div>
        <h4 className="font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
          WhatsApp Direct
        </h4>
        <p className="text-xs text-slate-600 mt-0.5">
          {COMPANY_INFO.whatsapp}
        </p>
        <span className="inline-flex items-center text-xs font-semibold text-emerald-700 mt-2 group-hover:translate-x-1 transition-transform">
          Lancer une conversation &rarr;
        </span>
      </div>
    </a>
  );
};
