
'use client';
import Image from "next/image";
import { AnimateOnScroll } from "@/components/ui/animate-on-scroll";
import { useCollection, useFirebase, useMemoFirebase } from "@/firebase";
import { collection } from "firebase/firestore";
import { FlaskConical } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { Carousel, CarouselContent, CarouselItem, CarouselApi, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import React, { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";

export default function ProductsPage() {
  const { firestore } = useFirebase();
  const searchParams = useSearchParams();
  const productId = searchParams.get('id');

  const productsCollection = useMemoFirebase(() => firestore ? collection(firestore, 'products') : null, [firestore]);
  const { data: products, isLoading } = useCollection(productsCollection);

  const [api, setApi] = useState<CarouselApi>()
 
  useEffect(() => {
    if (!api || !products || !productId) return;

    const productIndex = products.findIndex(p => p.id === productId);

    if (productIndex !== -1) {
      api.scrollTo(productIndex);
    }

  }, [api, products, productId]);


  return (
    <div className="container py-16 md:py-24">
      <AnimateOnScroll>
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-headline font-bold">Our Peptides</h1>
          <p className="text-muted-foreground text-lg mt-4">
            Explore our range of high-purity peptides, scientifically formulated for your wellness goals.
          </p>
        </div>
      </AnimateOnScroll>

      {isLoading && <p className="text-center">Loading products...</p>}

      {products && (
        <Carousel
          setApi={setApi}
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full max-w-6xl mx-auto"
        >
          <CarouselContent>
            {products.map((product) => (
              <CarouselItem key={product.id} className="md:basis-full">
                <Card className="overflow-hidden">
                    <CardContent className="p-0">
                        <div id={product.id} className="grid md:grid-cols-2 gap-8 md:gap-12 items-center group">
                            {/* Image on the left */}
                            <div className="relative aspect-square bg-secondary flex items-center justify-center p-4">
                            {product.image ? (
                                <Image 
                                src={product.image} 
                                alt={product.name}
                                fill
                                className="object-contain transition-transform duration-500 ease-in-out group-hover:scale-105"
                                sizes="(max-width: 768px) 100vw, 50vw"
                                />
                            ) : (
                                <div className="bg-secondary flex items-center justify-center h-full">
                                <FlaskConical className="h-24 w-24 text-muted-foreground" />
                                </div>
                            )}
                            </div>

                            {/* Name and Description on the right */}
                            <div className="space-y-4 p-6">
                            <div className="flex items-center gap-3">
                                <FlaskConical className="h-8 w-8 text-primary transition-transform duration-300 ease-in-out group-hover:scale-110" />
                                <h2 className="text-3xl font-headline font-semibold">{product.name}</h2>
                            </div>
                            <p className="text-lg font-semibold text-foreground">{product.description}</p>
                            <p className="text-muted-foreground leading-relaxed">{product.description_long}</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="-left-4 md:-left-12" />
          <CarouselNext className="-right-4 md:-right-12" />
        </Carousel>
      )}
    </div>
  );
}
