
import { ContactForm } from "@/components/contact-form";
import { Mail, Phone, Clock } from "lucide-react";
import { AnimateOnScroll } from "@/components/ui/animate-on-scroll";

export default function ContactPage() {
  return (
    <div className="bg-background">
      <div className="container py-16 md:py-24">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-headline font-bold">Contact Us</h1>
          <p className="text-muted-foreground text-lg mt-4">
            We're here to help. Reach out to us with any questions or inquiries.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mt-16 max-w-6xl mx-auto">
          <AnimateOnScroll>
            <div className="space-y-8">
              <h2 className="text-2xl font-headline font-semibold">Get in Touch</h2>
              <div className="flex items-start gap-4">
                <Mail className="h-6 w-6 text-primary mt-1 transition-transform duration-300 ease-in-out hover:scale-110" />
                <div>
                  <h3 className="font-semibold">Email</h3>
                  <p className="text-muted-foreground">For general inquiries, support, and sales.</p>
                  <a href="mailto:support@ascendpeptides.com" className="text-primary hover:underline">
                    support@ascendpeptides.com
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="h-6 w-6 text-primary mt-1 transition-transform duration-300 ease-in-out hover:scale-110" />
                <div>
                  <h3 className="font-semibold">Phone</h3>
                  <p className="text-muted-foreground">For direct assistance during business hours.</p>
                  <a href="tel:+18005551234" className="text-primary hover:underline">
                    +1 (800) 555-1234
                  </a>
                </div>
              </div>
               <div className="flex items-start gap-4">
                <Clock className="h-6 w-6 text-primary mt-1 transition-transform duration-300 ease-in-out hover:scale-110" />
                <div>
                  <h3 className="font-semibold">Business Hours</h3>
                  <p className="text-muted-foreground">
                    Monday – Friday: 9am – 5pm EST
                  </p>
                  <p className="text-muted-foreground">
                    Weekends & Holidays: Closed
                  </p>
                </div>
              </div>
            </div>
          </AnimateOnScroll>
          <AnimateOnScroll delay={100}>
            <div>
              <h2 className="text-2xl font-headline font-semibold mb-8">Send Us a Message</h2>
              <ContactForm />
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </div>
  );
}
