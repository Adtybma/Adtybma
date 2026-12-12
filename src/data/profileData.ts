export interface TechBadgeItem {
  name: string;
  badgeUrl: string;
  domain: 'Cloud & Ops' | 'Web & Languages' | 'Mobile & Tooling';
  note: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  scope: string;
  description: string;
  highlights?: string[];
}

export interface ProjectShowcaseItem {
  id: string;
  name: string;
  category: 'Platform' | 'Productivity' | 'FinTech & Media';
  subtitle: string;
  cardImage: string;
  href: string;
  linkLabel: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}

export const PROFILE_IDENTITY = {
  displayName: 'Adtybma',
  handle: 'Adtybma',
  headline: 'IT Operations | Cloud Computing | AI | Technology',
  tagline: 'Building Technology. Connecting Innovation. Solving Real-World Problems.',
  avatarUrl: 'https://avatars.githubusercontent.com/u/106960514?v=4',
  portfolioUrl: 'https://adtybma.github.io',
  portfolioRepoUrl: 'https://github.com/Adtybma/Adtybma.github.io',
  linkedinUrl: 'https://linkedin.com/in/adtybma',
  githubUrl: 'https://github.com/Adtybma',
};

export const TECH_BADGES: TechBadgeItem[] = [
  {
    name: 'Google Cloud',
    badgeUrl: 'https://img.shields.io/badge/Google_Cloud-0B1120?style=for-the-badge&logo=googlecloud&logoColor=38BDF8',
    domain: 'Cloud & Ops',
    note: 'Cloud infrastructure, hands-on lab facilitation, and scalable cloud computing workflows.',
  },
  {
    name: 'Firebase',
    badgeUrl: 'https://img.shields.io/badge/Firebase-0B1120?style=for-the-badge&logo=firebase&logoColor=22D3EE',
    domain: 'Cloud & Ops',
    note: 'Cloud-backed application data, authentication, and real-time web/mobile integration.',
  },
  {
    name: 'GitHub',
    badgeUrl: 'https://img.shields.io/badge/GitHub-0B1120?style=for-the-badge&logo=github&logoColor=E2E8F0',
    domain: 'Mobile & Tooling',
    note: 'Source hosting, collaborative repositories, and GitHub Pages deployment.',
  },
  {
    name: 'Git',
    badgeUrl: 'https://img.shields.io/badge/Git-0B1120?style=for-the-badge&logo=git&logoColor=A855F7',
    domain: 'Mobile & Tooling',
    note: 'Distributed version control and structured release workflows.',
  },
  {
    name: 'Android Studio',
    badgeUrl: 'https://img.shields.io/badge/Android_Studio-0B1120?style=for-the-badge&logo=androidstudio&logoColor=38BDF8',
    domain: 'Mobile & Tooling',
    note: 'Native Android application development, debugging, and emulator testing.',
  },
  {
    name: 'React',
    badgeUrl: 'https://img.shields.io/badge/React-0B1120?style=for-the-badge&logo=react&logoColor=22D3EE',
    domain: 'Web & Languages',
    note: 'Component-driven web interfaces and interactive digital portfolio experiences.',
  },
  {
    name: 'TypeScript',
    badgeUrl: 'https://img.shields.io/badge/TypeScript-0B1120?style=for-the-badge&logo=typescript&logoColor=38BDF8',
    domain: 'Web & Languages',
    note: 'Type-safe frontend and utility development for maintainable web platforms.',
  },
  {
    name: 'Java',
    badgeUrl: 'https://img.shields.io/badge/Java-0B1120?style=for-the-badge&logo=openjdk&logoColor=A855F7',
    domain: 'Web & Languages',
    note: 'Object-oriented programming and foundational Android/software systems.',
  },
  {
    name: 'Kotlin',
    badgeUrl: 'https://img.shields.io/badge/Kotlin-0B1120?style=for-the-badge&logo=kotlin&logoColor=A855F7',
    domain: 'Mobile & Tooling',
    note: 'Modern, concise Android mobile application engineering.',
  },
  {
    name: 'Python',
    badgeUrl: 'https://img.shields.io/badge/Python-0B1120?style=for-the-badge&logo=python&logoColor=38BDF8',
    domain: 'Web & Languages',
    note: 'Scripting, applied AI exploration, and operational automation utilities.',
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'kemendikbud',
    role: 'Help Desk Intern',
    organization: 'Ministry of Education and Culture Indonesia',
    period: '2014–2015',
    scope: 'Government Internship · 6 Months',
    description:
      'Supported national online exam preparation by setting up server networks, converting exam questions, and distributing packages to school networks across Indonesia.',
  },
  {
    id: 'peparnas-xvii',
    role: 'IT Volunteer Coordinator',
    organization: 'PEPARNAS XVII Indonesia',
    period: '2024',
    scope: 'National Paralympic Week XVII',
    description:
      'Coordinated and guided IT volunteers to execute tasks accurately and served as a liaison and data verifier for HR.',
  },
  {
    id: 'intl-sporting-events',
    role: 'Technology & IT Operations',
    organization: 'International Sporting Events',
    period: '2023–2026',
    scope: 'Global Championships',
    description:
      'FIFA U-17 World Cup Indonesia (2023 — Volunteer IT): checked internet and CCTV networks and acted as interpreter for FIFA technical and security teams over a 1-month deployment.',
    highlights: [
      'FIFA U-17 World Cup Indonesia (2023) — Volunteer IT (1-month deployment, internet & CCTV network checks, technical/security interpreter)',
      'Formula E Jakarta, Indonesia (2025) — Volunteer (Gaming Arena)',
      "FIVB Women's U21 World Championship (2025) — Liaison Officer",
      'FIG Gymnastics World Championships (2025) — Games Operation Volunteer',
      'Asian Games Nagoya, Japan (2026) — Gymnastics Competition Operation Volunteer',
    ],
  },
];

