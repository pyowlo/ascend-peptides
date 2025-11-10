
import Image from "next/image";
import Link from "next/link";
import { getBlogPosts } from "@/lib/blog-posts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { format } from "date-fns";

export default function BlogPage() {
  const posts = getBlogPosts();

  return (
    <div className="container py-16 md:py-24">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h1 className="text-4xl md:text-5xl font-headline font-bold">The Ascend Blog</h1>
        <p className="text-muted-foreground text-lg mt-4">
          Insights, research, and news from the world of peptide science and wellness.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.map((post) => {
           const postImage = PlaceHolderImages.find(p => p.id === post.image);
           return (
          <Card key={post.slug} className="flex flex-col hover:shadow-lg transition-shadow duration-300 group">
             {postImage && (
              <div className="relative aspect-video overflow-hidden rounded-t-lg">
                <Link href={`/blog/${post.slug}`}>
                  <Image 
                    src={postImage.imageUrl} 
                    alt={postImage.description}
                    fill
                    className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
                    data-ai-hint={postImage.imageHint}
                  />
                </Link>
              </div>
            )}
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
          </Card>
        )})}
      </div>
    </div>
  );
}
