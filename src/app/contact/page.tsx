
import { ContactForm } from "@/components/contact-form";
import { Mail, Phone, Clock, FileText } from "lucide-react";
import { AnimateOnScroll } from "@/components/ui/animate-on-scroll";

export default function ContactPage() {
  return (
    <div className="min-h-screen">
      <div className="grid md:grid-cols-5">
        {/* Left Column: Form */}
        <div className="md:col-span-3 bg-background p-8 md:p-16">
          <AnimateOnScroll>
            <div className="max-w-xl">
              <h1 className="text-4xl md:text-5xl font-headline font-bold text-brand-dark">Contact Us</h1>
              <h3 className="text-xl font-semibold mt-4">Begin Your Eligibility Inquiry</h3>
              <p className="text-muted-foreground text-lg mt-2 mb-8">
                Please fill out the form below, and a member of our team will review your submission and respond.
              </p>
              <ContactForm />
            </div>
          </AnimateOnScroll>
        </div>

        {/* Right Column: Details */}
        <div className="md:col-span-2 bg-brand-dark text-primary-foreground p-8 md:p-16 flex flex-col justify-center">
          <AnimateOnScroll>
            <div className="space-y-10">
              <div>
                <h3 className="text-2xl font-headline font-semibold mb-4">Contact Details</h3>
                <div className="flex items-center gap-4 mb-3">
                  <Mail className="h-5 w-5" />
                  <a href="mailto:peptides.ascend@gmail.com" className="hover:underline">
                    peptides.ascend@gmail.com
                  </a>
                </div>
                <div className="flex items-center gap-4">
                  <Phone className="h-5 w-5" />
                  <a href="tel:+639562273044" className="hover:underline">
                    +63 956 227 3044
                  </a>
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-headline font-semibold mb-4">Business Hours</h3>
                <div className="flex items-center gap-4">
                  <Clock className="h-5 w-5 flex-shrink-0" />
                  <div>
                    <p>Monday - Saturday</p>
                    <p>9:00 AM - 8:00 PM</p>
                  </div>
                </div>
              </div>
               <div>
                 <div className="flex items-start gap-4 border-t border-gray-500 pt-6">
                  <FileText className="h-5 w-5 flex-shrink-0 mt-1" />
                  <p className="text-sm italic text-gray-300">
                    <strong>Legal Disclaimer:</strong> All products are for research purposes only.
                  </p>
                </div>
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </div>
  );
}
