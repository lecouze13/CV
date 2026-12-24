import { Component } from '@angular/core';
import { ICONES } from './icones';
import { LOGOS } from './logos';

interface Experience {
  poste: string;
  organisation: string;
  periode: string;
  description: string;
  /** Technologies ou méthodes, affichées en pastilles. */
  technologies: string[];
}

interface Projet extends Experience {
  /** Le site, la fiche Google Play : tout ce qu'on peut ouvrir. */
  liens?: { libelle: string; url: string }[];
}

interface Logiciel {
  nom: string;
  /** Clé dans logos.ts ; sans clé (ou sans logo dans simple-icons), un monogramme est affiché. */
  logo?: string;
  /** Les initiales du monogramme quand il n'y a pas de logo. */
  monogramme?: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  readonly icones = ICONES;
  readonly logos = LOGOS;

  identite = {
    nom: 'Lorenzo GEANO',
    titre: 'Ingénieur informatique',
    sousTitre: 'Conception logicielle et développement web full-stack',
    lieu: 'Marseille, France',
    email: 'lorenzogeano.pro@gmail.com',
    initiales: 'LG'
  };

  liens = [
    { libelle: 'LinkedIn', url: 'https://www.linkedin.com/in/lorenzo-g-45b1a3211/', icone: 'lien' },
    { libelle: 'X (Twitter)', url: 'https://x.com/LorenzoGDev', icone: 'lien' },
    { libelle: 'GitHub', url: 'https://github.com/lecouze13', logo: 'github' }
  ];

  profil =
    "Ingénieur informatique diplômé de Polytech Luminy, je conçois des logiciels et des applications web de bout en bout, des interfaces à la base de données. " +
    "J'exerce en équipe agile avec Scrum sur des projets aéronautiques et je conçois, développe et exploite en parallèle plusieurs sites web publics et trois applications Android, " +
    "avec un soin particulier pour la fiabilité des calculs, les tests automatisés et le référencement naturel.";

  certifications = [
    { titre: 'Scrum Fundamentals Certified (SFC™)', organisme: 'SCRUMstudy', date: 'Octobre 2026', identifiant: '1204107' }
  ];

  langues = [
    { nom: 'Anglais', niveau: 'C1', detail: 'TOEIC : 905 / 990' },
    { nom: 'Espagnol', niveau: 'A2', detail: '' },
    { nom: 'Italien', niveau: 'A2', detail: '' }
  ];

  interets = [
    { nom: 'Sport', icone: 'sport' },
    { nom: 'Nutrition', icone: 'nutrition' },
    { nom: 'Cuisine', icone: 'cuisine' },
    { nom: 'Potager nourricier', icone: 'potager' },
    { nom: 'Lecture', icone: 'lecture' }
  ];

  qualites = ['Patience', 'Calme', 'Rationnel'];

  /** Tous les logiciels, rangés par famille. La clé `logo` renvoie à logos.ts (généré par scripts/generer-logos.mjs). */
  logiciels: { titre: string; items: Logiciel[] }[] = [
    {
      titre: 'Langages',
      items: [
        { nom: 'TypeScript', logo: 'typescript' },
        { nom: 'JavaScript', logo: 'javascript' },
        { nom: 'Java', logo: 'java' },
        { nom: 'PHP', logo: 'php' },
        { nom: 'HTML', logo: 'html' },
        { nom: 'CSS', logo: 'css' }
      ]
    },
    {
      titre: 'Front-end',
      items: [
        { nom: 'Angular', logo: 'angular' },
        { nom: 'React', logo: 'react' },
        { nom: 'Vue.js', logo: 'vue' },
        { nom: 'Quasar', logo: 'quasar' },
        { nom: 'Astro', logo: 'astro' },
        { nom: 'Preact', logo: 'preact' },
        { nom: 'Tailwind CSS', logo: 'tailwind' },
        { nom: 'PrimeNG', logo: 'primeng' },
        { nom: 'Chart.js', logo: 'chartjs' },
        { nom: 'jQuery', logo: 'jquery' },
        { nom: 'Electron', logo: 'electron' },
        { nom: 'Capacitor', logo: 'capacitor' }
      ]
    },
    {
      titre: 'Back-end',
      items: [
        { nom: 'Spring Boot', logo: 'spring' },
        { nom: 'Node.js', logo: 'node' },
        { nom: 'Express', logo: 'express' },
        { nom: 'Django', logo: 'django' },
        { nom: 'JWT', logo: 'jwt' },
        { nom: 'API Gemini', logo: 'gemini' }
      ]
    },
    {
      titre: 'Bases de données',
      items: [
        { nom: 'MySQL', logo: 'mysql' },
        { nom: 'MongoDB', logo: 'mongodb' },
        { nom: 'SQL Server', monogramme: 'SQL' }
      ]
    },
    {
      titre: 'Tests, outils et déploiement',
      items: [
        { nom: 'Git', logo: 'git' },
        { nom: 'GitHub', logo: 'github' },
        { nom: 'Cloudflare', logo: 'cloudflare' },
        { nom: 'Vitest', logo: 'vitest' },
        { nom: 'Playwright', monogramme: 'Pw' },
        { nom: 'Jasmine', logo: 'jasmine' },
        { nom: 'Karma', monogramme: 'Ka' },
        { nom: 'Search Console', logo: 'searchconsole' },
        { nom: 'Apps Script', logo: 'appsscript' }
      ]
    }
  ];

