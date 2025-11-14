
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Target, TestTube } from "lucide-react";
import { AnimateOnScroll } from "@/components/ui/animate-on-scroll";
import { AscendLogo } from "@/components/icons";

export default function AboutPage() {
  const aboutImage = PlaceHolderImages.find(p => p.id === 'about-us');

  return (
    <div className="bg-background">
      <div className="container py-16 md:py-24">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-headline font-bold">About Ascend Peptides</h1>
          <p className="text-muted-foreground text-lg mt-4">
            We are a team of dedicated scientists, researchers, and wellness advocates passionate about unlocking human potential through the power of peptides.
          </p>
        </div>

        <AnimateOnScroll>
          <div className="relative aspect-video rounded-xl overflow-hidden my-12 shadow-lg max-w-5xl mx-auto group">
            {aboutImage && (
              <Image
                src={aboutImage.imageUrl}
                alt={aboutImage.description}
                fill
                className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
                data-ai-hint={aboutImage.imageHint}
              />
            )}
          </div>
        </AnimateOnScroll>

        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 text-center mt-20">
          <AnimateOnScroll>
            <div className="flex flex-col items-center">
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-brand-dark text-primary-foreground mb-4">
                  <Target className="h-8 w-8 transition-transform duration-300 ease-in-out hover:scale-110" />
              </div>
              <h2 className="text-2xl font-headline font-semibold">Our Mission</h2>
              <p className="text-muted-foreground mt-2">Ascend Peptides is committed to providing high-quality, science-backed peptides with affordability. We prioritize building trust through transparency and delivering exceptional customer support, ensuring our clients receive safe, effective products to support their health and wellness goals.</p>
            </div>
          </AnimateOnScroll>
          <AnimateOnScroll delay={100}>
            <div className="flex flex-col items-center">
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-brand-dark text-primary-foreground mb-4">
                  <TestTube className="h-8 w-8 transition-transform duration-300 ease-in-out hover:scale-110" />
              </div>
              <h2 className="text-2xl font-headline font-semibold">Our Vision</h2>
              <p className="text-muted-foreground mt-2">To be a trusted leader in premium peptide solutions, making advanced, science-driven wellness accessible to all. We strive to empower our clients with trusted, high-quality products and outstanding service, fostering confidence in their journey to better health.</p>
            </div>
          </AnimateOnScroll>
        </div>

      </div>
    </div>
  );
}
