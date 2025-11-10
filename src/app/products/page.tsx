
'use client';
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AnimateOnScroll } from "@/components/ui/animate-on-scroll";
import { useCollection, useFirebase, useMemoFirebase } from "@/firebase";
import { collection } from "firebase/firestore";
import { FlaskConical } from "lucide-react";

export default function ProductsPage() {
  const { firestore } = useFirebase();
  const productsCollection = useMemoFirebase(() => firestore ? collection(firestore, 'products') : null, [firestore]);
  const { data: products, isLoading } = useCollection(productsCollection);

  return (
    <div className="container py-16 md:py-24">
      <AnimateOnScroll>
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h1 className="text-4xl md:text-5xl font-headline font-bold">Our Peptides</h1>
          <p className="text-muted-foreground text-lg mt-4">
            Explore our range of high-purity peptides, scientifically formulated for your wellness goals.
          </p>
        </div>
      </AnimateOnScroll>

      {isLoading && <p className="text-center">Loading products...</p>}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {products?.map((product, index) => {
           const Icon = FlaskConical;
           return (
            <AnimateOnScroll key={product.id} delay={index * 100}>
              <Card className="flex flex-col hover:shadow-lg transition-shadow duration-300 group h-full">
                {product.image && (
                  <div className="relative aspect-video overflow-hidden rounded-t-lg">
                    <Image 
                      src={product.image} 
                      alt={product.name}
                      fill
                      className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </div>
                )}
                {!product.image && (
                    <div className="relative aspect-video overflow-hidden rounded-t-lg bg-secondary flex items-center justify-center">
                        <Icon className="h-16 w-16 text-muted-foreground" />
                    </div>
                )}
                <CardHeader>
                    <CardTitle className="text-xl font-headline flex items-center gap-2">
                      <Icon className="h-6 w-6 text-primary transition-transform duration-300 ease-in-out hover:scale-110" />
                      {product.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex-grow flex flex-col">
                    <p className="text-muted-foreground flex-grow break-words">{product.description}</p>
                  </CardContent>
              </Card>
            </AnimateOnScroll>
        )})}
      </div>
    </div>
  );
}

    