  experiences: Experience[] = [
    {
      poste: 'Ingénieur conception logiciel',
      organisation: 'SCALIAN',
      periode: 'Octobre 2024 - Présent',
      description:
        "Conception et développement de solutions logicielles pour les projets Airbus Hélicoptères : analyse des besoins, conception d'architectures logicielles et implémentation de solutions techniques robustes pour le secteur aéronautique, en équipe agile avec Scrum.",
      technologies: ['Scrum', 'Équipe agile']
    },
    {
      poste: 'Stage ingénieur développement logiciels',
      organisation: 'Airbus Hélicoptères',
      periode: 'Février 2024 - Août 2024',
      description:
        "Application web full-stack de visualisation et d'analyse des paramètres de vol mesurés pour chaque hélicoptère : interface permettant aux ingénieurs de suivre les performances des appareils, avec des tableaux de bord interactifs et des graphiques dynamiques pour faciliter la décision.",
      technologies: ['Vue.js', 'Node.js', 'Quasar', 'SQL Server']
    },
    {
      poste: 'Stage assistant ingénieur',
      organisation: 'CNRS',
      periode: 'Juin 2023 - Août 2023',
      description:
        "Plateforme web de visualisation de l'évolution historique des bâtiments patrimoniaux français : interfaces interactives permettant aux chercheurs de consulter et comparer les transformations architecturales, avec intégration de données historiques et de cartographies dynamiques.",
      technologies: ['JavaScript', 'PHP', 'jQuery', 'HTML / CSS']
    },
    {
      poste: 'Équipier polyvalent',
      organisation: 'McDonald’s',
      periode: 'Février 2022 - Août 2022',
      description: 'Service client en restauration rapide : prise de commandes, préparation, travail en équipe dans un environnement dynamique.',
      technologies: []
    }
  ];

