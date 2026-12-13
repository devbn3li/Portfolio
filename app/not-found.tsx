import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/site/Header';
import { Footer } from '@/components/site/Contact';

// Shown for any address that is not a page. Next.js answers with a 404 status
// and marks it noindex, so old or mistyped links never compete with the
// homepage in search results.
export const metadata: Metadata = {
  title: 'Page not found',
  // Overrides the layout's "index, follow", so the page carries one answer.
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="wrap min-h-[70vh] py-24 md:py-32">
        <h1 className="display m-0 text-[clamp(38px,6vw,84px)]">This page does not exist.</h1>
        <p className="m-0 mt-6 max-w-[46ch] text-[clamp(18px,1.7vw,23px)] leading-[1.4]">
          The link may be old, or the address mistyped. Everything on this site is on the
          homepage.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex h-12 items-center bg-ink px-6 font-semibold text-paper no-underline hover:bg-muted"
        >
          Go to the homepage
        </Link>
      </main>
      <Footer />
    </>
  );
}
