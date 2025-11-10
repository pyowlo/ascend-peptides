

import { getBlogPost, getBlogPosts } from "@/lib/blog-posts";
import { notFound } from "next/navigation";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { format } from "date-fns";
import { Card, CardContent } from "@/components/ui/card";
import { AnimateOnScroll } from "@/components/ui/animate-on-scroll";

export async function generateStaticParams() {
  const posts = getBlogPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getBlogPost(params.slug);

  if (!post) {
    notFound();
  }

  const postImage = PlaceHolderImages.find(p => p.id === post.image);

  return (
    <article className="container max-w-4xl py-16 md:py-24">
      <AnimateOnScroll>
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-headline font-bold">{post.title}</h1>
          <p className="text-muted-foreground text-lg mt-4">
            {format(new Date(post.date), 'MMMM d, yyyy')}
          </p>
        </div>
      </AnimateOnScroll>

      {postImage && (
        <AnimateOnScroll delay={100}>
          <div className="relative aspect-video rounded-xl overflow-hidden mb-12 shadow-lg group">
            <Image
              src={postImage.imageUrl}
              alt={postImage.description}
              fill
              className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
              data-ai-hint={postImage.imageHint}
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
