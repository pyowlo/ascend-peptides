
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
import { CallToAction } from "@/components/call-to-action";

const faqs = [
    // Category: Our Process & Eligibility
    {
      id: "eligibility-1",
      question: "Why can't I buy products directly from this website?",
      answer: "Our platform is for educational and informational purposes only. We specialize in providing high-purity compounds to qualified researchers, medical clinics, and wellness partners. Our products are not available for direct-to-consumer online purchase."
    },
    {
      id: "eligibility-2",
      question: "What do you mean by \"for eligibility\"?",
      answer: "\"Eligibility\" is the process we use to verify that interested parties are qualified to acquire our products. This typically includes, but is not limited to, licensed medical professionals, research institutions, and certified laboratories."
    },
    {
      id: "eligibility-3",
      question: "How do I start the process to acquire your products?",
      answer: "The first step is to contact us via our Contact Page. Please fill out the inquiry form with your details, your professional affiliation, and your specific interest. A member of our team will review your submission and respond to discuss the next steps."
    },
    {
      id: "eligibility-4",
      question: "Who is eligible to partner with Ascend Peptides?",
      answer: "We partner with a range of professionals, including research scientists, wellness clinics, and licensed healthcare providers who are conducting formal research or offering provider-supervised programs."
    },
    // Category: Product & Quality
    {
      id: "quality-1",
      question: "How do you guarantee the quality and purity of your peptides?",
      answer: "Quality is our primary commitment. Every batch of our peptides (including Tirzepatide, Retatrutide, and Epitalon) undergoes rigorous third-party laboratory testing to verify its identity, purity (typically 99%+), and potency."
    },
    {
      id: "quality-2",
      question: "Can I see the lab reports (Certificates of Analysis)?",
      answer: "Absolutely. We believe in full transparency. Certificates of Analysis (CoAs) for our current batches are available to all qualified clients and partners. Please inquire through our contact form for access to this documentation."
    },
    {
      id: "quality-3",
      question: "What is the proper way to store peptides?",
      answer: "For maximum stability and longevity, all peptides should be stored in a cool, dark place. Lyophilized (freeze-dried) powder is stable at room temperature for short periods but is best stored long-term in a freezer. Once reconstituted (mixed with solution), the peptide should be kept refrigerated."
    },
    // Category: Legal
    {
      id: "legal-1",
      question: "What does \"For Research Purposes Only\" mean?",
      answer: "This is our most important guideline. All products and information provided by Ascend Peptides are intended strictly for in-vitro laboratory research and development. They are not intended for human consumption, therapeutic use, or as medical advice."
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
    <>
        <div className="container max-w-4xl py-16 md:py-24">
            <AnimateOnScroll>
                <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-headline font-bold">Frequently Asked Questions</h1>
                <p className="text-muted-foreground text-lg mt-4">
                    Find answers to our most common questions below. If your question is not answered here, please feel free to contact us directly.
                </p>
                </div>
            </AnimateOnScroll>


            <AnimateOnScroll delay={100}>
                <Accordion type="single" collapsible className="w-full">
                {faqs?.map((faq, index) => (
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
        <AnimateOnScroll>
            <CallToAction
                title="Have More Questions?"
                description="Our team is here to support you. Contact us today to learn more about our products or our partnership process."
                buttonText="Contact Us"
                buttonLink="/contact"
            />
        </AnimateOnScroll>
    </>
  );
}
