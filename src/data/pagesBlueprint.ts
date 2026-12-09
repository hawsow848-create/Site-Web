export interface ActivityDomain {
  readonly index: string;
  readonly id: string;
  readonly title: string;
  readonly summary: string;
  readonly deliverables: readonly string[];
  readonly spanWide?: boolean;
}

export const CORE_ACTIVITIES: readonly ActivityDomain[] = [
  {
    index: '01',
    id: 'logiciels-applications',
    title: 'Développement de logiciels et applications',
    summary:
      'Conception et ingénierie d’applications web, mobiles et métiers conçues pour la fiabilité opérationnelle et la pérennité.',
    deliverables: [
      'Architectures web et plateformes métiers sur mesure',
      'Applications mobiles multiplateformes et portails clients',
      'Interfaces d’administration et intégration d’API',
    ],
    spanWide: true,
  },
  {
    index: '02',
    id: 'ingenierie-it',
    title: 'Ingénierie informatique et solutions IT',
    summary:
      'Structuration d’infrastructures systèmes, réseaux et environnements de production adaptés aux exigences de continuité de service.',
    deliverables: [
      'Architecture systèmes, serveurs et cloud hybride',
      'Modernisation et interconnexion de systèmes d’information',
      'Supervision et maintien en condition opérationnelle',
    ],
  },
  {
    index: '03',
    id: 'design-numerique',
    title: 'Design numérique et communication',
    summary:
      'Création d’expériences utilisateurs rigoureuses, systèmes graphiques institutionnels et supports de communication digitale.',
    deliverables: [
      'Recherche UX, prototypage et interfaces UI accessibles',
      'Identités visuelles numériques et design systems',
      'Dispositifs de présence digitale institutionnelle',
    ],
  },
  {
    index: '04',
    id: 'ia-innovation',
    title: 'Intelligence artificielle et innovation',
    summary:
      'Déploiement pragmatique de solutions d’analyse de données, d’automatisation et d’aide à la décision appliquées aux contextes métiers.',
    deliverables: [
      'Automatisation intelligente des processus documentaires',
      'Analyse prédictive et structuration de données décisionnelles',
      'Prototypage rapide et validation de cas d’usage IA',
    ],
  },
  {
    index: '05',
    id: 'formation-technologique',
    title: 'Formation technologique',
    summary:
      'Montée en compétence des équipes techniques et des décideurs à travers des parcours structurés et orientés pratique.',
    deliverables: [
      'Programmes de formation en génie logiciel et architecture IT',
      'Sensibilisation des collaborateurs aux usages numériques et IA',
      'Transfert de compétences lors de la livraison des projets',
    ],
  },
  {
    index: '06',
    id: 'cybersecurite',
    title: 'Cybersécurité',
    summary:
      'Protection des actifs numériques, évaluation des risques et durcissement des environnements logiciels et infrastructures.',
    deliverables: [
      'Revue d’architecture sécurisée et analyse de vulnérabilités',
      'Politiques de contrôle d’accès et gouvernance des données',
      'Accompagnement à la résilience et continuité d’activité',
    ],
  },
  {
    index: '07',
    id: 'conseil-transformation',
    title: 'Conseil et transformation digitale',
    summary:
      'Accompagnement stratégique des directions générales et institutionnelles dans la modernisation de leurs processus et services.',
    deliverables: [
      'Schémas directeurs numériques et audit d’organisation',
      'Assistance à maîtrise d’ouvrage (AMOA) et cahiers des charges',
      'Pilotage du changement et gouvernance de portefeuilles IT',
    ],
    spanWide: true,
  },
];

export interface MarketPresence {
  readonly code: string;
  readonly region: string;
  readonly focus: string;
}

export const MARKET_PRESENCE: readonly MarketPresence[] = [
  {
    code: '01',
    region: 'Guinée',
    focus:
      'Ancrage opérationnel national au service des institutions publiques, des entreprises locales et des projets structurants.',
  },
  {
    code: '02',
    region: 'Afrique',
    focus:
      'Déploiement de solutions interopérables adaptées aux réalités économiques, réglementaires et techniques du continent.',
  },
  {
    code: '03',
    region: 'International',
    focus:
      'Collaboration avec des partenaires et donneurs d’ordre internationaux selon les standards d’ingénierie les plus exigeants.',
  },
];

export interface PageFoundationModule {
  readonly index: string;
  readonly title: string;
  readonly purpose: string;
}

export const PAGE_BLUEPRINTS = {
  about: [
    {
      index: '01',
      title: 'Identité et indépendance technologique',
      purpose:
        'Présentation détaillée de la gouvernance, de l’histoire fondatrice et des principes d’indépendance technique.',
    },
    {
      index: '02',
      title: 'Vision « L’innovation au service du développement. »',
      purpose:
        'Exposition des engagements sociétaux, industriels et territoriaux en Guinée et en Afrique.',
    },
    {
      index: '03',
      title: 'Gouvernance, accréditations et partenariats',
      purpose:
        'Section dédiée aux agréments, certifications et alliances officielles dès leur validation dans siteConfig.',
    },
  ] satisfies readonly PageFoundationModule[],
  solutions: [
    {
      index: '01',
      title: 'Plateformes métiers et administration numérique',
      purpose:
        'Fiches techniques des progiciels, portails institutionnels et modules de gestion développés par SIBICO TECHNOLOGIES.',
    },
    {
      index: '02',
      title: 'Socles cloud, données et automatisation',
      purpose:
        'Présentation des briques d’architecture réutilisables, connecteurs API et outils d’aide à la décision.',
    },
    {
      index: '03',
      title: 'Dispositifs de sécurisation et conformité',
      purpose:
        'Détail des solutions de protection, traçabilité et continuité opérationnelle déployables sur site ou en cloud.',
    },
  ] satisfies readonly PageFoundationModule[],
  realisations: [
    {
      index: '01',
      title: 'Études de cas institutionnelles et publiques',
      purpose:
        'Restitution structurée des contextes, architectures déployées et résultats vérifiés après autorisation de publication.',
    },
    {
      index: '02',
      title: 'Projets d’entreprises privées et industrielles',
      purpose:
        'Présentation des plateformes métiers, outils de pilotage et refontes numériques documentées.',
    },
  ] satisfies readonly PageFoundationModule[],
  actualites: [
    {
      index: '01',
      title: 'Communiqués officiels et vie de l’entreprise',
      purpose:
        'Publication des annonces institutionnelles, lancements de solutions et événements officiels.',
    },
    {
      index: '02',
      title: 'Notes techniques et perspectives sectorielles',
      purpose:
        'Analyses de fond sur le génie logiciel, la cybersécurité, l’intelligence artificielle et la transformation digitale.',
    },
  ] satisfies readonly PageFoundationModule[],
  carrieres: [
    {
      index: '01',
      title: 'Ingénierie logicielle, systèmes et cybersécurité',
      purpose:
        'Publication des postes ouverts en développement, architecture cloud et sécurité des systèmes d’information.',
    },
    {
      index: '02',
      title: 'Design numérique, conseil et formation',
      purpose:
        'Opportunités pour designers UX/UI, consultants AMOA et formateurs technologiques.',
    },
    {
      index: '03',
      title: 'Candidatures spontanées',
      purpose:
        'Canal structuré de réception de profils techniques et fonctionnels via le formulaire de contact.',
    },
  ] satisfies readonly PageFoundationModule[],
} as const;
