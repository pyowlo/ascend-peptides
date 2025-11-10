
'use client';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { AnimateOnScroll } from "@/components/ui/animate-on-scroll";
import { useCollection, useFirebase, useMemoFirebase, useUser } from "@/firebase";
import { collection, doc } from "firebase/firestore";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { addDocumentNonBlocking, updateDocumentNonBlocking } from "@/firebase/non-blocking-updates";
import { useToast } from "@/hooks/use-toast";
import { useUserIsAdmin } from "@/hooks/use-user-is-admin";
import { initiateAnonymousSignIn } from "@/firebase/non-blocking-login";

const faqSchema = z.object({
  question: z.string().min(1, "Question is required"),
  answer: z.string().min(1, "Answer is required"),
});

type FaqFormValues = z.infer<typeof faqSchema>;

function FaqForm({ faq, onSave }: { faq?: { id: string, question: string, answer: string }, onSave: () => void }) {
  const { firestore } = useFirebase();
  const { toast } = useToast();
  const faqsCollection = useMemoFirebase(() => firestore ? collection(firestore, 'faqs') : null, [firestore]);
  const form = useForm<FaqFormValues>({
    resolver: zodResolver(faqSchema),
    defaultValues: faq || { question: "", answer: "" },
  });

  const onSubmit = (data: FaqFormValues) => {
    if (faq && firestore) {
      updateDocumentNonBlocking(doc(firestore, 'faqs', faq.id), data);
      toast({ title: "FAQ Updated!" });
    } else if (faqsCollection) {
      addDocumentNonBlocking(faqsCollection, data);
      toast({ title: "FAQ Added!" });
    }
    onSave();
    form.reset();
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="question"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Question</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="answer"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Answer</FormLabel>
              <FormControl>
                <Textarea {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit">Save</Button>
      </form>
    </Form>
  );
}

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
  const { user, isUserLoading } = useUser();
  const isAdmin = useUserIsAdmin();


  useEffect(() => {
    if (!isUserLoading && !user) {
      initiateAnonymousSignIn();
    }
  }, [isUserLoading, user]);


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
