
'use client';
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AnimateOnScroll } from "@/components/ui/animate-on-scroll";
import { useCollection, useFirebase, useMemoFirebase } from "@/firebase";
import { collection } from "firebase/firestore";

export default function ProductsPage() {
  const { firestore } = useFirebase();

  const productsCollection = useMemoFirebase(() => firestore ? collection(firestore, 'products') : null, [firestore]);
  const { data: products, isLoading } = useCollection(productsCollection);

  return (
    <div className="container py-16 md:py-24">
      <AnimateOnScroll>
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-headline font-bold text-brand-dark">Explore Our Wellness Peptides</h1>
          <p className="text-muted-foreground text-lg mt-4">
            Find the perfect product for your personal wellness journey. We are committed to providing high-purity, 99%+ peptides to support your goals. Browse our catalog below or contact us with any questions.
          </p>
        </div>
      </AnimateOnScroll>

      {isLoading && <p className="text-center">Loading products...</p>}

      {products && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <AnimateOnScroll key={product.id} delay={index * 100}>
              <Card className="flex flex-col shadow-subtle hover:shadow-subtle-hover transition-shadow duration-300 group h-full">
                <div className="relative aspect-square overflow-hidden rounded-t-lg bg-brand-dark flex items-center justify-center p-4">
                  {product.image ? (
                      <Image 
                        src={product.image} 
                        alt={product.name}
                        fill
                        className="object-contain transition-transform duration-500 ease-in-out group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                  ) : (
                    <div className="bg-brand-dark flex items-center justify-center h-full w-full">
                      {/* Placeholder */}
                    </div>
                  )}
                </div>
                <CardHeader className="flex-grow">
                  <CardTitle className="text-2xl font-headline text-brand-dark">{product.name}</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col">
                  <p className="text-muted-foreground mb-4 flex-grow">{product.tagline}</p>
                  <Button asChild className="w-full bg-brand-dark hover:bg-brand-dark/90">
                    <Link href={`/products/${product.id}`}>View Details</Link>
                  </Button>
                </CardContent>
              </Card>
            </AnimateOnScroll>
          ))}
        </div>
      )}
    </div>
  );
}
