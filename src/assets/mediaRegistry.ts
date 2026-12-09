export interface MediaAsset {
  readonly id: string;
  readonly src: string;
  readonly alt: string;
  readonly aspectRatio: '16/9' | '4/3';
  readonly caption?: string;
}

export const MEDIA_ASSETS = {
  officialLogo: {
    id: 'official-logo',
    src: '/assets/aistudio/Logo_technologique_SIBICO_en_bleu_et_or_140e8113.png',
    alt: "SIBICO TECHNOLOGIES — L'innovation au service du développement.",
    aspectRatio: '16/9',
  },
  officialBanner: {
    id: 'official-banner',
    src: '/src/assets/images/sibico_banner_clean_1796779030565.jpg',
    alt: 'Équipe d’ingénieurs SIBICO TECHNOLOGIES travaillant sur des solutions numériques innovantes',
    aspectRatio: '16/9',
    caption: 'SIBICO TECHNOLOGIES — L’innovation au service du développement.',
  },
  officialPoster: {
    id: 'official-poster',
    src: '/assets/aistudio/SIBICO_Technologies___l_innovation_au_service_du_d_veloppement_1a5a6b46.png',
    alt: 'Plaquette institutionnelle grand format de SIBICO TECHNOLOGIES — Innover, Développer, Accompagner',
    aspectRatio: '4/3',
    caption: 'SIBICO TECHNOLOGIES — Innover · Développer · Accompagner · Guinée · Afrique · International.',
  },
  heroTechTeam: {
    id: 'hero-tech-team',
    src: '/src/assets/images/hero_tech_team_bright_1796726414927.jpg',
    alt: 'Ingénieurs logiciels collaborant dans un espace technologique lumineux',
    aspectRatio: '16/9',
    caption: 'Ingénierie numérique et conception logicielle.',
  },
  heroArchitecture: {
    id: 'hero-architecture',
    src: '/src/assets/images/hero_sibico_architecture_1796725940734.jpg',
    alt: 'Architecture institutionnelle contemporaine de SIBICO TECHNOLOGIES',
    aspectRatio: '16/9',
    caption: 'Solidité institutionnelle et vision internationale.',
  },
  expertiseSoftware: {
    id: 'expertise-software',
    src: '/src/assets/images/expertise_engineering_lab_1796725940371.jpg',
    alt: 'Équipe de développement logiciel et applications',
    aspectRatio: '4/3',
  },
  expertiseItSolutions: {
    id: 'expertise-it-solutions',
    src: '/src/assets/images/expertise_it_infrastructure_1796726415680.jpg',
    alt: 'Ingénierie informatique, réseaux et infrastructures serveurs',
    aspectRatio: '4/3',
  },
  expertiseDigitalDesign: {
    id: 'expertise-digital-design',
    src: '/src/assets/images/expertise_digital_design_1796726415468.jpg',
    alt: 'Studio de design numérique et interfaces UX/UI',
    aspectRatio: '4/3',
  },
  expertiseAiInnovation: {
    id: 'expertise-ai-innovation',
    src: '/src/assets/images/expertise_ai_analytics_1796726415523.jpg',
    alt: 'Intelligence artificielle, données et automatisation',
    aspectRatio: '4/3',
  },
  expertiseAcademy: {
    id: 'expertise-academy',
    src: '/src/assets/images/expertise_academy_training_1796726416101.jpg',
    alt: 'Session de formation informatique et compétences numériques',
    aspectRatio: '4/3',
  },
  expertiseCybersecurity: {
    id: 'expertise-cybersecurity',
    src: '/src/assets/images/infrastructure_cybersecurity_core_1796725939427.jpg',
    alt: 'Centre de supervision cybersécurité et protection des systèmes',
    aspectRatio: '4/3',
  },
  expertiseConsulting: {
    id: 'expertise-consulting',
    src: '/src/assets/images/expertise_consulting_boardroom_1796726416095.jpg',
    alt: 'Conseil technologique et accompagnement de la transformation digitale',
    aspectRatio: '4/3',
  },
  globalConnectivity: {
    id: 'global-connectivity',
    src: '/src/assets/images/africa_global_connectivity_1796725939886.jpg',
    alt: 'Quartier d’affaires ouest-africain ouvert sur les échanges internationaux',
    aspectRatio: '16/9',
    caption: 'Ancrage en Guinée et en Afrique, rayonnement international.',
  },
} as const satisfies Record<string, MediaAsset>;
