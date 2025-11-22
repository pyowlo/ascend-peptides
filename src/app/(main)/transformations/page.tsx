
'use client';
import { useCollection, useFirebase, useMemoFirebase } from "@/firebase";
import { collection } from "firebase/firestore";
import { AnimateOnScroll } from "@/components/ui/animate-on-scroll";
import { TransformationCard } from "@/components/transformation-card";

export default function TransformationsPage() {
  const { firestore } = useFirebase();

  const transformationsCollection = useMemoFirebase(() => firestore ? collection(firestore, 'transformations') : null, [firestore]);
  const { data: transformations, isLoading } = useCollection(transformationsCollection);

  return (
    <div className="container py-16 md:py-24">
      <AnimateOnScroll>
        <div className="text-center max-w-3xl mx-auto mb-16 ">
          <h1 className="text-4xl md:text-5xl font-headline font-bold text-brand-dark">Client Transformations</h1>
          <p className="text-black text-lg mt-4">
            Real stories from real clients. See the incredible impact of Ascend Peptides on health, wellness, and confidence.
          </p>
        </div>
      </AnimateOnScroll>

      {isLoading && <p className="text-center">Loading transformations...</p>}

      {transformations && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {transformations.map((testimonial, index) => (
            <AnimateOnScroll key={testimonial.id} delay={index * 100}>
              <TransformationCard testimonial={testimonial} />
            </AnimateOnScroll>
          ))}
        </div>
      )}
    </div>
  );
}
