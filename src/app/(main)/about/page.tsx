
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { AnimateOnScroll } from "@/components/ui/animate-on-scroll";
import { CheckCircle, Target, BookOpenText, Eye } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function AboutPage() {
  const aboutUsImage = PlaceHolderImages.find(p => p.id === "about-us");

  return (
    <div className="bg-background">
      <div className="bg-brand-dark text-primary-foreground">
        <div className="container pt-10 pb-4 md:pt-20 md:pb-4 max-w-4xl mx-auto">
          <AnimateOnScroll>
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-headline font-bold">
                About Ascend Peptides: Our Commitment to a Higher Standard
              </h1>
              <p className="text-slate-200 text-lg mt-6">
                Welcome to Ascend Peptides, a company founded on the belief that
                everyone deserves the tools to pursue a better, healthier version
                of themselves.
              </p>
            </div>
          </AnimateOnScroll>
          
          {aboutUsImage && (
            <AnimateOnScroll delay={50} className="mb-8">
              <div className="relative aspect-video rounded-xl overflow-hidden shadow-lg group">
                <Image
                  src={aboutUsImage.imageUrl}
                  alt={aboutUsImage.description}
                  fill
                  className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
                  data-ai-hint={aboutUsImage.imageHint}
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 1024px"
                />
              </div>
            </AnimateOnScroll>
          )}

          <AnimateOnScroll className="text-center mb-12">
            <p className="text-slate-200 text-lg mt-6 max-w-5xl mx-auto">
              Our name, "Ascend," was chosen deliberately. It represents our commitment to growth, improvement, and the shared journey of ascending to a new peak of wellness, together.
            </p>
          </AnimateOnScroll>

          <AnimateOnScroll delay={100} className="prose prose-invert lg:prose-lg max-w-none mx-auto space-y-8 text-justify">
              <section>
                  <div className="flex items-center gap-4 mb-4">
                      <div className="p-3 bg-white/10 rounded-full text-primary-foreground">
                          <BookOpenText className="h-6 w-6" />
                      </div>
                      <h2 className="text-3xl font-headline font-semibold !m-0">Our Story</h2>
                  </div>
                  <p className="text-slate-300">
                  Our story began with extensive research into the science of health
                  and human potential. We saw a clear need for a source that not only
                  provided high-quality compounds but also operated with total
                  transparency and a genuine desire to support its clients' goals.
                  We built Ascend Peptides to be that source.
                  </p>
              </section>

              <section>
                   <div className="flex items-center gap-4 mb-4">
                      <div className="p-3 bg-white/10 rounded-full text-primary-foreground">
                          <Target className="h-6 w-6" />
                      </div>
                      <h2 className="text-3xl font-headline font-semibold !m-0">Our Mission</h2>
                  </div>
                  <p className="text-slate-300">
                  Our mission is to provide high-quality, science-backed peptides with affordability. We prioritize building trust through unwavering transparency and delivering exceptional customer support. We are committed to ensuring our clients receive safe, effective products to support their health and wellness goals.
                  </p>
              </section>
              
              <section>
                  <div className="flex items-center gap-4 mb-4">
                      <div className="p-3 bg-white/10 rounded-full text-primary-foreground">
                          <Eye className="h-6 w-6" />
                      </div>
                      <h2 className="text-3xl font-headline font-semibold !m-0">Our Vision</h2>
                  </div>
                  <p className="text-slate-300">
                  Our vision is to be a trusted leader in premium peptide solutions, making advanced, science-driven wellness accessible to all. We strive to empower our clients with high-quality products and outstanding service, fostering confidence in their journey to better health.
                  </p>
              </section>
          </AnimateOnScroll>
        </div>
      </div>
      
      <div className="bg-brand-dark text-primary-foreground">
        <div className="container py-2 md:py-2 max-w-4xl mx-auto">
            <AnimateOnScroll delay={100} className="prose prose-invert lg:prose-lg max-w-none mx-auto space-y-8 text-justify">
                <section>
                    <h2 className="text-3xl font-headline font-semibold text-left !border-none !pt-0">Our Unwavering Promise to You</h2>
                    <p>
                    In an industry where quality is everything, our promise is our foundation. It is a three-part commitment to you.
                    </p>
                    <ul className="space-y-4 !pl-0">
                        <li className="flex items-start gap-4 !border-none !pb-0">
                            <CheckCircle className="h-6 w-6 text-primary-foreground mt-1 flex-shrink-0" />
                            <div>
                            <h3 className="font-semibold !m-0">1. Guaranteed Purity</h3>
                            <p className="!mt-1">
                                We guarantee a minimum of 99% purity on all our peptides. This is not just a goal, but our standard. Every product we offer is a result of a meticulous, high-quality process to ensure you receive safe and effective compounds.
                            </p>
                            </div>
                        </li>
                        <li className="flex items-start gap-4 !border-none !pb-0">
                            <CheckCircle className="h-6 w-6 text-primary-foreground mt-1 flex-shrink-0" />
                            <div>
                            <h3 className="font-semibold !m-0">2. Radical Transparency</h3>
                            <p className="!mt-1">
                                Trust is built, not claimed. We are committed to transparency in our processes and our products. We believe you have the right to know that what you're receiving is genuine, potent, and pure.
                            </p>
                            </div>
                        </li>
                        <li className="flex items-start gap-4 !border-none !pb-0">
                            <CheckCircle className="h-6 w-6 text-primary-foreground mt-1 flex-shrink-0" />
                            <div>
                            <h3 className="font-semibold !m-0">3. Outstanding Service</h3>
                            <p className="!mt-1">
                                Our commitment to quality extends to our customer support. We are here to provide outstanding service and foster a relationship built on confidence. Your goals are our priority, and we are dedicated to supporting your wellness journey.
                            </p>
                            </div>
                        </li>
                    </ul>
                </section>
            </AnimateOnScroll>
        </div>
      </div>
      <div className="container py-14 md:py-22 max-w-4xl mx-auto">
        <AnimateOnScroll>
             <section className="text-center pt-12">
                <h2 className="text-3xl font-headline font-semibold">Begin Your Journey</h2>
                <p>
                Explore our catalog of high-purity peptides or contact our team to learn more about our eligibility process. We are here to support your goals.
                </p>
                <div className="flex gap-4 justify-center mt-6">
                    <Button asChild size="lg">
                        <Link href="/products">Explore Our Products</Link>
                    </Button>
                    <Button asChild size="lg" variant="outline">
                        <Link href="/contact">Contact Us</Link>
                    </Button>
                </div>
            </section>
        </AnimateOnScroll>
      </div>
    </div>
  );
}
