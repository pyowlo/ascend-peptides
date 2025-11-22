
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
import Link from 'next/link';

const faqs = [
    // Category: Our Peptides & Quality
    {
      id: "quality-1",
      question: "What are peptides, anyway?",
      answer: "Think of them as \"messengers.\" They are small chains of amino acids that tell your body's cells what to do. They're a key part of supporting your body's natural systems for wellness, energy, and vitality."
    },
    {
      id: "quality-2",
      question: "What are your different peptides for?",
      answer: <>We offer several peptides, each for different wellness goals. Tirzepatide and Retatrutide are widely known for their role in metabolic wellness. Epitalon is studied for its connection to longevity and cellular health. We encourage you to read more on our <Link href="/products" className="underline hover:text-primary">Products Page</Link>.</>
    },
    {
      id: "quality-3",
      question: "How do I know your products are high-quality?",
      answer: "Our clients' trust is our top priority. We source our peptides from top-tier facilities, and all products are guaranteed to have 99%+ purity. We are committed to providing safe and effective products for your wellness goals."
    },
    {
      id: "quality-4",
      question: "What is the proper way to store my peptides?",
      answer: "This is very important. For maximum stability, your peptides should be stored in a cool, dark place. The lyophilized (freeze-dried) powder is stable at room temperature. However, once reconstituted (mixed), it must be kept refrigerated."
    },
    {
      id: "quality-5",
      question: "What is the shelf life of the peptides?",
      answer: (
        <>
          <p>The shelf life depends on whether it is mixed or unmixed.</p>
          <ul className="list-disc pl-5 mt-2 space-y-2">
            <li><strong>Lyophilized (unmixed powder):</strong> The unmixed powder is stable and safe at room temperature. For long-term storage (12 months or more), we still recommend placing it in a refrigerator or freezer.</li>
            <li><strong>Reconstituted (mixed liquid):</strong> Once you have mixed the peptide with a solution, it must be refrigerated. Our company protocol is that a reconstituted peptide should be used within 30 days to ensure full potency and safety.</li>
          </ul>
        </>
      )
    },
    {
      id: "quality-6",
      question: "Is this right for my personal wellness?",
      answer: "Our products are used by many clients to support their wellness goals. However, like any new supplement or regimen, we highly recommend you consult with your healthcare professional to see if our peptides are a good fit for you."
    },
    // Category: Ordering & Shipping
    {
      id: "ordering-1",
      question: "How do I place an order?",
      answer: (
        <>
          <p>It's easy! We provide personal service. You can place an order by:</p>
          <ul className="list-disc pl-5 mt-2 space-y-2">
            <li>Filling out our <Link href="/contact" className="underline hover:text-primary">Contact Page</Link> form.</li>
            <li>Calling or texting us at +63 956 227 3044.</li>
            <li>Sending us a direct message on our social media pages. Just let us know what you'd like, and our team will assist you!</li>
          </ul>
        </>
      )
    },
    {
      id: "ordering-2",
      question: "What payment methods do you accept?",
      answer: "We accept Gcash and Bank Transfers. We will provide the payment details to you when you confirm your order."
    },
    {
      id: "ordering-3",
      question: "Where do you ship?",
      answer: "We currently ship to most major areas via LBC and J&T. We are expanding quickly, and full nationwide shipping is coming very soon!"
    },
    {
      id: "ordering-4",
      question: "How long does delivery take?",
      answer: "Once your order is confirmed and shipped, you can typically expect it within 3-7 business days, depending on your location. We will send you a tracking number so you can follow your package."
    },
    // Category: For Resellers
    {
      id: "resellers-1",
      question: "I want to become a reseller. How do I start?",
      answer: <>We'd love to partner with you! Please <Link href="/contact" className="underline hover:text-primary">Contact Us</Link> directly (on our contact page, social media, or at +63 956 227 3044) so we can set up a meeting to discuss the exciting details.</>
    },
    {
      id: "resellers-2",
      question: "Is there a discount or minimum order for resellers?",
      answer: "Yes, we offer special pricing and packages for our official resellers. We have a minimum order items to qualify, and we will provide all the details once we set the meeting."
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
      <div className="bg-brand-dark text-white">
        <div className="container max-w-4xl py-16 md:py-24">
            <AnimateOnScroll>
                <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-headline font-bold">Frequently Asked Questions</h1>
                <p className="text-slate-300 text-lg mt-4">
                    Find answers to our most common questions below. If your question is not answered here, please feel free to contact us directly.
                </p>
                </div>
            </AnimateOnScroll>


            <AnimateOnScroll delay={100}>
                <Accordion type="single" collapsible className="w-full">
                {faqs?.map((faq, index) => (
                    <AccordionItem key={faq.id} value={`item-${index}`} className="border-white/20">
                    <AccordionTrigger className="text-lg text-left hover:no-underline">{faq.question}</AccordionTrigger>
                    <AccordionContent className="text-base text-slate-300 space-y-2 text-justify">
                        {faq.answer}
                    </AccordionContent>
                    </AccordionItem>
                ))}
                </Accordion>
            </AnimateOnScroll>
        </div>
      </div>
      <AnimateOnScroll>
          <CallToAction
              title="Have More Questions?"
              description="Our team is here to support you. Contact us today to learn more about our products or to place your order!"
              buttonText="Contact Us"
              buttonLink="/contact"
          />
      </AnimateOnScroll>
    </>
  );
}