export const PROJECT_SHOWCASE: ProjectShowcaseItem[] = [
  {
    id: 'aditya-portfolio',
    name: 'Aditya Portfolio',
    category: 'Platform',
    subtitle: 'Personal Platform · TypeScript',
    cardImage: '/assets/card-portfolio.svg',
    href: 'https://github.com/Adtybma/Adtybma.github.io',
    linkLabel: 'Repository',
    secondaryHref: 'https://adtybma.github.io',
    secondaryLabel: 'Live Site',
  },
  {
    id: 'znth-doctflex',
    name: 'ZNTH DoctFlex',
    category: 'Productivity',
    subtitle: 'Productivity & Docs',
    cardImage: '/assets/card-znth-doctflex.svg',
    href: 'https://adtybma.github.io/#projects',
    linkLabel: 'ZNTH Initiative · Portfolio Showcase',
  },
  {
    id: 'znth-monbook',
    name: 'ZNTH MonBook',
    category: 'FinTech & Media',
    subtitle: 'Mobile & FinTech',
    cardImage: '/assets/card-znth-monbook.svg',
    href: 'https://adtybma.github.io/#projects',
    linkLabel: 'ZNTH Initiative · Portfolio Showcase',
  },
  {
    id: 'znth-music',
    name: 'ZNTH Music',
    category: 'FinTech & Media',
    subtitle: 'Media & Utilities',
    cardImage: '/assets/card-znth-music.svg',
    href: 'https://adtybma.github.io/#projects',
    linkLabel: 'ZNTH Initiative · Portfolio Showcase',
  },
  {
    id: 'znth-seo',
    name: 'ZNTH SEO',
    category: 'Productivity',
    subtitle: 'Web & Search',
    cardImage: '/assets/card-znth-seo.svg',
    href: 'https://adtybma.github.io/#projects',
    linkLabel: 'ZNTH Initiative · Portfolio Showcase',
  },
  {
    id: 'znth-btc',
    name: 'ZNTH BTC',
    category: 'FinTech & Media',
    subtitle: 'Asset Monitoring',
    cardImage: '/assets/card-znth-btc.svg',
    href: 'https://adtybma.github.io/#projects',
    linkLabel: 'ZNTH Initiative · Portfolio Showcase',
  },
];

export const ANALYTICS_URLS = {
  stats:
    'https://github-readme-stats.vercel.app/api?username=Adtybma&show_icons=true&theme=tokyonight&hide_border=true&bg_color=070B19&title_color=38BDF8&icon_color=A855F7&text_color=CBD5E1',
  topLangs:
    'https://github-readme-stats.vercel.app/api/top-langs/?username=Adtybma&layout=compact&theme=tokyonight&hide_border=true&bg_color=070B19&title_color=38BDF8&text_color=CBD5E1',
  streak:
    'https://streak-stats.demolab.com/?user=Adtybma&theme=tokyonight&hide_border=true&background=070B19&ring=38BDF8&fire=A855F7&currStreakLabel=22D3EE',
  summaryCard:
    'https://github-profile-summary-cards.vercel.app/api/cards/profile-details?username=Adtybma&theme=tokyonight',
  heatmap: 'https://ghchart.rshah.org/38BDF8/Adtybma',
};
