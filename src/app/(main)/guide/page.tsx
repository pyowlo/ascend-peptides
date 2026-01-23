
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { AnimateOnScroll } from "@/components/ui/animate-on-scroll";
import { Youtube, Check, Syringe, Beaker, FileText } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";


export default function GuidePage() {
  const tirzepatideImage = PlaceHolderImages.find(p => p.id === "dosing-tirzepatide");
  const retatrutideImage = PlaceHolderImages.find(p => p.id === "dosing-retatrutide");

  return (
    <div className="container py-16 md:py-24">
      <AnimateOnScroll>
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h1 className="text-4xl md:text-5xl font-headline font-bold">Peptide Preparation Guides</h1>
          <p className="text-black text-lg mt-4">
            Proper preparation and technique are crucial for safety and effectiveness. Please follow the steps below carefully.
          </p>
        </div>
      </AnimateOnScroll>
      
      <div className="max-w-4xl mx-auto space-y-12">
        
        {/* Step 1: What to Prepare */}
        <AnimateOnScroll delay={100}>
            <Card className="shadow-subtle">
                <CardHeader>
                    <CardTitle className="text-2xl md:text-3xl font-headline font-semibold flex items-center gap-4">
                        <div className="p-3 bg-secondary rounded-full text-primary">
                            <FileText className="h-6 w-6" />
                        </div>
                        <div>
                            <span className="text-sm font-normal text-muted-foreground">Step 1</span>
                            <p className="!m-0">What to Prepare</p>
                        </div>
                    </CardTitle>
                </CardHeader>
                <CardContent>
                     <p className="text-black mb-6 text-lg">Before you begin, gather the following supplies:</p>
                    <ul className="space-y-4">
                        <li className="flex items-center gap-4 text-lg"><Check className="h-6 w-6 text-primary flex-shrink-0" /> Peptide</li>
                        <li className="flex items-center gap-4 text-lg"><Check className="h-6 w-6 text-primary flex-shrink-0" /> Bac-water</li>
                        <li className="flex items-center gap-4 text-lg"><Check className="h-6 w-6 text-primary flex-shrink-0" /> 3mL Syringe</li>
                        <li className="flex items-center gap-4 text-lg"><Check className="h-6 w-6 text-primary flex-shrink-0" /> 1cc Insulin Syringe</li>
                        <li className="flex items-center gap-4 text-lg"><Check className="h-6 w-6 text-primary flex-shrink-0" /> Alcohol Pads</li>
                    </ul>
                </CardContent>
            </Card>
        </AnimateOnScroll>

        {/* Step 2: Dosing Guidelines */}
        <AnimateOnScroll delay={200}>
            <Card className="shadow-subtle">
                <CardHeader>
                    <CardTitle className="text-2xl md:text-3xl font-headline font-semibold flex items-center gap-4">
                        <div className="p-3 bg-secondary rounded-full text-primary">
                            <Syringe className="h-6 w-6" />
                        </div>
                         <div>
                            <span className="text-sm font-normal text-muted-foreground">Step 2</span>
                            <p className="!m-0">Dosing Guidelines</p>
                        </div>
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-8">
                    <div>
                        <h3 className="text-xl font-bold mb-4">Tirzepatide</h3>
                        {tirzepatideImage && (
                          <div className="relative aspect-video rounded-lg overflow-hidden border">
                              <Image 
                                  src={tirzepatideImage.imageUrl} 
                                  alt={tirzepatideImage.description}
                                  fill
                                  className="object-contain p-4"
                                  data-ai-hint={tirzepatideImage.imageHint}
                              />
                          </div>
                        )}
                        <p className="text-xs text-muted-foreground mt-2 text-center">To use your own image, replace the URL for `dosing-tirzepatide` in `src/lib/placeholder-images.json` and place your image in the `public` folder.</p>
                    </div>
                     <div>
                        <h3 className="text-xl font-bold mb-4">Retatrutide</h3>
                        {retatrutideImage && (
                          <div className="relative aspect-video rounded-lg overflow-hidden border">
                              <Image 
                                  src={retatrutideImage.imageUrl} 
                                  alt={retatrutideImage.description}
                                  fill
                                  className="object-contain p-4"
                                  data-ai-hint={retatrutideImage.imageHint}
                              />
                          </div>
                        )}
                        <p className="text-xs text-muted-foreground mt-2 text-center">To use your own image, replace the URL for `dosing-retatrutide` in `src/lib/placeholder-images.json` and place your image in the `public` folder.</p>
                    </div>
                </CardContent>
            </Card>
        </AnimateOnScroll>

        {/* Step 3: Reconstitution */}
        <AnimateOnScroll delay={300}>
            <Card className="shadow-subtle">
                 <CardHeader>
                    <CardTitle className="text-2xl md:text-3xl font-headline font-semibold flex items-center gap-4">
                        <div className="p-3 bg-secondary rounded-full text-primary">
                            <Beaker className="h-6 w-6" />
                        </div>
                         <div>
                            <span className="text-sm font-normal text-muted-foreground">Step 3</span>
                            <p className="!m-0">Reconstitution</p>
                        </div>
                    </CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                    <p className="text-black mb-6 text-lg">
                    Learn the correct procedure for mixing your lyophilized peptide powder with bacteriostatic water.
                    </p>
                    <Button asChild size="lg">
                    <Link href="https://www.youtube.com/watch?v=dQw4w9WgXcQ" target="_blank" rel="noopener noreferrer">
                        <Youtube className="mr-2 h-5 w-5" />
                        Peptide Reconstitution Instructions
                    </Link>
                    </Button>
                </CardContent>
            </Card>
        </AnimateOnScroll>
        
        {/* Step 4: Safe Injection */}
        <AnimateOnScroll delay={400}>
            <Card className="shadow-subtle">
                <CardHeader>
                     <CardTitle className="text-2xl md:text-3xl font-headline font-semibold flex items-center gap-4">
                        <div className="p-3 bg-secondary rounded-full text-primary">
                            <Check className="h-6 w-6" />
                        </div>
                         <div>
                            <span className="text-sm font-normal text-muted-foreground">Step 4</span>
                            <p className="!m-0">Safe Injection</p>
                        </div>
                    </CardTitle>
                </CardHeader>
                 <CardContent className="text-center">
                    <p className="text-black mb-6 text-lg">
                    This guide covers the best practices for safe and effective self-injection techniques.
                    </p>
                    <Button asChild size="lg">
                    <Link href="https://www.youtube.com/watch?v=dQw4w9WgXcQ" target="_blank" rel="noopener noreferrer">
                        <Youtube className="mr-2 h-5 w-5" />
                        Peptide Safe Injection Techniques
                    </Link>
                    </Button>
                </CardContent>
            </Card>
        </AnimateOnScroll>

      </div>
    </div>
  );
}
