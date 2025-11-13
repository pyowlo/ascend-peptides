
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
        {/* Before Image (Always present) */}
        <Image
          src={testimonial.beforeImage.imageUrl}
          alt={testimonial.beforeImage.description}
          fill
          className="object-cover rounded-t-lg transition-opacity duration-1000 ease-in-out"
          data-ai-hint={testimonial.beforeImage.imageHint}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {/* After Image (Fades in and out) */}
        <Image
          src={testimonial.afterImage.imageUrl}
          alt={testimonial.afterImage.description}
          fill
          className={cn(
            "object-cover rounded-t-lg transition-opacity duration-1000 ease-in-out",
            isAfter ? "opacity-100" : "opacity-0"
          )}
          data-ai-hint={testimonial.afterImage.imageHint}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
      <CardContent className="flex-grow flex flex-col p-6">
        <p className="text-muted-foreground flex-grow mb-4">{testimonial.story}</p>
        <p className="font-bold text-lg text-foreground">{testimonial.name}</p>
      </CardContent>
    </Card>
  );
};


interface Transformation {
    name: string;
    story: string;
    beforeImage: ImagePlaceholder;
    afterImage: ImagePlaceholder;
}


export default function Home() {
  const { firestore } = useFirebase();

  const productsCollection = useMemoFirebase(() => firestore ? collection(firestore, 'products') : null, [firestore]);
  const { data: products, isLoading: isLoadingProducts } = useCollection(productsCollection);
  
  const heroImage = PlaceHolderImages.find(p => p.id === "home-hero");
  const whyUsImage = PlaceHolderImages.find(p => p.id === "why-us");
  const scienceImage = PlaceHolderImages.find(p => p.id === "science-research");
  
  const transformations: Transformation[] = [
    {
      name: "John D.",
      story: "After just a few months, I've seen incredible improvements in my energy levels and recovery time. Ascend Peptides has been a game-changer for my fitness journey.",
      beforeImage: PlaceHolderImages.find(p => p.id === "transformation-1-before")!,
      afterImage: PlaceHolderImages.find(p => p.id === "transformation-1-after")!
    },
    {
      name: "Sarah L.",
      story: "I was skeptical at first, but the results speak for themselves. My skin looks more youthful, and I feel more vibrant than I have in years. Highly recommend!",
      beforeImage: PlaceHolderImages.find(p => p.id === "transformation-2-before")!,
      afterImage: PlaceHolderImages.find(p => p.id === "transformation-2-after")!
    },
    {
      name: "Mike R.",
      story: "As a competitive athlete, recovery is everything. These peptides have significantly reduced my downtime and helped me push my performance to new heights.",
      beforeImage: PlaceHolderImages.find(p => p.id === "transformation-3-before")!,
      afterImage: PlaceHolderImages.find(p => p.id === "transformation-3-after")!
    },
    {
      name: "David P.",
      story: "Getting back in shape felt impossible. Ascend helped me find the energy and focus to transform my body and my mindset. I haven't felt this good in decades.",
      beforeImage: PlaceHolderImages.find(p => p.id === "transformation-4-before")!,
      afterImage: PlaceHolderImages.find(p => p.id === "transformation-4-after")!
    }
  ].filter(t => t.beforeImage && t.afterImage);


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

          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {transformations.map((testimonial, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1 h-full">
                    <TransformationCard testimonial={testimonial} />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </section>
    </div>
  );
}
