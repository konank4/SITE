import React, { useState } from 'react';
import { MapPin, Clock, Phone, Mail, Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { COMPANY_INFO } from '../data/aryvokData';
import { WhatsAppButton } from './WhatsAppButton';
import { ContactFormData } from '../types';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    fullName: '',
    email: '',
    subject: '',
    message: '',
    phone: '',
  });

  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMessage(null);
    setErrorMessage(null);

    if (!formData.fullName || !formData.email || !formData.subject || !formData.message) {
      setErrorMessage('Veuillez remplir tous les champs obligatoires.');
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSuccessMessage(data.message);
        setFormData({
          fullName: '',
          email: '',
          subject: '',
          message: '',
          phone: '',
        });
      } else {
        setErrorMessage(data.error || 'Erreur lors de l\'envoi du message.');
      }
    } catch (err) {
      console.error(err);
      setErrorMessage('Problème de connexion avec le serveur. Veuillez réessayer.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-slate-50 text-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold uppercase tracking-wider">
            <Mail className="w-3.5 h-3.5 text-blue-600" />
            <span>Discutons de votre projet</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Contactez-nous
          </h2>
          <p className="text-base sm:text-lg text-slate-600 font-normal">
            Une question, un besoin d'accompagnement ou un projet informatique à concrétiser? Nos experts sont à votre écoute.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Company Contact Info Cards */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6 shadow-sm">
              <h3 className="text-2xl font-bold text-slate-900">Nos Coordonnées</h3>
              <p className="text-sm text-slate-600 leading-relaxed font-normal">
                Retrouvez nos équipes à Abidjan pour une étude personnalisée de votre système d'information.
              </p>

              <div className="space-y-5 pt-2">
                {/* Address */}
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600 flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Adresse</h4>
                    <p className="text-sm text-slate-900 font-medium">{COMPANY_INFO.address}</p>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-200 flex items-center justify-center text-indigo-600 flex-shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Horaires</h4>
                    <p className="text-sm text-slate-900 font-medium">{COMPANY_INFO.hours}</p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-cyan-50 border border-cyan-200 flex items-center justify-center text-cyan-700 flex-shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Téléphone</h4>
                    <p className="text-sm text-slate-900 font-mono font-medium">{COMPANY_INFO.phone}</p>
                  </div>
                </div>

                {/* WhatsApp Direct */}
                <div className="pt-2">
                  <WhatsAppButton variant="card" />
                </div>

                {/* Email */}
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Email</h4>
                    <p className="text-sm text-slate-900 font-medium">{COMPANY_INFO.email}</p>
                  </div>
                </div>
              </div>

              {/* Social / Direct Notice */}
              <div className="pt-4 border-t border-slate-100 text-xs text-slate-500 space-y-1">
                <span className="font-semibold text-slate-700">Suivez-nous sur les réseaux:</span>
                <div className="flex space-x-3 pt-2">
                  <span className="px-3 py-1 rounded bg-slate-100 border border-slate-200 text-slate-700 font-medium">LinkedIn</span>
                  <span className="px-3 py-1 rounded bg-slate-100 border border-slate-200 text-slate-700 font-medium">X / Twitter</span>
                  <span className="px-3 py-1 rounded bg-slate-100 border border-slate-200 text-slate-700 font-medium">Facebook</span>
                </div>
              </div>
            </div>

          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6 shadow-sm">
              <div>
                <h3 className="text-2xl font-bold text-slate-900">Envoyez-nous un message</h3>
                <p className="text-sm text-slate-600 mt-1 font-normal">
                  Remplissez ce formulaire et notre équipe technique vous recontactera rapidement.
                </p>
              </div>

              {/* Feedback Notifications */}
              {successMessage && (
                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm flex items-start space-x-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span>{successMessage}</span>
                </div>
              )}

              {errorMessage && (
                <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm flex items-start space-x-3">
                  <AlertCircle className="w-5 h-5 text-rose-600 flex-shrink-0 mt-0.5" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Nom complet */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Nom complet *</label>
                    <input
                      id="contact-form-name"
                      type="text"
                      placeholder="Votre nom"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      required
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 transition-all"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Email *</label>
                    <input
                      id="contact-form-email"
                      type="email"
                      placeholder="votre@email.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Phone optional */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Téléphone (Optionnel)</label>
                    <input
                      id="contact-form-phone"
                      type="tel"
                      placeholder="+225 07 00 00 00 00"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 transition-all"
                    />
                  </div>

                  {/* Sujet */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Sujet *</label>
                    <input
                      id="contact-form-subject"
                      type="text"
                      placeholder="Sujet de votre message"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      required
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 transition-all"
                    />
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Message *</label>
                  <textarea
                    id="contact-form-message"
                    rows={5}
                    placeholder="Votre message..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 transition-all resize-y"
                  />
                </div>

                <button
                  id="contact-form-submit-btn"
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-4 px-6 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 shadow-lg shadow-blue-600/20 transition-all flex items-center justify-center space-x-2 disabled:opacity-60"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Envoi en cours...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Envoyer le message</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
