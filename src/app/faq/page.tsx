
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { AnimateOnScroll } from "@/components/ui/animate-on-scroll";

const faqs = [
  {
    question: "What are peptides?",
    answer: "Peptides are short chains of amino acids, which are the building blocks of proteins. They act as signaling molecules in your body, instructing cells and molecules on what functions to perform."
  },
  {
    question: "Are peptides safe?",
    answer: "When sourced from a reputable supplier and used correctly, many peptides have a high safety profile. They are often naturally occurring in the body. However, it's crucial to consult with a healthcare professional before starting any new therapy."
  },
  {
    question: "How are peptides administered?",
    answer: "The administration method depends on the specific peptide. Common methods include subcutaneous injections, nasal sprays, and topical creams. Always follow the specific instructions for your product."
  },
  {
    question: "What is the difference between peptides and proteins?",
    answer: "The main difference is size. Peptides are generally defined as having 50 or fewer amino acids, while proteins are made up of longer chains. This smaller size allows peptides to be absorbed and utilized by the body more easily."
  },
  {
    question: "How should I store my peptides?",
    answer: "Most peptides are sensitive to light and temperature. They should typically be stored in a cool, dark place. Lyophilized (freeze-dried) peptides should be refrigerated, and once reconstituted with bacteriostatic water, they should be kept refrigerated and used within a specific timeframe."
  }
];

export default function FaqPage() {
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
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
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
