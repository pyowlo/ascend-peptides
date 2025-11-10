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

export default function FaqPage() {
  const { auth, firestore } = useFirebase();
  const { user, isUserLoading } = useUser();
  const faqsCollection = useMemoFirebase(() => firestore ? collection(firestore, 'faqs') : null, [firestore]);
  const { data: faqs, isLoading } = useCollection(faqsCollection);
  const isAdmin = useUserIsAdmin();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingFaq, setEditingFaq] = useState<{ id: string, question: string, answer: string } | undefined>(undefined);

  useEffect(() => {
    if (!isUserLoading && !user) {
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

      {isAdmin && (
        <div className="text-center mb-8">
          <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
            <DialogTrigger asChild>
              <Button onClick={() => setEditingFaq(undefined)}>Add New FAQ</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{editingFaq ? 'Edit FAQ' : 'Add New FAQ'}</DialogTitle>
              </DialogHeader>
              <FaqForm faq={editingFaq} onSave={() => setIsFormOpen(false)} />
            </DialogContent>
          </Dialog>
        </div>
      )}

      <AnimateOnScroll delay={100}>
        <Accordion type="single" collapsible className="w-full">
          {isLoading && <p>Loading FAQs...</p>}
          {faqs?.map((faq, index) => (
            <AccordionItem key={faq.id} value={`item-${index}`}>
              <AccordionTrigger className="text-lg text-left">{faq.question}</AccordionTrigger>
              <AccordionContent className="text-base text-muted-foreground">
                {faq.answer}
                 {isAdmin && (
                   <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="link" className="p-0 mt-2" onClick={() => setEditingFaq(faq)}>Edit</Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Edit FAQ</DialogTitle>
                      </DialogHeader>
                      <FaqForm faq={editingFaq} onSave={() => {}} />
                    </DialogContent>
                  </Dialog>
                 )}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </AnimateOnScroll>
    </div>
  );
}
