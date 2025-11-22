
'use client';
import { useFirebase, useDoc, useMemoFirebase } from "@/firebase";
import { doc } from "firebase/firestore";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { AnimateOnScroll } from "@/components/ui/animate-on-scroll";
import { Badge } from "@/components/ui/badge";
import { use } from "react";

export default function ProductDetailPage({ params }: { params: { id: string } }) {
    const { firestore } = useFirebase();

    const productRef = useMemoFirebase(() => {
        if (!firestore || !params.id) return null;
        return doc(firestore, 'products', params.id);
    }, [firestore, params]);

    const { data: product, isLoading } = useDoc(productRef);

    if (isLoading) {
        return <p className="text-center py-24">Loading Product Details...</p>;
    }

    if (!product) {
        return <p className="text-center py-24">Product not found.</p>;
    }

    return (
        <div className="container py-16 md:py-24">
            <AnimateOnScroll>
                <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-start">
                    {/* Left Column: Image */}
                    <div className="relative aspect-square bg-brand-dark rounded-lg shadow-lg flex items-center justify-center p-8 group">
                        {product.image && (
                            <Image
                                src={product.image}
                                alt={product.name}
                                fill
                                className="object-contain transition-transform duration-500 ease-in-out group-hover:scale-105"
                                sizes="(max-width: 768px) 100vw, 50vw"
                            />
                        )}
                    </div>

                    {/* Right Column: Details */}
                    <div className="space-y-6">
                        <h1 className="text-4xl md:text-5xl font-headline font-bold text-brand-dark">{product.name}</h1>
                        <h3 className="text-xl text-black font-semibold">{product.subtitle}</h3>
                        
                        <div className="prose dark:prose-invert lg:prose-lg max-w-none text-black prose-p:text-justify">
                            <p>{product.description_long}</p>
                        </div>
                        
                        <div className="border-t pt-6">
                            <h4 className="text-lg font-semibold mb-4">Key Specifications</h4>
                            <ul className="space-y-2 text-muted-foreground">
                                <li className="flex items-center gap-2"><Badge variant="outline">Purity:</Badge> 99%+ (Guaranteed)</li>
                                <li className="flex items-center gap-2"><Badge variant="outline">Format:</Badge> Lyophilized (Freeze-Dried) Powder</li>
                                <li className="flex items-center gap-2"><Badge variant="outline">Storage:</Badge> Store in a freezer for long-term use. (See FAQ for details).</li>
                            </ul>
                        </div>

                        <div className="bg-secondary p-6 rounded-lg shadow-inner mt-8">
                            <h4 className="text-2xl font-headline font-semibold mb-2 text-brand-dark">Ready to Order?</h4>
                            <p className="text-black mb-4">
                                It's easy. Simply contact us with your desired items, and our team will get back to you with payment and shipping details.
                            </p>
                            <Button asChild size="lg" className="bg-brand-dark text-white">
                                <Link href="/contact">Contact Us Now</Link>
                            </Button>
                        </div>
                        
                        <div className="text-xs text-black italic pt-4">
                            <p>This product is for personal wellness use. As with any supplement, please consult with your healthcare professional to see if this product is right for you.</p>
                        </div>
                    </div>
                </div>
            </AnimateOnScroll>
        </div>
    );
}
