
'use client';

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, FlaskConical } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { AnimateOnScroll } from "@/components/ui/animate-on-scroll";
import { useCollection, useFirebase, useMemoFirebase } from "@/firebase";
import { collection, query, orderBy, limit } from "firebase/firestore";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import React from "react";

export default function Home() {
  const { firestore } = useFirebase();

  const productsCollection = useMemoFirebase(() => firestore ? collection(firestore, 'products') : null, [firestore]);
  const { data: products, isLoading: isLoadingProducts } = useCollection(productsCollection);
  
  const blogPostsCollection = useMemoFirebase(() => firestore ? collection(firestore, 'blog_posts') : null, [firestore]);
  const latestPostsQuery = useMemoFirebase(() => blogPostsCollection ? query(blogPostsCollection, orderBy("date", "desc"), limit(3)) : null, [blogPostsCollection]);
  const { data: latestPosts, isLoading: isLoadingPosts } = useCollection(latestPostsQuery);

  const heroImage = PlaceHolderImages.find(p => p.id === "home-hero");
  const whyUsImage = PlaceHolderImages.find(p => p.id === "why-us");

  const plugin = React.useRef(
    Autoplay({ delay: 3000, stopOnInteraction: true, stopOnHover: true })
  );

  const ProductCard = ({ product }: { product: any }) => {
    const Icon = FlaskConical;
    return (
      <Link href={`/products?id=${product.id}`} className="h-full flex">
        <Card className="flex flex-col hover:shadow-lg transition-shadow duration-300 group w-full">
          {product.image ? (
            <div className="relative aspect-video overflow-hidden rounded-t-lg">
                <Image 
                  src={product.image} 
                  alt={product.name}
                  fill
                  className="object-cover rounded-t-lg transition-transform duration-500 ease-in-out group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
            </div>
          ) : (
              <div className="relative aspect-video overflow-hidden rounded-t-lg bg-secondary flex items-center justify-center">
                  <Icon className="h-16 w-16 text-muted-foreground" />
              </div>
          )}
          <CardHeader>
            <CardTitle className="text-xl font-headline flex items-center gap-2">
              <Icon className="h-6 w-6 text-primary transition-transform duration-300 ease-in-out hover:scale-110" />
              {product.name}
            </CardTitle>
          </CardHeader>
          <CardContent className="flex-grow flex flex-col">
            <p className="text-muted-foreground flex-grow break-words">{product.description}</p>
          </CardContent>
        </Card>
      </Link>
    );
  }

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="w-full py-16 md:py-24 text-center">
        <div className="container max-w-4xl mx-auto px-4">
            <AnimateOnScroll>
                <h1 className="text-4xl md:text-6xl font-headline font-bold mb-4 tracking-tight">
                    Elevate Your Wellness Journey
                </h1>
            </AnimateOnScroll>
            <AnimateOnScroll delay={100}>
                <p className="text-lg md:text-xl text-muted-foreground mb-8">
                    Discover the transformative power of premium peptides for optimal health, recovery, and performance.
                </p>
            </AnimateOnScroll>
            <AnimateOnScroll delay={200}>
                <Button asChild size="lg">
                    <Link href="/blog">Explore Our Research</Link>
                </Button>
            </AnimateOnScroll>
        </div>
        {heroImage && (
            <div className="mt-12 w-[90%] mx-auto relative aspect-video rounded-xl overflow-hidden shadow-lg group">
                <Image
                    src={heroImage.imageUrl}
                    alt={heroImage.description}
                    fill
                    className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
                    priority
                    data-ai-hint={heroImage.imageHint}
                />
            </div>
        )}
    </section>

      {/* Why Choose Us Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container grid md:grid-cols-2 gap-12 items-center">
          <AnimateOnScroll>
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-headline font-bold">Why Ascend Peptides?</h2>
              <p className="text-muted-foreground text-lg">
                We are committed to providing the highest quality peptides, backed by rigorous scientific research and an unwavering commitment to purity and efficacy.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-4">
                  <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0 transition-transform duration-300 ease-in-out hover:scale-110" />
                  <div>
                    <h3 className="font-semibold">Purity Guaranteed</h3>
                    <p className="text-muted-foreground">Third-party tested for purity, potency, and quality you can trust.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0 transition-transform duration-300 ease-in-out hover:scale-110" />
                  <div>
                    <h3 className="font-semibold">Scientifically Formulated</h3>
                    <p className="text-muted-foreground">Our products are based on the latest scientific research to ensure maximum effectiveness.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0 transition-transform duration-300 ease-in-out hover:scale-110" />
                  <div>
                    <h3 className="font-semibold">Dedicated Support</h3>
                    <p className="text-muted-foreground">Our team of experts is here to guide you on your wellness journey.</p>
                  </div>
                </li>
              </ul>
            </div>
          </AnimateOnScroll>
          <AnimateOnScroll delay={100}>
            <div className="relative aspect-square rounded-xl overflow-hidden shadow-lg group">
              {whyUsImage && (
                  <Image
                      src={whyUsImage.imageUrl}
                      alt={whyUsImage.description}
                      fill
                      className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
                      data-ai-hint={whyUsImage.imageHint}
                      sizes="(max-width: 768px) 100vw, 50vw"
                  />
              )}
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="container">
          <AnimateOnScroll>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="text-3xl md:text-4xl font-headline font-bold">Our Featured Peptides</h2>
              <p className="text-muted-foreground text-lg mt-4">
                Targeted formulations to help you achieve your specific wellness goals.
              </p>
            </div>
          </AnimateOnScroll>

          {isLoadingProducts && <p className="text-center">Loading products...</p>}

          {!isLoadingProducts && products && products.length >= 4 && (
            <Carousel
              plugins={[plugin.current]}
              opts={{
                align: "start",
                loop: true,
              }}
              className="w-full"
            >
              <CarouselContent>
                {products.map((product) => (
                  <CarouselItem key={product.id} className="md:basis-1/2 lg:basis-1/3">
                    <div className="p-1 h-full">
                      <ProductCard product={product} />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
          )}

          {!isLoadingProducts && products && products.length > 0 && products.length < 4 && (
            <div className="grid md:grid-cols-3 gap-8">
              {products.map((product, index) => (
                <AnimateOnScroll key={product.id} delay={index * 100}>
                  <ProductCard product={product} />
                </AnimateOnScroll>
              ))}
            </div>
          )}

        </div>
      </section>

      {/* Featured Blog Posts Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container">
          <AnimateOnScroll>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="text-3xl md:text-4xl font-headline font-bold">From Our Blog</h2>
              <p className="text-muted-foreground text-lg mt-4">
                Stay informed with the latest news, research, and insights in the world of peptide therapy.
              </p>
            </div>
          </AnimateOnScroll>
          <div className="grid md:grid-cols-3 gap-8">
            {isLoadingPosts && <p>Loading posts...</p>}
            {latestPosts?.map((post, index) => {
              const postImage = post.image ? PlaceHolderImages.find(p => p.id === post.image) : null;
              const imageUrl = post.imageUrl || postImage?.imageUrl;
              return (
              <AnimateOnScroll key={post.slug} delay={index * 100}>
                <Card className="flex flex-col hover:shadow-lg transition-shadow duration-300 group h-full">
                  {imageUrl && (
                    <div className="relative aspect-video overflow-hidden rounded-t-lg">
                       <Link href={`/blog/${post.slug}`}>
                          <Image 
                            src={imageUrl} 
                            alt={post.title}
                            fill
                            className="object-cover rounded-t-lg transition-transform duration-500 ease-in-out group-hover:scale-105"
                            data-ai-hint={postImage?.imageHint}
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          />
                        </Link>
                    </div>
                  )}
                  <CardHeader>
                    <CardTitle className="text-xl font-headline">
                      <Link href={`/blog/${post.slug}`} className="hover:text-primary transition-colors">{post.title}</Link>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex-grow flex flex-col">
                    <p className="text-muted-foreground flex-grow">{post.excerpt}</p>
                    <Button asChild variant="link" className="p-0 justify-start mt-4">
                      <Link href={`/blog/${post.slug}`}>Read More &rarr;</Link>
                    </Button>
                  </CardContent>
                </Card>
              </AnimateOnScroll>
            )})}
          </div>
        </div>
      </section>
    </div>
  );
    

    




    