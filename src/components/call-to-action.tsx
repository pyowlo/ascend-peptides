
import Link from 'next/link';
import { Button } from './ui/button';

interface CallToActionProps {
  title?: string;
  description?: string;
  buttonText?: string;
  buttonLink?: string;
}

export function CallToAction({
  title = "Partner with Ascend Peptides",
  description = "Our products are available exclusively for verified researchers, clinics, and wellness professionals. Contact our team today to begin the eligibility process.",
  buttonText = "Contact Us",
  buttonLink = "/contact"
}: CallToActionProps) {
  return (
    <section className="bg-brand-dark text-white py-16 md:py-20">
      <div className="container text-center max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-headline font-bold">
          {title}
        </h2>
        <p className="text-slate-200 text-lg mt-4">
          {description}
        </p>
        <div className="mt-8">
          <Button asChild size="lg" variant="outline" className="bg-white text-brand-dark hover:bg-slate-200 hover:text-brand-dark border-white">
            <Link href={buttonLink}>{buttonText}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
