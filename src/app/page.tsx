
'use client';

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";
import { PlaceHolderImages, ImagePlaceholder } from "@/lib/placeholder-images";
import { AnimateOnScroll } from "@/components/ui/animate-on-scroll";
import { useCollection, useFirebase, useMemoFirebase } from "@/firebase";
import { collection, query, orderBy, limit } from "firebase/firestore";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import React, { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import Autoplay from "embla-carousel-autoplay";

const TransformationCard = ({ testimonial }: { testimonial: Transformation }) => {
  const [isAfter, setIsAfter] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAfter(prev => !prev);
    }, 3000); // Swap every 3 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <Card className="flex flex-col hover:shadow-lg transition-shadow duration-300 group h-full">
      <div className="relative aspect-square overflow-hidden rounded-t-lg">
        {testimonial.mediaType === 'image' && testimonial.beforeImageUrl && testimonial.afterImageUrl && (
          <>
            <Image
              src={testimonial.beforeImageUrl}
              alt={`Before transformation for ${testimonial.name}`}
              fill
              className="object-cover rounded-t-lg transition-opacity duration-1000 ease-in-out"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
            <Image
              src={testimonial.afterImageUrl}
              alt={`After transformation for ${testimonial.name}`}
              fill
              className={cn(
                "object-cover rounded-t-lg transition-opacity duration-1000 ease-in-out",
                isAfter ? "opacity-100" : "opacity-0"
              )}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </>
        )}
        {testimonial.mediaType === 'video' && testimonial.beforeVideoUrl && testimonial.afterVideoUrl && (
          <>
            <video
              src={testimonial.beforeVideoUrl}
              autoPlay
              loop
              muted
              playsInline
              className={cn(
                "absolute top-0 left-0 w-full h-full object-cover rounded-t-lg transition-opacity duration-1000 ease-in-out",
                isAfter ? "opacity-0" : "opacity-100"
              )}
            />
            <video
              src={testimonial.afterVideoUrl}
              autoPlay
              loop
              muted
              playsInline
              className={cn(
                "absolute top-0 left-0 w-full h-full object-cover rounded-t-lg transition-opacity duration-1000 ease-in-out",
                isAfter ? "opacity-100" : "opacity-0"
              )}
            />
          </>
        )}
      </div>
      <CardContent className="flex-grow flex flex-col p-6">
        <p className="text-muted-foreground flex-grow mb-4">{testimonial.story}</p>
        <p className="font-bold text-lg text-foreground">{testimonial.name}</p>
      </CardContent>
    </Card>
  );
};


interface Transformation {
    id: string;
    name: string;
    story: string;
    mediaType: 'image' | 'video';
    beforeImageUrl?: string;
    afterImageUrl?: string;
    beforeVideoUrl?: string;
    afterVideoUrl?: string;
}


