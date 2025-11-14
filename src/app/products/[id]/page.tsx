
'use client';
import { useFirebase, useDoc, useMemoFirebase } from "@/firebase";
import { doc } from "firebase/firestore";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { AnimateOnScroll } from "@/components/ui/animate-on-scroll";
import { Badge } from "@/components/ui/badge";

export default function ProductDetailPage({ params }: { params: { id: string } }) {
    const { firestore } = useFirebase();

    const productRef = useMemoFirebase(() => {
        if (!firestore || !params.id) return null;
        return doc(firestore, 'products', params.id);
    }, [firestore, params.id]);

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
                    <div className="relative aspect-square bg-secondary rounded-lg shadow-lg flex items-center justify-center p-8 group">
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
                        <h1 className="text-4xl md:text-5xl font-headline font-bold">{product.name}</h1>
                        <h3 className="text-xl text-muted-foreground font-semibold">{product.subtitle}</h3>
                        
                        <div className="prose dark:prose-invert lg:prose-lg max-w-none">
                            <p>{product.description_long}</p>
                        </div>
                        
                        <div className="border-t pt-6">
                            <h4 className="text-lg font-semibold mb-4">Key Specifications</h4>
                            <ul className="space-y-2 text-muted-foreground">
                                <li className="flex items-center gap-2"><Badge variant="outline">Purity:</Badge> 99%+ (Guaranteed)</li>
                                <li className="flex items-center gap-2"><Badge variant="outline">Format:</Badge> Lyophilized (Freeze-Dried) Powder</li>
                                <li className="flex items-center gap-2"><Badge variant="outline">Verification:</Badge> Third-Party Lab Tested</li>
                                <li className="flex items-center gap-2"><Badge variant="outline">Storage:</Badge> Store in a cool, dark, dry place. (See FAQ for details).</li>
                            </ul>
                        </div>

                        <div className="bg-secondary p-6 rounded-lg shadow-inner mt-8">
                            <h4 className="text-2xl font-headline font-semibold mb-2">Inquire for Eligibility</h4>
                            <p className="text-muted-foreground mb-4">
                                Our products are available exclusively for verified medical, wellness, and research partners. To learn more or to begin the eligibility process, please contact our team.
                            </p>
                            <Button asChild size="lg">
                                <Link href="/contact">Contact Us</Link>
                            </Button>
                        </div>
                        
                        <div className="text-xs text-muted-foreground italic pt-4">
                            <p><strong>Legal Disclaimer:</strong> This product is intended for research purposes only and is not for human consumption. It is not intended to diagnose, treat, cure, or prevent any disease.</p>
                        </div>
                    </div>
                </div>
            </AnimateOnScroll>
        </div>
    );
}
