// Every word of factual content for the homepage, in one place.
//
// Rule for anyone building UI on top of this: use these strings as they are.
// Do not add numbers, tools, employers, dates or claims that are not here.
// Short interface labels (button text, aria labels) may be written freely.
//
// Sources: the owner's own statements and his CV.
//
// PRODUCTS lists what he built or runs; ROLES lists the jobs on his CV. Keep
// the two apart: an entry in PRODUCTS never gets a job title or dates.
//
// The skill lists in LAYERS also draw on what his own code uses: TrailUp (his
// trip-booking product, app and backend) and the projects he works on now.
// Those additions are marked "to confirm" below until he has read them.

export const SITE_URL = 'https://devbn3li.app';

// The page's description, for search results and the structured data. Under
// 160 characters, so search results show it whole.
export const DESCRIPTION =
  'Mohamed Ali (devbn3li) is a full-stack software engineer in Cairo, Egypt. He builds web and mobile apps with React, Next.js, React Native and Node.js.';

export const IDENTITY = {
  name: 'Mohamed Ali',
  nameArabic: 'محمد علي',
  handle: 'devbn3li',
  role: 'Full-stack software engineer',
  // The h1 is the name, then this line.
  roleLine: 'Full-stack software engineer in Cairo.',
  // One sentence, one clause per layer.
  sentence: 'I build the interface, the API behind it and the pipeline that ships it.',
  // Must appear once in visible body copy (the handle is the search term).
  handleLine: "I'm Mohamed, known online as devbn3li.",
  now: 'Frontend Developer at SustainGRC',
  city: 'Cairo, Egypt',
  // Use with Intl to show live local time. Never print a fixed GMT offset:
  // Egypt observes summer time.
  timeZone: 'Africa/Cairo',
  remote: 'Remote, with teams in London, Jordan and the US',
  availability: 'Open for opportunities',
} as const;

// The photo in the hero. Where and when it was taken: the owner, 2026-12-13.
export const PHOTO = {
  src: '/images/me/portrait.webp',
  alt: 'Mohamed Ali at Techne Summit 2023, on a terrace of the Bibliotheca Alexandrina, with palm trees and the sea behind him',
  place: 'Techne Summit 2023, Bibliotheca Alexandrina',
} as const;

// The handle, part by part, in the owner's own words. It grew out of how he
// signed his name: "Mohamed bn Ali", then "Bn Ali", then "Bn 3li" for style,
// then, once he became a developer, "devbn3li". The 3 is Arabizi (Arabic typed in Latin letters) for
// the letter ع, the first letter of Ali. It does not stand for "three".
export const HANDLE = {
  parts: [
    { part: 'dev', arabic: null, meaning: 'Developer.' },
    // Written بن, as it is between two names (محمد بن علي), not ابن.
    { part: 'bn', arabic: 'بن', meaning: 'Son of.' },
    {
      part: '3li',
      arabic: 'علي',
      meaning: 'Ali. The 3 is how the letter ع is typed in Latin letters.',
    },
  ],
  // The same story as three signatures, in order.
  steps: [
    { when: 'First', name: 'Mohamed bn Ali' },
    { when: 'Then', name: 'Bn Ali' },
    // With the 3 for ع, because it looked sharper (the owner, 2026-12-13).
    { when: 'With style', name: 'Bn 3li' },
    { when: 'As a developer', name: 'devbn3li' },
  ],
  story:
    'I used to sign as Mohamed bn Ali, then just Bn Ali, then Bn 3li because it looked sharper. When I became a developer it turned into devbn3li, the one username I use everywhere.',
} as const;

