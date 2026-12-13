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

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

export default function Home() {
  return (
    <>
      <Lens />
      <Header />
      <main>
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
