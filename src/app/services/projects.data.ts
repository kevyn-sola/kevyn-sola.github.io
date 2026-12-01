import { Project } from './projects.service';

export const PROJECTS: Project[] = [
  {
    id: 'kanban',
    label: 'Projet personnel · Java Spring Boot',
    title: 'Kanban & Roadmap client',
    year: '2026',
    tagline: 'Application Kanban avec génération automatique de roadmaps client, partageables via URL publique ou protégée par mot de passe.',
    mainTechs: ['Java', 'Spring Boot', 'Angular', 'TypeScript'],
    allTechs: ['Spring Security', 'Spring Data JPA', 'PostgreSQL', 'Docker'],
    role: 'Conception & développement',
    gallery: [
      { src: 'assets/projects/kanban/boards.webp', alt: 'Liste des boards, regroupés par catégorie' },
      { src: 'assets/projects/kanban/board-kanban.webp', alt: 'Board Kanban : colonnes, priorités et catégories' },
      { src: 'assets/projects/kanban/roadmap.webp', alt: 'Roadmap client générée depuis le board' },
      { src: 'assets/projects/kanban/partage-roadmap.webp', alt: 'Partage de la roadmap : lien avec expiration et mot de passe' },
      { src: 'assets/projects/kanban/roadmap-partagee.webp', alt: 'Roadmap partagée, vue client en lecture seule' },
    ],
    caseStudy: {
      context: `Projet personnel pour pratiquer l'écosystème Spring Boot de bout en bout : sécurisation des endpoints, persistance, conteneurisation.`,
      decisions: [
        `Stack choisie pour apprendre l'écosystème Spring, en n'utilisant que les briques dont le projet avait besoin : Spring Security pour l'authentification, Spring Data JPA / Hibernate pour la persistance`,
        `Roadmaps client générées depuis les boards, partageables via URL publique ou protégée par mot de passe`,
        `API REST Spring Boot (Spring Web), architecture Controller / Service / Repository, build Maven`,
        `Authentification Spring Security + JWT, avec des niveaux d'accès public / protégé`,
        `Persistance Spring Data JPA / Hibernate et validation Spring Validation, base PostgreSQL`,
        `Frontend Angular : gestion des boards, drag-and-drop des tâches, vue roadmap dédiée`,
        `Conteneurisation Docker Compose : API, frontend et base de données`,
      ],
      // TODO (optionnel) : ce que ce projet t'a appris sur Spring Boot.
      results: [
        `Projet d'entraînement, en développement local`,
        `Dépôt bientôt ouvert en public sur GitHub, après nettoyage`,
      ],
    },
  },
  {
    id: 'mariage',
    label: 'Projet personnel · Fullstack',
    title: 'Gestion de mariage DIY',
    year: '2026',
    tagline: 'Solution pour organiser son mariage : site vitrine NextJS et application Angular / NestJS / PostgreSQL, conteneurisée avec Docker et déployée via GitHub Actions.',
    mainTechs: ['Angular', 'TypeScript', 'NestJS', 'NextJS'],
    allTechs: ['PostgreSQL', 'Prisma ORM', 'Docker', 'GitHub Actions'],
    role: 'Conception & développement',
    caseStudy: {
      context: `Une solution pour organiser son mariage soi-même, pensée comme un produit à part entière : un site vitrine pour présenter la solution, et l'application de gestion elle-même.`,
      decisions: [
        `Deux dépôts séparés, car les objectifs diffèrent : le site vitrine en NextJS est léger, sert à amener vers l'application et ne bougera presque plus une fois terminé ; l'essentiel du travail se fait sur l'application`,
        `Application : front Angular (composants standalone), backend NestJS, base PostgreSQL avec Prisma ORM (migrations, relations, transactions)`,
        `NestJS plutôt que Spring Boot : je voulais livrer vite, et j'étais encore en apprentissage sur Java. TypeScript de bout en bout, avec des outils que je maîtrisais déjà : Prisma au lieu de JPA / Hibernate, authentification JWT au lieu de Spring Security`,
        `Même architecture côté backend que côté Angular : modules, injection de dépendances, décorateurs, guards, pipes`,
        `Le tout conteneurisé avec Docker, avec une CI/CD via GitHub Actions`,
        `Application mobile en roadmap (Ionic / Capacitor), connectée à l'API NestJS`,
      ],
      // TODO (optionnel) : ce que l'utilisation réelle a révélé et qui motive la refonte.
      results: [
        `Prototype conçu puis utilisé pour mon propre mariage : la solution a été éprouvée en conditions réelles`,
        `Application en cours de refonte, à partir de ce retour d'expérience`,
        `Site vitrine presque terminé, bientôt mis en production pour commencer à travailler le référencement (SEO)`,
      ],
    },
  },
  {
    id: 'fcgm',
    label: 'Kalisport · Production',
    title: 'Application FCGM Champions League',
    year: '2026',
    tagline: 'Application mobile dédiée au tournoi de Guipry-Messac : suivi des phases, résultats en temps réel, carte interactive et statistiques RGPD.',
    mainTechs: ['Angular', 'TypeScript', 'PHP', 'Ionic', 'Capacitor'],
    allTechs: ['MariaDB', 'Gradle', 'XCode', 'Android Studio'],
    role: 'Développement, déploiement et relation client',
    visual: 'assets/projects/fcgm/cover.webp',
    caseStudy: {
      context: `Le tournoi FCGM Champions League de Guipry-Messac avait besoin d'une application pour suivre les phases, les résultats et se repérer sur le site, utilisable par tous les participants sans friction.`,
      // TODO : qui a pris ces décisions (toi, l'équipe, le client) ? avec quelles contraintes (délai, budget) ?
      decisions: [
        `Aucune authentification explicite : un identifiant anonyme généré au premier lancement, conforme RGPD`,
        `Recréée de zéro plutôt que dérivée de l'application Kalisport, en composants standalone (dernières versions d'Angular), là où l'application Kalisport repose sur des NgModules`,
        `Couplée à Mark, le logiciel de gestion de tournoi de Kalisport`,
        `Suivi des phases de qualification et finales : programme par jour, résultats en direct`,
        `Favoris et notifications pour suivre ses clubs`,
        `Carte interactive du site : terrains, restauration, bars, parking, partenaires, zone bénévoles`,
      ],
      // TODO : chiffres de l'étude d'impact (téléchargements, utilisateurs pendant le tournoi…).
      results: [
        `Étude d'impact complète avec statistiques de fréquentation et d'usage`,
        `Publiée sur l'App Store (Xcode) et Google Play (Android Studio, Gradle)`,
      ],
    },
  },
  {
    id: 'kalisport',
    label: 'Kalisport · Web, mobile et API · Production',
    title: 'Plateforme Kalisport',
    year: '2023 – 2026',
    tagline: 'CRM-ERP web, sites vitrines et application mobile pour les associations sportives. +300 000 utilisateurs actifs.',
    mainTechs: ['PHP', 'Angular', 'TypeScript', 'Ionic', 'Capacitor'],
    allTechs: ['Smarty', 'jQuery', 'MariaDB', 'GitHub', 'Gradle', 'XCode', 'Android Studio'],
    role: 'Développement full stack (web, mobile, API), conception et développement de la majeure partie de l\'application mobile',
    gallery: [
      { src: 'assets/projects/kalisport/dashboard.webp', alt: 'Back-office : tableau de bord d\'un membre' },
      { src: 'assets/projects/kalisport/boutique.webp', alt: 'Back-office : synthèse de la boutique du club' },
      { src: 'assets/projects/kalisport/statistiques.webp', alt: 'Back-office : statistiques des adhérents' },
      { src: 'assets/projects/kalisport/mobile.webp', alt: 'Application mobile : accueil et convocation à un match' },
    ],
    caseStudy: {
      context: `Plateforme pour les associations sportives : un CRM-ERP web (membres, comptabilité, sponsoring, licences, convocations, boutique, stages, tournois, billetterie), des sites vitrines à thèmes modulables connectés au back-office, et une application mobile pour les licenciés. Les données de plusieurs fédérations (FFBB, FFF) y sont centralisées. Les priorités viennent d'une roadmap ouverte aux clients : les associations votent pour les évolutions depuis leur back-office.`,
      // TODO : signaux de lead — taille de l'équipe, arbitrages que tu as portés,
      // accompagnement d'autres devs. Ajouter le « pourquoi » des décisions.
      decisions: [
        `Web : nouvelles fonctionnalités, maintenance et refontes ponctuelles du CRM-ERP (PHP, Smarty, jQuery), avec des gains de performance`,
        `Mobile : conception et développement de la majeure partie de l'application Kalisport (Angular en NgModules, Ionic, Capacitor), prévue pour être déclinée en marque blanche pour les clubs qui en ont besoin (autonomie, fan service…)`,
        `Données : modélisation d'un hub des fédérations sportives et API REST en PHP qui centralisent leurs données`,
        `Temps réel : tentatives de mise en place, non abouties en production : messagerie temps réel avec RabbitMQ, monitoring avec Grafana / Prometheus. Prise en main de ces outils.`,
        `Les contraintes et priorités de l'infrastructure ne permettaient pas de les passer en production : à la place, un rendu quasi temps réel avec de l'asynchrone, les signals Angular et des observables`,
        `Sécurité : application des standards OWASP dans le développement`,
        `Équipe : cadrage des projets, maquettes Figma, templates de PR et d'issues, onboarding des nouveaux arrivants`,
      ],
      results: [
        `+300 000 utilisateurs actifs`,
        `Application publiée sur l'App Store (Xcode) et Google Play (Android Studio, Gradle), avec un suivi post-lancement`,
      ],
    },
  },
];