export const CONTACT = {
  email: 'muhammed.ali.hissein@gmail.com',
  links: [
    { label: 'GitHub', href: 'https://github.com/devbn3li' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/devbn3li' },
    { label: 'Twitter', href: 'https://twitter.com/devbn3lii' },
  ],
} as const;

// The question that opens the contact section, in the owner's words
// (2026-12-13): what the visitor needs built, small or large, and that he
// takes it on alone or as part of a team. `subject` is the subject line of
// the email that the chosen line opens.
export const ASK = {
  lead: 'Looking for someone to build',
  options: [
    { text: 'a simple landing page?', subject: 'A simple landing page' },
    { text: 'a multi-page website?', subject: 'A multi-page website' },
    {
      text: 'a large, complex site with custom systems?',
      subject: 'A large site with custom systems',
    },
  ],
  team: 'On my own, or as part of your team.',
  cta: 'Email me.',
} as const;

export type LayerId = 'interface' | 'api' | 'pipeline';

export type Skill = { name: string; detail: string };

// The three layers of the stack: the three parts of the skills section, always
// in this order, top to bottom. A skill's `detail` is either the tools he uses
// for it or one plain sentence of what he did.
export const LAYERS: readonly {
  id: LayerId;
  name: string;
  skills: readonly Skill[];
}[] = [
  {
    id: 'interface',
    name: 'Interface',
    skills: [
      { name: 'Web apps', detail: 'React, Next.js, TypeScript, JavaScript' },
      // Expo Router, NativeWind: from TrailUp. To confirm.
      { name: 'Mobile apps', detail: 'React Native, Expo, Expo Router, NativeWind' },
      // Radix UI, shadcn/ui: from his current projects. To confirm.
      // The owner, 2026-12-13: around 30 sites, mostly WordPress, some Next.js.
      { name: 'WordPress', detail: 'Around 30 live websites' },
      { name: 'Styling and components', detail: 'Tailwind CSS, Radix UI, shadcn/ui' },
      // Zustand: TrailUp. TanStack Query: current projects. To confirm.
      { name: 'State and data', detail: 'Redux, Zustand, TanStack Query' },
      { name: 'Design systems', detail: 'One UI across 25+ systems' },
      { name: 'Performance', detail: '60+ seconds down to a few seconds' },
      { name: 'Large codebases', detail: 'A multi-system portal, refactored into Next.js' },
    ],
  },
  {
    id: 'api',
    name: 'API',
    skills: [
      { name: 'REST APIs', detail: 'Node.js, Express' },
      // Mongoose: from TrailUp. To confirm.
      { name: 'Databases', detail: 'MongoDB, Mongoose' },
      // JWT and hashed passwords: TrailUp. Passkeys: current projects. To confirm.
      { name: 'Sign-in', detail: 'JWT, passkeys (WebAuthn)' },
      { name: 'Payments', detail: 'Stripe, Stripe Connect' },
      { name: 'Real time', detail: 'WebSockets' },
      // Resend: current projects. Expo push: TrailUp. To confirm.
      { name: 'Email and push', detail: 'Resend, Mailtrap, Expo push' },
      // The owner, 2026-12-13.
      { name: 'Healthcare integrations', detail: 'athenahealth, eClinicalWorks' },
      // From his current projects. To confirm.
      { name: 'Content backends', detail: 'Directus' },
      // From his current projects. To confirm.
      { name: 'AI features', detail: 'Anthropic API, OpenAI API' },
      // From TrailUp. To confirm.
      { name: 'Hardening', detail: 'Input validation, rate limiting, security headers' },
      { name: 'Whole products', detail: "Cancerify's ad system, end to end" },
    ],
  },
  {
    id: 'pipeline',
    name: 'Pipeline',
    skills: [
      // Jest and Supertest: TrailUp. Vitest: current projects. To confirm.
      { name: 'Testing', detail: 'Jest, Supertest, Vitest' },
      { name: 'Builds', detail: 'Docker, EAS Build' },
      // Vercel: current projects. Cloudflare Workers: this site. To confirm.
      { name: 'Deploys', detail: 'Azure, Vercel, Cloudflare Workers, CI/CD' },
      // The owner, 2026-12-13.
      { name: 'Servers', detail: 'AWS, DigitalOcean, Cloudflare' },
      { name: 'Migrations', detail: 'Around 30 websites, four servers onto one' },
      { name: 'Monitoring', detail: 'Sentry' },
      { name: 'Scheduled jobs', detail: 'Cron jobs' },
      { name: 'Tooling', detail: 'Git, GitHub, Linux' },
    ],
  },
];

export type Product = {
  id: string;
  name: string;
  url?: string;
  // What the product is, in one line.
  what: string;
  // What he built of it.
  scope: string;
  parts: { name: string; detail: string; url?: string }[];
};

// What he built end to end and what he keeps running, most significant first.
export const PRODUCTS: readonly Product[] = [
  {
    id: 'cancerify',
    name: 'Cancerify',
    url: 'https://www.cancerify.com',
    // From the product's own public pages.
    what: 'A platform for finding top cancer doctors, with a community around it.',
    // The owner's words: front, back and servers.
    scope: 'I built the frontend, the backend and the servers.',
    // Technologies only, by the owner's choice. From the code of the three apps.
    parts: [
      {
        name: 'Website',
        detail: 'Next.js, Directus, TanStack Query, Tailwind CSS, Vercel.',
      },
      {
        name: 'Ad system',
        detail: 'Next.js, Stripe, Anthropic API, Resend, cron jobs.',
      },
      {
        name: 'Community',
        // No link, on purpose.
        detail: 'Next.js, Directus, WebSockets, Zustand.',
      },
    ],
  },
  {
    // A client project, shown without the client's name. The wording is
    // "with HIPAA compliance in mind"; never write "HIPAA compliant".
    id: 'doctor-booking',
    name: 'Doctor booking',
    what: 'A site for finding and booking doctors, built for a client and handed over before launch.',
    scope: 'I built it from scratch: the frontend, the backend and the AWS setup.',
    parts: [
      // The stack: to confirm.
      { name: 'Website', detail: 'Next.js frontend, Express and MongoDB backend.' },
      // The owner, 2026-12-13.
      {
        name: 'Payments',
        detail:
          'Stripe Connect: each doctor connects their own account, users pay the doctor they book, and the platform takes a percentage.',
      },
      { name: 'Infrastructure', detail: 'AWS, set up with HIPAA compliance in mind.' },
      {
        name: 'Integrations',
        detail: 'Integration work with athenahealth and eClinicalWorks.',
      },
      { name: 'Email', detail: 'Mailtrap.' },
    ],
  },
  {
    id: 'trailup',
    name: 'TrailUp',
    what: 'A trip-booking product of my own. Built, not released yet.',
    scope: 'I built the mobile app and the backend.',
    // From the TrailUp code. To confirm.
    parts: [
      { name: 'Mobile app', detail: 'React Native and Expo.' },
      { name: 'API', detail: 'Node.js, Express and MongoDB.' },
      {
        name: 'Scheduled jobs',
        detail: 'Cron jobs that expire unpaid bookings and send trip reminders.',
      },
    ],
  },
  {
    // The owner, 2026-12-13.
    id: 'websites',
    name: '30 websites',
    url: 'https://followback.com',
    what: 'Around 30 live websites for the clients of Followback, a design firm: mostly WordPress, some Next.js.',
    scope: 'I look after all of them: the servers they run on, and changes on request.',
    parts: [
      // The owner, 2026-12-13: four servers before, one after.
      {
        name: 'Migration',
        detail: 'Moved all of the sites from four servers onto one, to cut the hosting cost.',
      },
      // The owner, 2026-12-13.
      {
        name: 'Updates',
        detail: 'Changes whenever a site owner asks. Most of the sites rarely change; a few get regular work.',
      },
      // Two, and whose they are: the owner, 2026-12-13. Spellings and the
      // stack are from the gallery code, to confirm.
      {
        name: 'Galleries',
        detail:
          'Two gallery sites, built frontend and backend, for MAXIM Hair Restoration and Aristocrat Plastic Surgery: Next.js, Express and MongoDB.',
      },
      // The owner, 2026-12-13 ("بيكر هيلث"). Spelling to confirm.
      { name: 'Redesign', detail: 'Baker Health, redesigned on WordPress.' },
      { name: 'Hosting', detail: 'DigitalOcean, with Cloudflare on every site.' },
    ],
  },
];

// From his CV.
export const LANGUAGES = ['JavaScript', 'TypeScript', 'Python', 'C'] as const;

// The headline result, always shown as a pair: the old value, then the new.
// "a few seconds" is the owner's figure; never replace it with a number.
export const RESULT = {
  label: 'Initial load of the portal',
  before: '60s+',
  after: 'a few seconds',
} as const;

export type Role = {
  id: string;
  company: string;
  companyUrl: string;
  title: string;
  location: string;
  period: string;
  current: boolean;
  // What he did, as the row's headline. The job title is secondary.
  headline: string;
  // Shown under the headline as a before and after pair.
  result?: typeof RESULT;
  rows: { verb: string; line: string }[];
};

// Roles, newest first.
export const ROLES: readonly Role[] = [
  {
    id: 'sustaingrc',
    company: 'SustainGRC',
    companyUrl: 'https://www.sustaingrc.com',
    title: 'Frontend Developer',
    location: 'Remote, London',
    period: '03/2025 to Present',
    current: true,
    headline: 'Led the refactor of a 25+ system React portal.',
    result: RESULT,
    rows: [
      {
        verb: 'Led',
        line: 'A full refactor of a large, multi-system React portal (25+ systems) that suffered from slow load times, outdated architecture and inconsistent UI.',
      },
      {
        verb: 'Rebuilt',
        line: 'The frontend architecture on modern Next.js patterns, with leaner state management and the legacy code cleaned up. Initial load went from 60+ seconds to a few seconds.',
      },
      {
        verb: 'Designed',
        line: 'One consistent, modern UI across all systems, replacing outdated and unmaintainable components.',
      },
      {
        verb: 'Owned',
        line: "Major product decisions and cross-team coordination, as the primary point of responsibility for the portal's frontend quality and performance.",
      },
      {
        verb: 'Result',
        line: 'Contributed to bringing new clients to the platform.',
      },
    ],
  },
  {
    id: 'actusgo',
    company: 'Actus Go',
    companyUrl: 'https://actusgo.com',
    title: 'Frontend Engineer',
    location: 'Remote, Jordan',
    period: '08/2024 to 03/2025',
    current: false,
    headline: 'Built a React Native and Expo super app and its Next.js website.',
    rows: [
      {
        verb: 'Worked with',
        line: 'Cross-functional teams, on integration and functionality.',
      },
    ],
  },
  {
    id: 'sustaingrc-intern',
    company: 'SustainGRC',
    companyUrl: 'https://www.sustaingrc.com',
    title: 'Intern Frontend Developer',
    location: 'Remote, London',
    period: '01/2024 to 06/2024',
    current: false,
    headline: "Designed and developed the company's official website from scratch.",
    rows: [
      {
        verb: 'Built',
        line: 'A faster, more modern and fully responsive website.',
      },
    ],
  },
];

// Absolute (`/#…`) so the nav works from any route, not just the homepage.
export const NAV = [
  { href: '/#skills', label: 'Skills' },
  { href: '/#work', label: 'Work' },
  { href: '/#experience', label: 'Experience' },
  { href: '/#about', label: 'About' },
] as const;
