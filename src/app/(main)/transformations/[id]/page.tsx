
'use client';
import { useFirebase, useDoc, useMemoFirebase } from "@/firebase";
import { doc } from "firebase/firestore";
import Image from "next/image";
import { AnimateOnScroll } from "@/components/ui/animate-on-scroll";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function TransformationDetailPage({ params }: { params: { id: string } }) {
    const { firestore } = useFirebase();

    const transformationRef = useMemoFirebase(() => {
        if (!firestore || !params.id) return null;
        return doc(firestore, 'transformations', params.id);
    }, [firestore, params.id]);

    const { data: transformation, isLoading } = useDoc(transformationRef);

    if (isLoading) {
        return <p className="text-center py-24">Loading Transformation Details...</p>;
    }

    if (!transformation) {
        return <p className="text-center py-24">Transformation not found.</p>;
    }

    return (
        <div className="bg-background">
            <div className="container py-16 md:py-24">
                <AnimateOnScroll>
                    <div className="text-center max-w-3xl mx-auto mb-12">
                         <h1 className="text-4xl md:text-5xl font-headline font-bold text-brand-dark">Transformation Story: {transformation.name}</h1>
                    </div>
                </AnimateOnScroll>
                <AnimateOnScroll delay={100}>
                    <div className="grid md:grid-cols-2 gap-8 items-center max-w-4xl mx-auto">
                        <div className="relative aspect-square rounded-xl overflow-hidden shadow-lg group">
                             <Image
                                src={transformation.beforeImageUrl}
                                alt={`Before transformation for ${transformation.name}`}
                                fill
                                className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
                                sizes="(max-width: 768px) 100vw, 50vw"
                            />
                            <div className="absolute bottom-4 left-4 bg-black/70 text-white px-4 py-2 rounded-lg font-bold text-lg">Before</div>
                        </div>
                        <div className="relative aspect-square rounded-xl overflow-hidden shadow-lg group">
                            <Image
                                src={transformation.afterImageUrl}
                                alt={`After transformation for ${transformation.name}`}
                                fill
                                className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
                                sizes="(max-width: 768px) 100vw, 50vw"
                            />
                             <div className="absolute bottom-4 left-4 bg-black/70 text-white px-4 py-2 rounded-lg font-bold text-lg">After</div>
                        </div>
                    </div>
                </AnimateOnScroll>
                 <AnimateOnScroll delay={200}>
                    <div className="max-w-3xl mx-auto mt-12">
                        <div className="prose lg:prose-xl max-w-none text-black text-justify">
                            <p>{transformation.story_long}</p>
                        </div>
                    </div>
                </AnimateOnScroll>
                 <AnimateOnScroll>
                    <div className="text-center mt-16">
                        <Button asChild size="lg">
                            <Link href="/products">Explore Our Products</Link>
                        </Button>
                    </div>
                </AnimateOnScroll>
            </div>
        </div>
    );
}
