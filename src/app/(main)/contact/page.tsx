
import { ContactForm } from "@/components/contact-form";
import { Mail, Phone, Clock, FileText, Facebook, Instagram } from "lucide-react";
import { AnimateOnScroll } from "@/components/ui/animate-on-scroll";
import Link from "next/link";
import { TikTok } from "@/components/icons";

export default function ContactPage() {
  return (
    <div className="min-h-screen">
      <div className="grid md:grid-cols-5">
        {/* Left Column: Form */}
        <div className="md:col-span-3 bg-background p-8 md:p-16">
          <AnimateOnScroll>
            <div className="max-w-xl">
              <h1 className="text-4xl md:text-5xl font-headline font-bold text-brand-dark">Get in Touch</h1>
              <h3 className="text-xl font-semibold mt-4">We'd love to hear from you.</h3>
              <p className="text-black text-lg mt-2 mb-8 text-justify">
                Ready to place an order? Have a question about our products or our reseller program? Fill out the form, or contact us directly by messaging us on our social media pages. Our team will get back to you!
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
              </div>
              <div>
                <h3 className="text-2xl font-headline font-semibold mb-4">Follow Us</h3>
                <div className="flex items-center gap-4 mb-3">
                    <Facebook className="h-5 w-5" />
                    <Link href="https://www.facebook.com/people/AscendOfficial/61580270062079/" target="_blank" rel="noopener noreferrer" className="hover:underline">
                        AscendOfficial
                    </Link>
                </div>
                <div className="flex items-center gap-4 mb-3">
                    <Instagram className="h-5 w-5" />
                     <Link href="https://www.instagram.com/_ascendofficial/" target="_blank" rel="noopener noreferrer" className="hover:underline">
                        @_ascendofficial
                    </Link>
                </div>
                <div className="flex items-center gap-4">
                    <TikTok className="h-5 w-5" />
                     <Link href="https://www.tiktok.com/@ascendofficialph?_r=1&_t=ZS-91IBCDG5M81" target="_blank" rel="noopener noreferrer" className="hover:underline">
                        @ascendofficialph
                    </Link>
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
                 <h3 className="text-2xl font-headline font-semibold mb-4">A Note on Wellness</h3>
                 <div className="flex items-start gap-4">
                  <FileText className="h-5 w-5 flex-shrink-0 mt-1" />
                  <p className="text-sm text-gray-300 text-justify">
                    All products are for personal wellness use. As with any supplement, we recommend you consult with your healthcare professional to see if our products are a good fit for you.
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