  projets: Projet[] = [
    {
      poste: 'SimulateurFinance',
      organisation: 'Projet personnel',
      periode: 'Novembre 2024 - Présent',
      description:
        "Plus de 250 simulateurs et calculateurs gratuits (prêt immobilier, impôts, salaire brut/net, aides sociales, frais de notaire, auto, santé...) fondés sur les barèmes officiels. Application Angular rendue côté serveur (SSR) avec plus de 2 000 pages prérendues pour le référencement naturel, tests unitaires à chaque build, taux et barèmes lus depuis une source unique et testée, export des résultats. Plusieurs centaines de clics par jour depuis Google (Search Console, septembre 2026).",
      technologies: ['Angular 18 (SSR)', 'TypeScript', 'PrimeNG', 'Chart.js', 'Karma / Jasmine', 'Cloudflare Workers'],
      liens: [
        { libelle: 'simulateurfinance.fr', url: 'https://simulateurfinance.fr' }
      ]
    },
    {
      poste: 'Mnemoz : apprendre et retenir sa culture générale',
      organisation: 'Projet personnel',
      periode: 'Septembre 2026 - Présent',
      description:
        "Plateforme de culture générale en quatre langues (français, anglais, italien, espagnol) : plus de 1 000 quiz classés par thèmes, mini-cours, fiches pays, jeux de géographie, révision espacée, classements, parties en direct et duels. Comptes avec authentification JWT, génération de quiz par IA (Gemini) relue avant publication, filtre anti-injures côté serveur. Pages publiques rendues côté serveur, avec référencement complet (hreflang, JSON-LD, sitemap généré par l'API).",
      technologies: ['Angular 22 (SSR)', 'Spring Boot 3.5', 'MySQL', 'JWT', 'API Gemini', 'WebSocket'],
      liens: [
        { libelle: 'mnemoz.com', url: 'https://mnemoz.com' }
      ]
    },
    {
      poste: 'Calculer de tête : entraînement au calcul mental',
      organisation: 'Projet personnel',
      periode: 'Octobre 2026 - Présent',
      description:
        "Site gratuit d'entraînement au calcul mental, du CP à la Terminale : jeu chronométré, équations, 98 astuces expliquées, test de niveau avec notes de type Elo, défi du jour, jeux de mémoire, mode classe et fiches imprimables avec corrigé. Application Android publiée sur Google Play : parcours de leçons, badges et rappel quotidien. Pages statiques, application installable utilisable hors ligne, progression gardée dans le navigateur sans inscription. Moteur de génération couvert par plus de 3 000 tests unitaires et par des tests de bout en bout.",
      technologies: ['Astro', 'Preact', 'TypeScript', 'Tailwind CSS', 'Capacitor', 'Vitest', 'Playwright', 'Cloudflare'],
      liens: [
        { libelle: 'calculerdetete.fr', url: 'https://calculerdetete.fr' },
        { libelle: 'Application Android', url: 'https://play.google.com/store/apps/details?id=com.calculerdetete.app' }
      ]
    },
    {
      poste: 'Quoisemer : calendrier des semis',
      organisation: 'Projet personnel',
      periode: 'Octobre 2026 - Présent',
      description:
        "Site gratuit qui indique quoi semer, planter et récolter chaque mois selon quatre zones climatiques : plus de 500 pages, des fiches de légumes et d'arbres fruitiers, des tutoriels, des comparatifs et un planificateur de planches. Application Android publiée sur Google Play, en cinq langues : plan du jardin au doigt, journal des cultures et rappels de saison. Les dates de chaque zone se déduisent d'un calendrier de référence par des règles de décalage testées ; les fiches citent leurs sources. Sitemap régénéré à chaque build avec la date de dernière modification de chaque page, build qui échoue si une page indexable manque.",
      technologies: ['Astro', 'TypeScript', 'Tailwind CSS', 'Capacitor', 'Vitest', 'Cloudflare Workers', 'SEO technique'],
      liens: [
        { libelle: 'quoisemer.fr', url: 'https://quoisemer.fr' },
        { libelle: 'Application Android', url: 'https://play.google.com/store/apps/details?id=fr.quoisemer.app' }
      ]
    },
    {
      poste: 'Finance Levels : apprendre la finance par niveaux',
      organisation: 'Projet personnel',
      periode: 'Décembre 2026 - Présent',
      description:
        "Parcours gratuit de 74 leçons en cinq niveaux, du budget aux marchés financiers : un cours de quelques écrans, puis des questions corrigées et expliquées (886 au total), un lexique de 304 mots, un défi par chapitre et une révision espacée des erreurs. Site en cinq langues, avec des leçons propres à chaque pays, et application Android utilisable hors ligne. Le moteur de cours est une bibliothèque partagée, reprise par mes sites de maths et d'informatique.",
      technologies: ['Astro', 'Preact', 'TypeScript', 'Tailwind CSS', 'Capacitor', 'Vitest', 'Playwright'],
      liens: [
        { libelle: 'financelevels.com', url: 'https://financelevels.com' },
        { libelle: 'Application Android', url: 'https://play.google.com/store/apps/details?id=com.financelevels' }
      ]
    },
    {
      poste: 'SEO Crawler : logiciel d’audit SEO',
      organisation: 'Projet personnel',
      periode: 'Novembre 2026 - Présent',
      description:
        "Logiciel de bureau (Linux et Windows) qui explore un site comme un moteur de recherche et en fait l'audit : maillage interne, balises, indexation, sitemap, robots.txt, temps de réponse, 78 règles personnalisables. Il croise le crawl avec Google Search Console (trafic par page et par famille d'URL, inspection d'URL, délai d'indexation, cannibalisation, titres qui ne reprennent pas la requête principale) et se pilote depuis un assistant IA par un serveur MCP. Aucune donnée ne quitte l'ordinateur.",
      technologies: ['Electron', 'Angular 22', 'Node.js', 'API Search Console', 'OAuth 2.0', 'MCP']
    },
    {
      poste: 'Trois sites en version d’essai',
      organisation: 'Projet personnel',
      periode: 'Décembre 2026 - Présent',
      description:
        "Maths Levels (41 leçons) et Info Levels (52 leçons) reprennent le moteur de Finance Levels : test de niveau, exercices générés à volonté et corrigés étape par étape, programmes Python, JavaScript et SQL exécutés dans la page. Mon Rayon conseille un livre parmi 919 à partir de sept questions ou des livres déjà lus.",
      technologies: ['Astro', 'Preact', 'TypeScript', 'MicroPython', 'SQLite', 'Cloudflare Workers'],
      liens: [
        { libelle: 'Maths Levels', url: 'https://maths-levels.lorenzo-geano20.workers.dev' },
        { libelle: 'Info Levels', url: 'https://info-levels.lorenzo-geano20.workers.dev' },
        { libelle: 'Mon Rayon', url: 'https://mon-rayon.lorenzo-geano20.workers.dev' }
      ]
    }
  ];

  formations = [
    { diplome: "École d'ingénieur", etablissement: 'Polytech Luminy, Marseille', periode: 'Septembre 2021 - Septembre 2024' },
    { diplome: 'DUT GEII', etablissement: 'IUT Saint-Jérôme, Marseille', periode: 'Septembre 2018 - Septembre 2020' }
  ];

  readonly annee = new Date().getFullYear();

  /** Ouvre la fenêtre d'impression : « Enregistrer au format PDF » donne le CV en PDF, mis en page pour une feuille A4 (voir @media print). */
  imprimer(): void {
    window.print();
  }
}
