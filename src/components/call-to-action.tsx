
import Link from 'next/link';
import { Button } from './ui/button';

export function CallToAction() {
  return (
    <section className="bg-brand-dark text-white py-16 md:py-20">
      <div className="container text-center max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-headline font-bold">
          Partner with Ascend Peptides
        </h2>
        <p className="text-slate-200 text-lg mt-4">
          Our products are available exclusively for verified researchers, clinics, and wellness professionals. Contact our team today to begin the eligibility process.
        </p>
        <div className="mt-8">
          <Button asChild size="lg" variant="outline" className="bg-white text-brand-dark hover:bg-slate-200 hover:text-brand-dark border-white">
            <Link href="/contact">Contact Us</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
