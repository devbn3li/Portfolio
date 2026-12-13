import '../public/styles/globals.css';
import type { Metadata, Viewport } from 'next';
import { Mona_Sans } from 'next/font/google';
import { brandCss, themes } from '@/lib/brand';
import { structuredData } from '@/lib/structured-data';
import { IDENTITY, SITE_URL } from '@/components/site/content';

// One family for the whole site. The width axis is loaded too: display type
// is the wide cut (see .display in globals.css), copy is the normal width.
const mona = Mona_Sans({
  variable: '--font-mona',
  subsets: ['latin'],
  axes: ['wdth'],
  display: 'swap',
});

// Keep the key in step with THEME_KEY in components/site/ThemeSwitch.tsx.
const THEME_SCRIPT =
  "try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch(e){}";

// The title leads with the name and the handle (the two things people search
// for), then the role and the city. Kept to 60 characters so it is not cut.
const TITLE = 'Mohamed Ali (devbn3li) | Full-Stack Software Engineer, Cairo';
// Under 160 characters, so search results show it whole.
const DESCRIPTION =
  'Mohamed Ali (devbn3li) is a full-stack software engineer in Cairo, Egypt. He builds web and mobile apps with React, Next.js, React Native and Node.js.';
// For link previews, where the image already carries the name.
const SHORT_DESCRIPTION =
  'Full-stack software engineer in Cairo, Egypt. I build the interface, the API behind it and the pipeline that ships it.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: '%s | Mohamed Ali (devbn3li)',
  },
  description: DESCRIPTION,
  applicationName: 'Mohamed Ali (devbn3li)',
  authors: [{ name: IDENTITY.name, url: SITE_URL }],
  creator: IDENTITY.name,
  publisher: IDENTITY.name,
  category: 'technology',
  openGraph: {
    type: 'profile',
    firstName: 'Mohamed',
    lastName: 'Ali',
    username: IDENTITY.handle,
    locale: 'en_US',
    url: SITE_URL,
    title: TITLE,
    description: SHORT_DESCRIPTION,
    siteName: 'Mohamed Ali (devbn3li)',
    // og:image and its alt come from app/opengraph-image.tsx (file convention).
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: SHORT_DESCRIPTION,
    site: '@devbn3lii',
    creator: '@devbn3lii',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: themes.light.paper },
    { media: '(prefers-color-scheme: dark)', color: themes.dark.paper },
  ],
  colorScheme: 'light dark',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* The site has its own light and dark themes: ask the Dark Reader
            extension not to recolour it. */}
        <meta name="darkreader-lock" />
        {/* Colour roles from brand/colors.json. */}
        <style dangerouslySetInnerHTML={{ __html: brandCss() }} />
        {/* Re-apply a theme picked with the header switch, before first paint. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: structuredData(DESCRIPTION) }}
        />
      </head>
      {/* Browser extensions add their own attributes to <body> before React
          loads (ColorZilla's cz-shortcut-listen, for one). Ignore those; this
          only covers the element's own attributes, not its children. */}
      <body className={`${mona.variable} font-sans antialiased`} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
