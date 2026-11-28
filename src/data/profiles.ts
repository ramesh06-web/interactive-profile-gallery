import type { PersonProfile } from '../types/profile';

export const PROFILES: PersonProfile[] = [
  {
    id: 'claire-bennett',
    name: 'Claire Bennett',
    role: 'Principal Product Designer',
    department: 'Design Systems',
    location: 'Seattle, WA',
    shortIntro:
      'Crafts expressive, accessible design systems that unite editorial warmth with precision engineering.',
    personalQuote:
      'Great interfaces feel effortless because every subtle contrast, transition, and rhythm was intentional.',
    about: [
      'Claire leads cross-platform design architecture across web and native surfaces, specializing in token-driven visual languages that adapt gracefully to user context and brand expression.',
      'Before joining the studio, she spearheaded multi-brand design tooling for cloud productivity suites and mentored a distributed team of 18 product designers and design technologists.',
    ],
    photoUrl:
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=85',
    photoAlt: 'Portrait of Claire Bennett smiling in a denim jacket against a cerulean blue wall',
    photoCredit: 'Photo via Unsplash',
    skills: [
      'Design Systems',
      'Figma Tokens',
      'WCAG Accessibility',
      'Motion Choreography',
      'Design Engineering',
      'User Research',
    ],
    expertiseAreas: [
      { label: 'System Architecture & Tokens', level: 96 },
      { label: 'Interaction & Motion Design', level: 92 },
      { label: 'Accessibility & Contrast Engineering', level: 94 },
    ],
    experience: [
      {
        role: 'Principal Product Designer',
        company: 'Northstar Interactive',
        period: '2023 – Present',
        location: 'Seattle, WA',
        highlight:
          'Unified 4 legacy component libraries into one adaptive token framework used by 65+ engineers.',
      },
      {
        role: 'Staff Design Systems Lead',
        company: 'Harbor Cloud',
        period: '2020 – 2023',
        location: 'Portland, OR',
        highlight:
          'Cut UI regression defects by 48% through automated visual snapshots and keyboard-first specs.',
      },
    ],
    achievements: [
      {
        title: 'Webby Honoree — Best Visual Design System',
        year: '2024',
        detail: 'Recognized for pioneering adaptive color-contrast tokens in consumer productivity apps.',
      },
      {
        title: 'Speaker at Config & Clarity',
        year: '2023',
        detail: 'Keynote talk on bridging Figma variables with live runtime CSS custom properties.',
      },
    ],
    contact: {
      email: 'claire.bennett@atelierpeople.io',
      website: 'https://clairebennett.design',
      linkedin: 'https://linkedin.com',
      secondaryLabel: 'Dribbble',
      secondaryUrl: 'https://dribbble.com',
    },
    fallbackThemeSeeds: {
      primary: '#0F628A',
      secondary: '#1D4E89',
      accent: '#2B9EB3',
    },
  },
  {
    id: 'maya-lin',
    name: 'Maya Lin-Kowalski',
    role: 'VP of Product Strategy',
    department: 'Product & Growth',
    location: 'New York, NY',
    shortIntro:
      'Turns ambiguous market shifts into high-conviction roadmaps and category-defining digital products.',
    personalQuote:
      'Clarity is a product team’s sharpest competitive advantage—say no early so the right things shine.',
    about: [
      'Maya partners closely with founders, research leads, and engineering directors to shape multi-year product bets from zero-to-one discovery through global enterprise rollout.',
      'Over the past decade she has scaled B2B collaboration platforms from seed stage to 1.4M weekly active teams while cultivating customer-obsessed product squads.',
    ],
    photoUrl:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=85',
    photoAlt: 'Portrait of Maya Lin-Kowalski in a tailored grey blazer beside a warm orange wall',
    photoCredit: 'Photo via Unsplash',
    skills: [
      'Product Vision',
      'Zero-to-One Launches',
      'Pricing & Packaging',
      'Executive Storytelling',
      'Experimentation',
      'Customer Discovery',
    ],
    expertiseAreas: [
      { label: 'Product Strategy & Positioning', level: 97 },
      { label: 'Growth & Retention Loops', level: 90 },
      { label: 'Cross-Functional Leadership', level: 95 },
    ],
    experience: [
      {
        role: 'VP of Product Strategy',
        company: 'Northstar Interactive',
        period: '2022 – Present',
        location: 'New York, NY',
        highlight:
          'Expanded enterprise net dollar retention to 132% through workflow-native collaborative tiers.',
      },
      {
        role: 'Director of Product Management',
        company: 'Verve Metrics',
        period: '2018 – 2022',
        location: 'Boston, MA',
        highlight:
          'Launched self-serve analytics suite adopted by 12,000+ startups within its first 14 months.',
      },
    ],
    achievements: [
      {
        title: 'Product Leader of the Year Finalist',
        year: '2025',
        detail: 'Awarded for scaling a 40-person product & research org across three time zones.',
      },
      {
        title: 'Author, "Signal Over Roadmap"',
        year: '2023',
        detail: 'Widely cited handbook on continuous customer interviewing and outcome-driven OKRs.',
      },
    ],
    contact: {
      email: 'maya.lin@atelierpeople.io',
      website: 'https://mayalin.co',
      linkedin: 'https://linkedin.com',
      secondaryLabel: 'Substack',
      secondaryUrl: 'https://substack.com',
    },
    fallbackThemeSeeds: {
      primary: '#C95B1C',
      secondary: '#9E3E12',
      accent: '#E87E35',
    },
  },
  {
    id: 'andre-okafor',
    name: 'Andre Okafor',
    role: 'Creative Technologist',
    department: 'Interactive Media',
    location: 'Atlanta, GA',
    shortIntro:
      'Blends real-time WebGL shaders, spatial sound, and tactile UI physics into memorable brand stories.',
    personalQuote:
      'Code is a creative medium—when frame pacing and typography click together, the browser feels alive.',
    about: [
      'Andre prototypes next-generation interactive experiences, flagship product launches, and generative art installations that run effortlessly at 60fps across desktop and mobile.',
      'With a background spanning industrial sound design and GPU graphics programming, he thrives at the intersection of playful visual experimentation and rock-solid frontend craft.',
    ],
    photoUrl:
      'https://images.pexels.com/photos/9488401/pexels-photo-9488401.jpeg?auto=compress&cs=tinysrgb&w=900',
    photoAlt: 'Studio portrait of Andre Okafor wearing green attire against an emerald green backdrop',
    photoCredit: 'Photo via Pexels',
    skills: [
      'WebGL & GLSL',
      'Three.js',
      'TypeScript',
      'Canvas 2D',
      'Audio Synthesis',
      'Micro-Interactions',
    ],
    expertiseAreas: [
      { label: 'Creative Coding & Shaders', level: 96 },
      { label: 'Browser Performance Optimization', level: 91 },
      { label: 'Interactive Prototyping', level: 95 },
    ],
    experience: [
      {
        role: 'Lead Creative Technologist',
        company: 'Northstar Interactive',
        period: '2023 – Present',
        location: 'Atlanta, GA',
        highlight:
          'Built real-time interactive product showcases driving 3.1x average session engagement.',
      },
      {
        role: 'Interactive Frontend Developer',
        company: 'Kinetix Lab',
        period: '2019 – 2023',
        location: 'Austin, TX',
        highlight:
          'Delivered 25+ interactive editorial campaigns with sub-second first contentful paint.',
      },
    ],
    achievements: [
      {
        title: 'FWA & Awwwards Site of the Day (3×)',
        year: '2024',
        detail: 'Honored for zero-dependency WebGL storytelling microsites with full keyboard accessibility.',
      },
      {
        title: 'Open Source Maintainer — ChromaPulse',
        year: '2023',
        detail: 'Lightweight image-to-palette extraction library with 4.2k GitHub stars.',
      },
    ],
    contact: {
      email: 'andre.okafor@atelierpeople.io',
      website: 'https://andreokafor.studio',
      linkedin: 'https://linkedin.com',
      secondaryLabel: 'GitHub',
      secondaryUrl: 'https://github.com',
    },
    fallbackThemeSeeds: {
      primary: '#227C47',
      secondary: '#175933',
      accent: '#34A865',
    },
  },
  {
    id: 'hana-takahashi',
    name: 'Hana Takahashi',
    role: 'Staff AI & Visual Computing Engineer',
    department: 'Applied Intelligence',
    location: 'San Francisco, CA',
    shortIntro:
      'Designs perceptual computer-vision pipelines and low-latency multimodal interfaces for creators.',
    personalQuote:
      'The best machine intelligence stays invisible—amplifying human taste without getting in the way.',
    about: [
      'Hana architects client-side and edge ML inference systems for real-time color grading, semantic image search, and intelligent layout assistance directly inside modern web apps.',
      'She holds an M.S. in Computer Vision and regularly bridges research prototypes into dependable production APIs built with WebGPU and TypeScript.',
    ],
    photoUrl:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=85',
    photoAlt: 'Editorial studio portrait of Hana Takahashi bathed in cobalt blue and violet light',
    photoCredit: 'Photo via Unsplash',
    skills: [
      'Computer Vision',
      'WebGPU & WASM',
      'PyTorch',
      'Color Science',
      'Edge Inference',
      'Distributed Systems',
    ],
    expertiseAreas: [
      { label: 'Visual Computing & Color Science', level: 97 },
      { label: 'WebGPU / WASM Acceleration', level: 92 },
      { label: 'ML Systems Architecture', level: 90 },
    ],
    experience: [
      {
        role: 'Staff Visual Computing Engineer',
        company: 'Northstar Interactive',
        period: '2023 – Present',
        location: 'San Francisco, CA',
        highlight:
          'Reduced on-device image segmentation latency from 340ms to 19ms via WebGPU kernels.',
      },
      {
        role: 'Senior ML Engineer',
        company: 'Lumina Optics',
        period: '2019 – 2023',
        location: 'Tokyo / Remote',
        highlight:
          'Shipped perceptual auto-theming models powering 8M daily creator studio sessions.',
      },
    ],
    achievements: [
      {
        title: '2 US Patents in Perceptual Color Extraction',
        year: '2024',
        detail: 'Methods for background-salient palette quantization resilient to portrait skin-tone bias.',
      },
      {
        title: 'SIGGRAPH Technical Paper Co-Author',
        year: '2022',
        detail: 'Presented real-time relighting heuristics for browser-based portrait editors.',
      },
    ],
    contact: {
      email: 'hana.takahashi@atelierpeople.io',
      website: 'https://hanatakahashi.ai',
      linkedin: 'https://linkedin.com',
      secondaryLabel: 'GitHub',
      secondaryUrl: 'https://github.com',
    },
    fallbackThemeSeeds: {
      primary: '#4B56C0',
      secondary: '#6B48B8',
      accent: '#5B7CFA',
    },
  },
  {
    id: 'mateo-rivera',
    name: 'Mateo Rivera',
    role: 'Director of Brand & Art Direction',
    department: 'Brand Experience',
    location: 'Chicago, IL',
    shortIntro:
      'Shapes bold visual identities, editorial photography direction, and kinetic typography systems.',
    personalQuote:
      'Color and light are emotional shorthand—before anyone reads a headline, they already feel the mood.',
    about: [
      'Mateo directs art, photography, and spatial identity for product launches and cultural campaigns, translating complex technical narratives into unmistakable visual signatures.',
      'Over 9 years across agency and in-house studios, he has led rebrands that pair fearless color contrast with disciplined Swiss editorial grids.',
    ],
    photoUrl:
      'https://images.pexels.com/photos/1845579/pexels-photo-1845579.jpeg?auto=compress&cs=tinysrgb&w=900',
    photoAlt: 'Portrait of Mateo Rivera wearing sunglasses under vivid crimson neon lighting',
    photoCredit: 'Photo via Pexels',
    skills: [
      'Art Direction',
      'Editorial Typography',
      'Brand Identity',
      'Set & Neon Lighting',
      'Motion Graphics',
      'Campaign Strategy',
    ],
    expertiseAreas: [
      { label: 'Visual Identity & Direction', level: 98 },
      { label: 'Editorial & Print Craft', level: 93 },
      { label: 'Photography & Color Grading', level: 94 },
    ],
    experience: [
      {
        role: 'Director of Brand & Art Direction',
        company: 'Northstar Interactive',
        period: '2022 – Present',
        location: 'Chicago, IL',
        highlight:
          'Led global rebrand across 14 markets, boosting organic brand recall by 44% in post-launch studies.',
      },
      {
        role: 'Senior Art Director',
        company: 'Forma Collective',
        period: '2018 – 2022',
        location: 'Los Angeles, CA',
        highlight:
          'Directed 30+ portrait and product shoots for consumer hardware and music tech pioneers.',
      },
    ],
    achievements: [
      {
        title: 'D&AD Graphite Pencil — Art Direction',
        year: '2024',
        detail: 'Awarded for an atmospheric neon-lit print and digital exhibition identity.',
      },
      {
        title: 'Type Directors Club Certificate',
        year: '2022',
        detail: 'Honored for bespoke editorial headline pairings in bilingual digital publications.',
      },
    ],
    contact: {
      email: 'mateo.rivera@atelierpeople.io',
      website: 'https://mateorivera.art',
      linkedin: 'https://linkedin.com',
      secondaryLabel: 'Behance',
      secondaryUrl: 'https://behance.net',
    },
    fallbackThemeSeeds: {
      primary: '#B81D3A',
      secondary: '#8A122B',
      accent: '#E13659',
    },
  },
  {
    id: 'freya-lindqvist',
    name: 'Freya Lindqvist',
    role: 'Principal Environmental & Sustainability Lead',
    department: 'Impact & Futures',
    location: 'Denver, CO',
    shortIntro:
      'Connects low-carbon cloud architecture with regenerative hardware and ethical supply-chain metrics.',
    personalQuote:
      'Every kilobyte and watt counts—sustainable engineering is simply thoughtful engineering at scale.',
    about: [
      'Freya leads green-compute initiatives and lifecycle telemetry across infrastructure and digital products, helping engineering teams measure and dramatically lower energy intensity.',
      'Trained as an environmental systems scientist and full-stack architect, she translates climate research into practical developer tooling and transparent public impact reports.',
    ],
    photoUrl:
      'https://images.pexels.com/photos/20116699/pexels-photo-20116699/free-photo-of-portrait-of-woman-with-colorful-makeup-in-a-forest.jpeg?auto=compress&cs=tinysrgb&w=900',
    photoAlt: 'Outdoor portrait of Freya Lindqvist framed by golden-amber and olive forest light',
    photoCredit: 'Photo via Pexels',
    skills: [
      'Green Software',
      'Carbon Telemetry',
      'Life-Cycle Analysis',
      'Data Visualization',
      'Clean Energy Grid APIs',
      'Policy & ESG',
    ],
    expertiseAreas: [
      { label: 'Low-Carbon Systems & FinOps', level: 95 },
      { label: 'Environmental Data Modeling', level: 94 },
      { label: 'Impact Reporting & Visualization', level: 91 },
    ],
    experience: [
      {
        role: 'Principal Sustainability Lead',
        company: 'Northstar Interactive',
        period: '2023 – Present',
        location: 'Denver, CO',
        highlight:
          'Cut annual compute emissions by 39% via carbon-aware workload scheduling and asset budgets.',
      },
      {
        role: 'Climate Data Architect',
        company: 'Verdant Grid',
        period: '2019 – 2023',
        location: 'Stockholm / Remote',
        highlight:
          'Built real-time regional grid-intensity dashboards serving 200+ European enterprise teams.',
      },
    ],
    achievements: [
      {
        title: 'Green Software Foundation Contributor',
        year: '2025',
        detail: 'Co-authored open telemetry benchmarks for client-side media efficiency.',
      },
      {
        title: 'Fast Company Impact Honoree',
        year: '2023',
        detail: 'Recognized for open-source carbon-budget CI checks adopted by 900+ repositories.',
      },
    ],
    contact: {
      email: 'freya.lindqvist@atelierpeople.io',
      website: 'https://freyalindqvist.org',
      linkedin: 'https://linkedin.com',
      secondaryLabel: 'GitHub',
      secondaryUrl: 'https://github.com',
    },
    fallbackThemeSeeds: {
      primary: '#9A6D0E',
      secondary: '#4C6423',
      accent: '#C9961A',
    },
  },
];
