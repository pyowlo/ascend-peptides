
'use client';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { AnimateOnScroll } from "@/components/ui/animate-on-scroll";
import { useFirebase, useUser } from "@/firebase";
import { initiateAnonymousSignIn } from "@/firebase/non-blocking-login";
import { useEffect } from "react";


const staticFaqs = [
    {
      "id": "1",
      "question": "What are peptides?",
      "answer": "Peptides are short chains of amino acids that act as signaling molecules in the body, helping to regulate a wide variety of biological functions."
    },
    {
      "id": "2",
      "question": "Are your peptides tested for purity?",
      "answer": "Yes, all of our peptides undergo rigorous third-party testing to ensure the highest levels of purity, potency, and safety."
    },
    {
      "id": "3",
      "question": "How should I store my peptides?",
      "answer": "Peptides should be stored in a cool, dark place. For long-term storage, refrigeration is recommended to maintain optimal stability."
    },
    {
      "id": "4",
      "question": "Do I need a prescription?",
      "answer": "Our peptides are intended for research purposes only and are not for human consumption. A prescription is not required for purchase."
    }
  ];

export default function FaqPage() {
  const { auth } = useFirebase();
  const { user, isUserLoading } = useUser();


  useEffect(() => {
    if (!isUserLoading && !user && auth) {
      initiateAnonymousSignIn(auth);
    }
  }, [isUserLoading, user, auth]);


  return (
    <div className="container max-w-4xl py-16 md:py-24">
      <AnimateOnScroll>
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-headline font-bold">Frequently Asked Questions</h1>
          <p className="text-muted-foreground text-lg mt-4">
            Have questions? We have answers. If you can't find what you're looking for, feel free to contact us.
          </p>
        </div>
      </AnimateOnScroll>


      <AnimateOnScroll delay={100}>
        <Accordion type="single" collapsible className="w-full">
          {staticFaqs?.map((faq, index) => (
            <AccordionItem key={faq.id} value={`item-${index}`}>
              <AccordionTrigger className="text-lg text-left">{faq.question}</AccordionTrigger>
              <AccordionContent className="text-base text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </AnimateOnScroll>
    </div>
  );
}
