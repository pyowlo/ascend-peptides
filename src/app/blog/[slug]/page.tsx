
'use client';
import { notFound } from "next/navigation";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { format } from "date-fns";
import { AnimateOnScroll } from "@/components/ui/animate-on-scroll";
import { useFirebase, useCollection, useMemoFirebase } from "@/firebase";
import { collection, query, where, limit } from "firebase/firestore";
import { useEffect } from "react";

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const { firestore } = useFirebase();
  
  const blogPostsCollection = useMemoFirebase(() => firestore ? collection(firestore, 'blog_posts') : null, [firestore]);
  
  const postQuery = useMemoFirebase(
    () => blogPostsCollection ? query(blogPostsCollection, where('slug', '==', params.slug), limit(1)) : null,
    [blogPostsCollection, params.slug]
  );
  
  const { data: posts, isLoading } = useCollection(postQuery);

  const post = posts?.[0];

  useEffect(() => {
    if (!isLoading && !post) {
      // notFound(); // This causes issues in client components with hooks
    }
  }, [isLoading, post]);

  if (isLoading) {
    return <p className="container text-center py-24">Loading post...</p>;
  }

  if (!post) {
    // A simple not found message for client-side rendering
    return <p className="container text-center py-24">Post not found.</p>;
  }

  const postImage = post.image ? PlaceHolderImages.find(p => p.id === post.image) : null;
  const imageUrl = post.imageUrl || postImage?.imageUrl;

  return (
    <article className="container max-w-4xl py-16 md:py-24">
      <AnimateOnScroll>
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-headline font-bold">{post.title}</h1>
          <div className="text-muted-foreground text-lg mt-4 space-y-1">
            {post.author && <p>Written by {post.author}</p>}
            <p>Published on {format(new Date(post.date), 'MMMM d, yyyy')}</p>
          </div>
        </div>
      </AnimateOnScroll>

      {imageUrl && (
        <AnimateOnScroll delay={100}>
          <div className="relative aspect-video rounded-xl overflow-hidden mb-12 shadow-lg group">
            <Image
              src={imageUrl}
              alt={post.title}
              fill
              className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
              data-ai-hint={postImage?.imageHint}
              priority
            />
          </div>
        </AnimateOnScroll>
      )}
      
      <AnimateOnScroll delay={200}>
        <div
          className="prose dark:prose-invert lg:prose-lg max-w-none mx-auto"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
      </AnimateOnScroll>

    </article>
  );
}
