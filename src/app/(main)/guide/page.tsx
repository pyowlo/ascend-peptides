import { Button } from "@/components/ui/button";
import Link from "next/link";
import { AnimateOnScroll } from "@/components/ui/animate-on-scroll";
import { Youtube } from "lucide-react";

export default function GuidePage() {
  return (
    <div className="container py-16 md:py-24">
      <AnimateOnScroll>
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h1 className="text-4xl md:text-5xl font-headline font-bold">Peptide Preparation Guides</h1>
          <p className="text-black text-lg mt-4">
            Proper preparation and technique are crucial for safety and effectiveness. Please watch the following video guides before use.
          </p>
        </div>
      </AnimateOnScroll>
      
      <AnimateOnScroll delay={100}>
        <div className="max-w-md mx-auto space-y-6">
          <div className="p-8 border rounded-lg shadow-subtle text-center">
            <h2 className="text-2xl font-headline font-semibold mb-4">Step 1: Reconstitution</h2>
            <p className="text-black mb-6">
              Learn the correct procedure for mixing your lyophilized peptide powder with bacteriostatic water.
            </p>
            <Button asChild size="lg">
              <Link href="https://www.youtube.com/watch?v=dQw4w9WgXcQ" target="_blank" rel="noopener noreferrer">
                <Youtube className="mr-2 h-5 w-5" />
                Peptide Reconstitution Instructions
              </Link>
            </Button>
          </div>
          
          <div className="p-8 border rounded-lg shadow-subtle text-center">
            <h2 className="text-2xl font-headline font-semibold mb-4">Step 2: Safe Injection</h2>
            <p className="text-black mb-6">
              This guide covers the best practices for safe and effective self-injection techniques.
            </p>
            <Button asChild size="lg">
              <Link href="https://www.youtube.com/watch?v=dQw4w9WgXcQ" target="_blank" rel="noopener noreferrer">
                <Youtube className="mr-2 h-5 w-5" />
                Peptide Safe Injection Techniques
              </Link>
            </Button>
          </div>
        </div>
      </AnimateOnScroll>
    </div>
  );
}
