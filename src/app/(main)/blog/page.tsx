'use client';
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import { AnimateOnScroll } from "@/components/ui/animate-on-scroll";
import { useCollection, useFirebase, useMemoFirebase } from "@/firebase";
import { collection, query, orderBy } from "firebase/firestore";

export default function BlogPage() {
  const { firestore } = useFirebase();
  const blogPostsCollection = useMemoFirebase(() => firestore ? collection(firestore, 'blog_posts') : null, [firestore]);
  const postsQuery = useMemoFirebase(() => blogPostsCollection ? query(blogPostsCollection, orderBy('date', 'desc')) : null, [blogPostsCollection]);
  const { data: posts, isLoading } = useCollection(postsQuery);

  return (
    <div className="container py-16 md:py-24">
      <AnimateOnScroll>
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h1 className="text-4xl md:text-5xl font-headline font-bold">The Ascend Blog</h1>
          <p className="text-muted-foreground text-lg mt-4">
            Insights, research, and news from the world of peptide science and wellness.
          </p>
        </div>
      </AnimateOnScroll>

      {isLoading && <p className="text-center">Loading posts...</p>}

      <div className="max-w-3xl mx-auto space-y-12">
        {posts?.map((post, index) => {
           const imageUrl = post.imageUrl;
           return (
            <AnimateOnScroll key={post.slug} delay={index * 100}>
              <Card className="flex flex-col md:flex-row shadow-subtle hover:shadow-subtle-hover transition-shadow duration-300 group h-full">
                {imageUrl && (
                  <div className="relative md:w-1/3 aspect-video md:aspect-auto overflow-hidden rounded-t-lg md:rounded-l-lg md:rounded-t-none">
                    <Link href={`/blog/${post.slug}`}>
                      <Image 
                        src={imageUrl} 
                        alt={post.title}
                        fill
                        className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    </Link>
                  </div>
                )}
                <div className="flex flex-col flex-1">
                  <CardHeader>
                    <CardTitle className="text-xl font-headline">
                      <Link href={`/blog/${post.slug}`} className="hover:text-primary transition-colors">{post.title}</Link>
                    </CardTitle>
                    <p className="text-sm text-muted-foreground pt-1">{format(new Date(post.date), 'MMMM d, yyyy')}</p>
                  </CardHeader>
                  <CardContent className="flex-grow flex flex-col">
                    <p className="text-muted-foreground flex-grow">{post.excerpt}</p>
                    <Button asChild variant="link" className="p-0 justify-start mt-4">
                      <Link href={`/blog/${post.slug}`}>Read More &rarr;</Link>
                    </Button>
                  </CardContent>
                </div>
              </Card>
            </AnimateOnScroll>
        )})}
      </div>
    </div>
  );
}