export default function Home() {
  const { firestore } = useFirebase();

  const productsCollection = useMemoFirebase(() => firestore ? collection(firestore, 'products') : null, [firestore]);
  const { data: products, isLoading: isLoadingProducts } = useCollection(productsCollection);

  const transformationsCollection = useMemoFirebase(() => firestore ? collection(firestore, 'transformations') : null, [firestore]);
  const { data: transformations, isLoading: isLoadingTransformations } = useCollection(transformationsCollection);
  
  const heroImage = PlaceHolderImages.find(p => p.id === "home-hero");
  const whyUsImage = PlaceHolderImages.find(p => p.id === "why-us");
  const scienceImage = PlaceHolderImages.find(p => p.id === "science-research");

  const plugin = React.useRef(
    // Autoplay({ delay: 2000, stopOnInteraction: false, stopOnHover: false })
  );

  const ProductCard = ({ product }: { product: any }) => {
    return (
      <Link href={`/products?id=${product.id}`} className="h-full flex">
        <Card className="flex flex-col hover:shadow-lg transition-shadow duration-300 group w-full">
          {product.image ? (
            <div className="relative aspect-video overflow-hidden rounded-t-lg">
                <Image 
                  src={product.image} 
                  alt={product.name}
                  fill
                  className="object-cover rounded-t-lg transition-transform duration-500 ease-in-out group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
            </div>
          ) : (
              <div className="relative aspect-video overflow-hidden rounded-t-lg bg-secondary flex items-center justify-center">
              </div>
          )}
          <CardHeader>
            <CardTitle className="text-xl font-headline flex items-center gap-2">
              {product.name}
            </CardTitle>
          </CardHeader>
          <CardContent className="flex-grow flex flex-col">
            <p className="text-muted-foreground flex-grow break-words">{product.description}</p>
          </CardContent>
        </Card>
      </Link>
    );
  }

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="w-full py-16 md:py-24">
        <div className="container">
            <div className="max-w-4xl text-center mx-auto">
                <AnimateOnScroll>
                    <h1 className="text-3xl md:text-5xl font-headline font-bold mb-4 tracking-tight">
                        Elevate Your Wellness Journey
                    </h1>
                </AnimateOnScroll>
                <AnimateOnScroll delay={100}>
                    <p className="text-lg md:text-xl text-muted-foreground mb-8">
                        Discover the transformative power of premium peptides for optimal health, recovery, and performance.
                    </p>
                </AnimateOnScroll>
            </div>
            {heroImage && (
                <div className="mt-12 w-full relative aspect-video rounded-xl overflow-hidden shadow-lg group">
                    <Image
                        src={heroImage.imageUrl}
                        alt={heroImage.description}
                        fill
                        className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
                        priority
                        data-ai-hint={heroImage.imageHint}
                    />
                </div>
            )}
        </div>
    </section>

      {/* Why Choose Us Section */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="container grid md:grid-cols-2 gap-12 items-center">
          <AnimateOnScroll>
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-headline font-bold">Why Ascend Peptides?</h2>
              <p className="text-muted-foreground text-lg">
                We are committed to providing the highest quality peptides, backed by rigorous scientific research and an unwavering commitment to purity and efficacy.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-4">
                  <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold">Purity Guaranteed</h3>
                    <p className="text-muted-foreground">Third-party tested for purity, potency, and quality you can trust.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold">Scientifically Formulated</h3>
                    <p className="text-muted-foreground">Our products are based on the latest scientific research to ensure maximum effectiveness.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold">Dedicated Support</h3>
                    <p className="text-muted-foreground">Our team of experts is here to guide you on your wellness journey.</p>
                  </div>
                </li>
              </ul>
            </div>
          </AnimateOnScroll>
          <AnimateOnScroll delay={100}>
            <div className="relative aspect-square rounded-xl overflow-hidden shadow-lg group">
              {whyUsImage && (
                  <Image
                      src={whyUsImage.imageUrl}
                      alt={whyUsImage.description}
                      fill
                      className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
                      data-ai-hint={whyUsImage.imageHint}
                      sizes="(max-width: 768px) 100vw, 50vw"
                  />
              )}
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* The Science Behind Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container grid md:grid-cols-2 gap-12 items-center">
          <AnimateOnScroll delay={100}>
            <div className="relative aspect-square rounded-xl overflow-hidden shadow-lg group">
              {scienceImage && (
                  <Image
                      src={scienceImage.imageUrl}
                      alt={scienceImage.description}
                      fill
                      className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
                      data-ai-hint={scienceImage.imageHint}
                      sizes="(max-width: 768px) 100vw, 50vw"
                  />
              )}
            </div>
          </AnimateOnScroll>
          <AnimateOnScroll>
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-headline font-bold">The Science of Transformation</h2>
              <p className="text-muted-foreground text-lg">
                Peptides are powerful signaling molecules that your body naturally produces. Our research-grade formulations are designed to optimize these biological signals, helping to promote cellular repair, enhance cognitive function, and support your body's innate ability to heal and thrive.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-4">
                  <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold">Research-Backed</h3>
                    <p className="text-muted-foreground">Every product is developed based on peer-reviewed scientific literature.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold">Maximum Bioavailability</h3>
                    <p className="text-muted-foreground">Formulated for optimal absorption, ensuring you get the full benefits.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold">Commitment to Education</h3>
                    <p className="text-muted-foreground">We believe in empowering our community with knowledge and transparency.</p>
                  </div>
                </li>
              </ul>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="container">
          <AnimateOnScroll>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="text-3xl md:text-4xl font-headline font-bold">Our Featured Peptides</h2>
              <p className="text-muted-foreground text-lg mt-4">
                Targeted formulations to help you achieve your specific wellness goals.
              </p>
            </div>
          </AnimateOnScroll>

          {isLoadingProducts && <p className="text-center">Loading products...</p>}

          {!isLoadingProducts && products && products.length >= 4 && (
            <Carousel
              plugins={[plugin.current]}
              opts={{
                align: "start",
                loop: true,
              }}
              className="w-full"
            >
              <CarouselContent>
                {products.map((product) => (
                  <CarouselItem key={product.id} className="md:basis-1/2 lg:basis-1/3">
                    <div className="p-1 h-full">
                      <ProductCard product={product} />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
          )}

          {!isLoadingProducts && products && products.length > 0 && products.length < 4 && (
            <div className="grid md:grid-cols-3 gap-8">
              {products.map((product, index) => (
                <AnimateOnScroll key={product.id} delay={index * 100}>
                  <ProductCard product={product} />
                </AnimateOnScroll>
              ))}
            </div>
          )}

        </div>
      </section>

      {/* Client Transformations Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container">
          <AnimateOnScroll>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="text-3xl md:text-4xl font-headline font-bold">Client Transformations</h2>
              <p className="text-muted-foreground text-lg mt-4">
                See the real-world impact of our peptides on health and wellness.
              </p>
            </div>
          </AnimateOnScroll>

          {isLoadingTransformations && <p className="text-center">Loading transformations...</p>}
          
          {transformations && transformations.length > 0 && (
            <Carousel
              opts={{
                align: "start",
                loop: true,
              }}
              className="w-full"
            >
              <CarouselContent>
                {transformations.map((testimonial) => (
                  <CarouselItem key={testimonial.id} className="md:basis-1/2 lg:basis-1/3">
                    <div className="p-1 h-full">
                      <TransformationCard testimonial={testimonial} />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
          )}
        </div>
      </section>
    </div>
  );
}
