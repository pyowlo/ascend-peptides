
'use client';
import { notFound } from "next/navigation";
import Image from "next/image";
import { useFirebase, useDoc, useMemoFirebase } from "@/firebase";
import { doc } from "firebase/firestore";
import { AnimateOnScroll } from "@/components/ui/animate-on-scroll";
import { FlaskConical } from "lucide-react";
import { useEffect } from "react";

export default function ProductPage({ params }: { params: { id: string } }) {
  const { firestore } = useFirebase();

  const productRef = useMemoFirebase(
    () => (firestore && params.id ? doc(firestore, 'products', params.id) : null),
    [firestore, params.id]
  );
  
  const { data: product, isLoading } = useDoc(productRef);

  useEffect(() => {
    if (!isLoading && !product) {
      // notFound() is for server components, this is a client component
      // so we can just show a not found message
    }
  }, [isLoading, product]);

  if (isLoading) {
    return <p className="container text-center py-24">Loading product...</p>;
  }

  if (!product) {
    return <p className="container text-center py-24">Product not found.</p>;
  }

  const Icon = FlaskConical;

  return (
    <article className="container max-w-4xl py-16 md:py-24">
       <AnimateOnScroll>
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center group">
          {/* Image on the left */}
          <div className="relative aspect-square rounded-xl overflow-hidden shadow-lg bg-secondary flex items-center justify-center p-4">
            {product.image ? (
              <Image 
                src={product.image} 
                alt={product.name}
                fill
                className="object-contain transition-transform duration-500 ease-in-out group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
            ) : (
              <div className="bg-secondary flex items-center justify-center h-full">
                <Icon className="h-24 w-24 text-muted-foreground" />
              </div>
            )}
          </div>

          {/* Name and Description on the right */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Icon className="h-8 w-8 text-primary transition-transform duration-300 ease-in-out group-hover:scale-110" />
              <h1 className="text-3xl font-headline font-semibold">{product.name}</h1>
            </div>
            <p className="text-lg font-semibold text-foreground">{product.description}</p>
            <p className="text-muted-foreground leading-relaxed">{product.description_long}</p>
          </div>
        </div>
      </AnimateOnScroll>
    </article>
  );
}

