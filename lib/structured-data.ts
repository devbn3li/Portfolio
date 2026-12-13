import { CONTACT, IDENTITY, ROLES, SITE_URL } from '@/components/site/content';

// Structured data (schema.org JSON-LD) for the homepage, built from the same
// content the page prints, so the two cannot drift apart. Search engines read
// it to connect the name, the handle and the profiles to one person.
//
// Three nodes, linked by @id:
//   WebSite      the site itself
//   ProfilePage  the homepage, whose main entity is the person
//   Person       Mohamed Ali
//
// Rule: only state here what the page itself says.

export const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const PAGE_ID = `${SITE_URL}/#profile`;

const PORTRAIT = {
  url: `${SITE_URL}/images/me/portrait.webp`,
  width: 720,
  height: 900,
};

// The tools and subjects named in the skills section.
const KNOWS_ABOUT = [
  'Full-stack development',
  'React',
  'Next.js',
  'TypeScript',
  'JavaScript',
  'React Native',
  'Expo',
  'Tailwind CSS',
  'WordPress',
  'Redux',
  'Node.js',
  'Express',
  'REST APIs',
  'MongoDB',
  'Stripe',
  'WebSockets',
  'Docker',
  'CI/CD',
  'Microsoft Azure',
  'Amazon Web Services',
  'DigitalOcean',
  'Cloudflare',
  'Sentry',
  'Design systems',
  'Web performance',
];

export function structuredData(description: string) {
  const current = ROLES.find((role) => role.current);
  const [locality] = IDENTITY.city.split(', ');

  const person = {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: IDENTITY.name,
    givenName: 'Mohamed',
    familyName: 'Ali',
    alternateName: [IDENTITY.handle, 'Mohamed Ali Hussein', 'Mohamed bn Ali'],
    description,
    jobTitle: IDENTITY.role,
    url: SITE_URL,
    mainEntityOfPage: { '@id': PAGE_ID },
    email: `mailto:${CONTACT.email}`,
    image: { '@type': 'ImageObject', ...PORTRAIT },
    sameAs: CONTACT.links.map((link) => link.href),
    ...(current && {
      worksFor: { '@type': 'Organization', name: current.company, url: current.companyUrl },
    }),
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'University of the People' },
    knowsAbout: KNOWS_ABOUT,
    address: { '@type': 'PostalAddress', addressLocality: locality, addressCountry: 'EG' },
  };

  const website = {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: SITE_URL,
    name: `${IDENTITY.name} (${IDENTITY.handle})`,
    alternateName: [IDENTITY.handle, IDENTITY.name],
    description,
    inLanguage: 'en',
    publisher: { '@id': PERSON_ID },
  };

  const page = {
    '@type': 'ProfilePage',
    '@id': PAGE_ID,
    url: SITE_URL,
    name: `${IDENTITY.name} (${IDENTITY.handle}), ${IDENTITY.role}`,
    description,
    inLanguage: 'en',
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': PERSON_ID },
    mainEntity: { '@id': PERSON_ID },
    primaryImageOfPage: { '@type': 'ImageObject', ...PORTRAIT },
    // The site is static: the build date is the date its content last changed.
    dateModified: new Date().toISOString(),
  };

  // "<" is escaped so no string in the data can close the script element.
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [website, page, person],
  }).replace(/</g, '\\u003c');
}
