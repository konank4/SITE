import { ServiceItem, SolutionItem, ProjectItem, TestimonialItem } from '../types';

import heroBannerImg from '../assets/images/hero_tech_banner_1786403487467.jpg';
import solutionsItHeroImg from '../assets/images/solutions_it_hero_1786408628053.jpg';
import hospitalImg from '../assets/images/hospital_system_ui_1786406222085.jpg';
import bankingImg from '../assets/images/banking_app_ui_1786406327104.jpg';
import elearningImg from '../assets/images/elearning_platform_ui_1786406437800.jpg';
import analyticsImg from '../assets/images/analytics_dashboard_ui_1786406563090.jpg';

export const COMPANY_INFO = {
  name: 'ARYVOK TECH',
  tagline: 'Expertise IT qui donne vie à vos idées.',
  heroHeadline: 'Expertise IT & Solutions Numériques',
  description: 'ARYVOK accompagne les entreprises dans leur transformation digitale avec des services spécialisés',
  address: '123 Avenue, 75008 Abidjan, Côte d\'Ivoire',
  hours: 'Lun-Ven: 9h00 - 18h00',
  phone: '+225 07 59 93 52 06',
  whatsapp: '+225 07 59 93 52 06',
  whatsappNumber: '2250759935206',
  whatsappUrl: 'https://wa.me/2250759935206?text=Bonjour%20ARYVOK%20TECH%2C%20je%20souhaite%20des%20informations%20sur%20vos%20services.',
  email: 'contact@aryvok.com',
  heroImage: solutionsItHeroImg,
  stats: [
    { value: '9+', label: 'Projets réalisés', subtext: 'Dans divers secteurs d\'activité' },
    { value: '50+', label: 'Clients satisfaits', subtext: 'PME, Grandes Entreprises & Institutions' },
    { value: '3+', label: 'Experts certifiés', subtext: 'Cloud, Sécurité & Génie Logiciel' },
    { value: '7+', label: 'Années d\'expérience', subtext: 'Au service de l\'innovation digitale' },
  ]
};

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'formation',
    title: 'Formation',
    description: 'Développez vos compétences avec nos formations spécialisées',
    iconName: 'GraduationCap',
    details: [
      'Formations sur-mesure en entreprise et inter-entreprises',
      'Ateliers pratiques DevOps, CI/CD et Cloud Architecture',
      'Sensibilisation et bonnes pratiques en Cybersécurité',
      'Parcours accélérés développement Web & Mobile (React, Node, Java, Spring)'
    ],
    benefits: [
      'Certifications reconnues par l\'industrie',
      'Projets réels appliqués aux défis de votre entreprise',
      'Formateurs certifiés hautement qualifiés'
    ]
  },
  {
    id: 'bases-de-donnees',
    title: 'Bases de Données',
    description: 'Administration d\'excellence, haute disponibilité, audit de performance et gestion de gros volumes de données',
    iconName: 'Database',
    details: [
      'Mise en place d’un agent d’audit de performance base de Données (Oracle, Ms SQL, etc…)',
      'Garantir la disponibilité de performance de base de données avec le système Audit / application correctif erreur DBs',
      'Administration des bases de données Oracle 10g, 11g, 12c, 19c, 21c et 26 AI (Selon les standards de l’éditeur)',
      'Administration des bases de données SQL Server 2005, 2008, 2012, 2016, 2019, 2025 (Selon les standards de l’éditeur)',
      'Administration des bases de données Oracle MySQL (Selon les standards de l’éditeur)',
      'Mise en place Oracle Entreprise Manager 12 et 24 cloud control',
      'Intégration des bases de données MySQL, Oracle, Ms SQL Server dans Oracle Entreprise Manager',
      'Implémentation Veeam 12 et 13 sous Windows et sous Linux',
      'Mise en place Veeam for Oracle RMAN',
      'Configuration et administration du stockage des bases de données (ASM, RAID, etc.)',
      'Optimisation des performances des serveurs de bases de données',
      'Bonne connaissance du serveur de bases de données PostgreSQL',
      'Mise en œuvre des stratégies et politiques de haute disponibilité des bases de données (Oracle, MySQL, PostgreSQL, MongoDB, Ms SQL Server)',
      'Conception, développement et optimisation d’applications reposant sur les bases de données',
      'Management de gros volumes de données',
      'Mise en œuvre des outils d’analyse et de reporting des données',
      'Audit de performance des infrastructures de bases de données',
      'Mise en œuvre de la sécurisation des infrastructures de bases de données',
      'Évaluation des compétences en management des données',
      'Identifications des besoins pour une infrastructure de management des données adaptées aux besoins',
      'Formation en Management de données',
      'Administration du système d’exploitation Solaris 11',
      'Mise en œuvre de la virtualisation, Linux et Windows',
      'Administration des systèmes Linux et Windows',
      'Bonne maîtrise des standards de gestion de projet et de gouvernance de système d’information',
      'Bonne connaissance de suite de gestion de la collaboration'
    ],
    benefits: [
      'Continuité d\'activité maximale avec haute disponibilité multi-SGBD',
      'Garantie de performances et optimisation constante des requêtes',
      'Conformité stricte aux standards des éditeurs (Oracle, Microsoft, Veeam)'
    ]
  },
  {
    id: 'securite',
    title: 'Sécurité',
    description: 'Protégez vos actifs numériques avec nos solutions',
    iconName: 'ShieldCheck',
    details: [
      'Audits de vulnérabilités et tests d\'intrusion (Pen-testing)',
      'Protection des données et chiffrement de bout en bout',
      'Conformité réglementaire (GDPR, APDP Côte d\'Ivoire)',
      'Déploiement de pare-feu applicatifs (WAF) et SOC managed'
    ],
    benefits: [
      'Prévention des cyberattaques et vols de données',
      'Sérénité vis-à-vis des contrôles réglementaires',
      'Supervision proactive des menaces 24/7'
    ]
  },
  {
    id: 'architecture',
    title: 'Architecture',
    description: 'Concevez des solutions robustes et évolutives',
    iconName: 'Cpu',
    details: [
      'Conception d\'architectures Cloud Native et Microservices',
      'Refactorisation de monolithes vers des conteneurs (Docker, Kubernetes)',
      'Implémentation de pipelines CI/CD automatisés',
      'Modernisation des systèmes d\'information d\'entreprises'
    ],
    benefits: [
      'Capacité à absorber une forte montée en charge',
      'Mises à jour rapides sans interruption de service',
      'Optimisation significative des coûts d\'infrastructure'
    ]
  }
];

