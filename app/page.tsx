import type { Metadata } from 'next';
import Header from '@/components/site/Header';
import Band from '@/components/site/Band';
import Hero from '@/components/site/Hero';
import Lens from '@/components/site/Lens';
import Skills from '@/components/site/Skills';
import Work from '@/components/site/Work';
import Experience from '@/components/site/Experience';
import About from '@/components/site/About';
import Contact, { Footer } from '@/components/site/Contact';
import { DESCRIPTION } from '@/components/site/content';
import { structuredData } from '@/lib/structured-data';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

export default function Home() {
  return (
    <>
      {/* Who the page is about, for search engines. Here and not in the
          layout, so the 404 page does not carry it. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: structuredData(DESCRIPTION) }}
      />
      {/* The first stop for a keyboard: past the header, to the content. */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:bg-ink focus:px-4 focus:py-2 focus:font-semibold focus:text-paper"
      >
        Skip to content
      </a>
      <Lens />
      <Header />
      <main id="main">
        <Hero />
        <Band />
        <Skills />
        <Work />
        <Experience />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
