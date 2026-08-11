import express from 'express';
import { GoogleGenAI } from '@google/genai';

const app = express();

app.use(express.json());

// Initialize Gemini AI Client lazily
let aiClient: GoogleGenAI | null = null;
const getAiClient = () => {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey) {
      aiClient = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });
    }
  }
  return aiClient;
};

// In-memory logs for submitted forms
const contactSubmissions: any[] = [];
const demoSubmissions: any[] = [];
const quoteSubmissions: any[] = [];

// API Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'ARYVOK TECH API', timestamp: new Date().toISOString() });
});

// Contact form submission
app.post('/api/contact', (req, res) => {
  const { fullName, email, subject, message, phone } = req.body;

  if (!fullName || !email || !subject || !message) {
    return res.status(400).json({ error: 'Champs obligatoires manquants.' });
  }

  const newSubmission = {
    id: `cnt-${Date.now()}`,
    fullName,
    email,
    subject,
    message,
    phone: phone || '',
    receivedAt: new Date().toISOString(),
  };

  contactSubmissions.push(newSubmission);
  console.log('📬 Nouveau message contact ARYVOK TECH:', newSubmission);

  return res.json({
    success: true,
    message: 'Votre message a bien été envoyé. Un conseiller ARYVOK TECH vous recontactera sous 24h.',
    submissionId: newSubmission.id,
  });
});

// Demo Request submission
app.post('/api/demo-request', (req, res) => {
  const { solutionTitle, fullName, email, phone, companyName, preferredDate, message } = req.body;

  if (!solutionTitle || !fullName || !email || !companyName) {
    return res.status(400).json({ error: 'Veuillez remplir tous les champs obligatoires.' });
  }

  const newDemo = {
    id: `demo-${Date.now()}`,
    solutionTitle,
    fullName,
    email,
    phone: phone || '',
    companyName,
    preferredDate: preferredDate || 'Dès que possible',
    message: message || '',
    createdAt: new Date().toISOString(),
  };

  demoSubmissions.push(newDemo);
  console.log('🚀 Nouvelle demande de démo ARYVOK TECH:', newDemo);

  return res.json({
    success: true,
    message: `Votre demande de démo pour "${solutionTitle}" a été enregistrée avec succès!`,
    demoId: newDemo.id,
  });
});

// Quote Request submission
app.post('/api/quote-request', (req, res) => {
  const { serviceType, projectScope, timeline, budgetRange, fullName, email, company, notes } = req.body;

  if (!serviceType || !fullName || !email) {
    return res.status(400).json({ error: 'Informations incomplètes.' });
  }

  const newQuote = {
    id: `qte-${Date.now()}`,
    serviceType,
    projectScope,
    timeline,
    budgetRange,
    fullName,
    email,
    company: company || '',
    notes: notes || '',
    submittedAt: new Date().toISOString(),
  };

  quoteSubmissions.push(newQuote);
  console.log('📊 Nouvelle demande de devis ARYVOK TECH:', newQuote);

  return res.json({
    success: true,
    message: 'Votre estimation a été transmise à notre équipe d\'ingénierie.',
    quoteId: newQuote.id,
  });
});

// AI Assistant endpoint
app.post('/api/ai-assistant', async (req, res) => {
  try {
    const { message, chatHistory } = req.body;

    if (!message || typeof message !== 'string') {
      return res.status(400).json({ error: 'Message valide requis.' });
    }

    const client = getAiClient();
    if (!client) {
      // Fallback if no GEMINI_API_KEY available
      return res.json({
        reply: "Bonjour! Je suis l'assistant virtuel ARYVOK TECH. Notre équipe se tient à votre disposition pour vous accompagner dans vos projets de transformation digitale, formations, sécurité, cloud et bases de données à Abidjan. Vous pouvez nous joindre au +225 07 59 93 52 06 ou via WhatsApp. Comment puis-je vous aider aujourd'hui?",
      });
    }

    const systemInstruction = `Vous êtes l'assistant virtuel intelligent de l'entreprise ARYVOK TECH (Expertise IT & Solutions Numériques basée à Abidjan, Côte d'Ivoire).
Votre rôle est d'informer les visiteurs, dirigeants d'entreprises et décideurs IT sur les services et solutions d'ARYVOK TECH:
- Services proposés: Formation (DevOps, Cloud, Cybersécurité, Dev), Bases de Données (SQL, NoSQL, Tuning, Haute Disponibilité), Sécurité (Audits, Tests d'intrusion, WAF, Chiffrement AES-256), Architecture (Cloud Hybride, Microservices, CI/CD).
- Solutions phares: Plateforme de Gestion Intégrée (RH, finance, ventes), Application Mobile Sécurisée, Infrastructure Cloud Hybride, Système de Sécurité Avancé.
- Informations pratiques: Adresse: 123 Avenue, 75008 Abidjan, Côte d'Ivoire. Téléphone & WhatsApp: +225 07 59 93 52 06. Email: contact@aryvok.com. Horaires: Lundi - Vendredi de 9h00 à 18h00.
- Répondez toujours en français, avec un ton professionnel, chaleureux, concis et encourageant. Si la personne souhaite un devis ou une démonstration, invitez-la à cliquer sur le bouton 'Demander une démo' ou à nous contacter sur WhatsApp (+225 07 59 93 52 06).`;

    const promptContext = chatHistory && Array.isArray(chatHistory) && chatHistory.length > 0
      ? chatHistory.map((h: any) => `${h.sender === 'user' ? 'Visiteur' : 'Assistant ARYVOK'}: ${h.text}`).join('\n') + `\nVisiteur: ${message}`
      : message;

    const response = await client.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: promptContext,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    const replyText = response.text || "Pardon, je n'ai pas pu générer de réponse pour le moment. Veuillez utiliser notre formulaire de contact ou notre WhatsApp (+225 07 59 93 52 06).";

    return res.json({ reply: replyText });
  } catch (err: any) {
    console.error('Erreur API Gemini AI Assistant:', err);
    return res.status(500).json({
      reply: "Navré, un problème technique temporaire est survenu. N'hésitez pas à nous contacter directement sur WhatsApp au +225 07 59 93 52 06.",
    });
  }
});

export { app };