export interface ExpertiseDomain {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export const SOLUTIONS_EXPERTISE_DOMAINS: ExpertiseDomain[] = [
  {
    id: 'infra-it',
    title: 'INFRASTRUCTURE IT',
    description: 'Conception, installation et maintenance de vos équipements, serveurs et réseaux.',
    iconName: 'Server'
  },
  {
    id: 'cloud-saas',
    title: 'CLOUD & SAAS',
    description: 'Hébergement sécurisé, solutions collaboratives et services cloud adaptés à vos besoins.',
    iconName: 'Cloud'
  },
  {
    id: 'securite',
    title: 'SÉCURITÉ',
    description: 'Protection de vos données, pare-feu, sauvegarde et continuité d\'activité assurées.',
    iconName: 'Shield'
  },
  {
    id: 'support-maintenance',
    title: 'SUPPORT & MAINTENANCE',
    description: 'Assistance technique réactive 24/7 et maintenance préventive pour une disponibilité optimale.',
    iconName: 'Headphones'
  },
  {
    id: 'conseil-accompagnement',
    title: 'CONSEIL & ACCOMPAGNEMENT',
    description: 'Audit, stratégie IT et accompagnement dans vos projets de transformation digitale.',
    iconName: 'TrendingUp'
  }
];

export const SOLUTIONS_DATA: SolutionItem[] = [
  {
    id: 'gestion-integree',
    title: 'Plateforme de Gestion Intégrée',
    description: 'Solution complète pour la gestion des ressources humaines, financières et opérationnelles',
    iconName: 'LayoutDashboard',
    badge: 'Incontournable PME',
    features: [
      'Interface utilisateur intuitive',
      'Intégration avec systèmes existants',
      'Rapports personnalisables',
      'Accès multi-appareils'
    ],
    demoDetails: 'Découvrez comment centraliser la paie, le suivi de trésorerie, la gestion des stocks et la facturation dans un portail unifié.'
  },
  {
    id: 'app-mobile-securisee',
    title: 'Application Mobile Sécurisée',
    description: 'Application mobile native avec authentification biométrique et chiffrement de bout en bout',
    iconName: 'Smartphone',
    badge: 'Sécurité Maximale',
    features: [
      'Authentification biométrique',
      'Chiffrement AES-256',
      'Synchronisation hors ligne',
      'Notifications push sécurisées'
    ],
    demoDetails: 'Une solution mobile haute sécurité idéale pour les banques, fintechs et entreprises nécessitant le traitement de transactions confidentielles.'
  },
  {
    id: 'cloud-hybride',
    title: 'Infrastructure Cloud Hybride',
    description: 'Architecture cloud flexible combinant services publics et privés pour optimiser les coûts',
    iconName: 'Cloud',
    badge: 'Haute Disponibilité',
    features: [
      'Déploiement multi-cloud',
      'Auto-scaling intelligent',
      'Récupération après sinistre',
      'Monitoring en temps réel'
    ],
    demoDetails: 'Combinez le contrôle du cloud privé et l\'élasticité d\'AWS / GCP pour réduire jusqu\'à 40% vos coûts d\'hébergement.'
  },
  {
    id: 'securite-avancee',
    title: 'Système de Sécurité Avancé',
    description: 'Solution de sécurité complète avec détection d\'intrusion et protection des données',
    iconName: 'Lock',
    badge: 'IA Détection',
    features: [
      'Pare-feu de nouvelle génération',
      'Analyse comportementale AI',
      'Protection DDoS',
      'Conformité réglementaire'
    ],
    demoDetails: 'Analysez en temps réel l\'ensemble du trafic réseau et bloquez automatiquement les anomalies grâce à nos algorithmes d\'analyse IA.'
  }
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'gestion-hospitaliere',
    title: 'Système de gestion hospitalière',
    category: 'Architecture',
    description: 'Plateforme intégrée pour la gestion des patients et des ressources médicales',
    longDescription: 'Informatisation complète du parcours de soin, depuis la prise de rendez-vous et la consultation médicale jusqu\'au suivi de la pharmacie et de la facturation. Permet une réduction de 65% du temps d\'attente des patients.',
    technologies: ['React', 'Node.js', 'PostgreSQL'],
    image: hospitalImg,
    clientSector: 'Santé & Médical',
    impactMetrics: ['+65% d\'efficacité administrative', '100k+ dossiers patients gérés', '99.9% de disponibilité'],
    galleryImages: [
      { url: hospitalImg, caption: 'Vue globale du Tableau de bord médical et de la gestion des lits' },
      { url: hospitalImg, caption: 'Dossier patient informatisé et suivi des ordonnances' },
      { url: hospitalImg, caption: 'Gestion de la pharmacie centrale et des stocks de médicaments' }
    ]
  },
  {
    id: 'app-bancaire',
    title: 'Application bancaire sécurisée',
    category: 'Sécurité',
    description: 'Solution de transfert d\'argent avec cryptage de bout en bout',
    longDescription: 'Conception d\'un moteur de paiements mobiles et d\'opérations bancaires avec authentification multifacteur et chiffrement matériel HSM, conforme aux normes bancaires UEMOA.',
    technologies: ['Java', 'Spring Boot', 'Oracle'],
    image: bankingImg,
    clientSector: 'Finance & Banque',
    impactMetrics: ['50M+ FCFA de flux sécurisés / jour', '0 faille de sécurité', 'Validation sous 1.2 seconde'],
    galleryImages: [
      { url: bankingImg, caption: 'Interface client de transfert instantané et validation biométrique' },
      { url: bankingImg, caption: 'Portail d\'administration de conformité et détection de fraude' }
    ]
  },
  {
    id: 'elearning',
    title: 'Plateforme e-learning',
    category: 'Formation',
    description: 'Système d\'apprentissage en ligne avec suivi des compétences',
    longDescription: 'Plateforme de formation à distance avec visioconférence intégrée, exercices interactifs, évaluation continue et délivrance automatique de certificats numérotés.',
    technologies: ['Vue.js', 'Firebase', 'MongoDB'],
    image: elearningImg,
    clientSector: 'Éducation & Formation',
    impactMetrics: ['12 000+ étudiants inscrits', '450+ cours interactifs', 'Taux de satisfaction de 98%'],
    galleryImages: [
      { url: elearningImg, caption: 'Espace d\'apprentissage interactif pour étudiants' },
      { url: elearningImg, caption: 'Tableau de bord de suivi de progression pédagogique' },
      { url: elearningImg, caption: 'Module d\'évaluation en ligne et certification' }
    ]
  },
  {
    id: 'dashboard-analytique',
    title: 'Dashboard analytique',
    category: 'Bases de Données',
    description: 'Interface de visualisation de données en temps réel',
    longDescription: 'Supervision décisionnelle centralisée agrégeant les données de multiples magasins et entrepôts pour fournir une cartographie en temps réel du chiffre d\'affaires et des niveaux de stock.',
    technologies: ['React', 'D3.js', 'PostgreSQL'],
    image: analyticsImg,
    clientSector: 'Commerce & Logistique',
    impactMetrics: ['Visualisation de 2M+ transactions/jour', 'Gains de temps sur rapports: 4h -> 2 min', 'Prise de décision accélérée'],
    galleryImages: [
      { url: analyticsImg, caption: 'Analyse prédictive des ventes et KPI financiers' },
      { url: analyticsImg, caption: 'Cartographie géographique de distribution' },
      { url: analyticsImg, caption: 'Module de configuration de rapports sur-mesure' }
    ]
  }
];

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: 'aissata-diabate',
    author: 'Aïssata Diabaté',
    role: 'Gérante',
    company: 'Restaurant Le Baoulé',
    location: 'Abidjan',
    initials: 'AD',
    rating: 5,
    quote: '"Grâce à ARYVOK, nous avons mis en place un système de gestion des commandes en ligne. Nos ventes ont augmenté et nos clients adorent la simplicité du service."'
  },
  {
    id: 'koffi-tanoh',
    author: 'Koffi Tanoh',
    role: 'Propriétaire',
    company: 'Boutique Mode Élégance',
    location: 'Bondoukou',
    initials: 'KT',
    rating: 5,
    quote: '"L’équipe ARYVOK nous a aidés à créer notre boutique en ligne. Aujourd’hui, nos clients de toute la Côte d’Ivoire peuvent acheter nos vêtements directement depuis le site."'
  },
  {
    id: 'yao-marcel',
    author: 'Yao Marcel',
    role: 'Chef du Service Informatique',
    company: 'Mairie de Yamoussoukro',
    location: 'Yamoussoukro',
    initials: 'YM',
    rating: 5,
    quote: '"ARYVOK a modernisé notre système de gestion administrative. Nos équipes travaillent désormais plus efficacement grâce à la digitalisation des services."'
  },
  {
    id: 'clarisse-nguessan',
    author: 'Clarisse N\'Guessan',
    role: 'Directrice',
    company: 'École Les Pépinières',
    location: 'Abidjan',
    initials: 'CN',
    rating: 5,
    quote: '"Nous avons confié à ARYVOK la création d’une plateforme de suivi des élèves. Les parents et enseignants peuvent désormais échanger en ligne, ce qui a renforcé la communication."'
  }
];
