
'use client';
import { useCollection, useFirebase, useMemoFirebase } from '@/firebase';
import { collection, doc, query, orderBy, addDoc } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlusCircle, Edit, Trash } from 'lucide-react';
import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { updateDocumentNonBlocking, deleteDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { useToast } from '@/hooks/use-toast';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '../ui/alert-dialog';

const blogPostSchema = z.object({
  title: z.string().min(1, "Title is required"),
  slug: z.string().min(1, "Slug is required").regex(/^[a-z0-9-]+$/, "Slug must be lowercase with dashes"),
  author: z.string().min(1, "Author is required"),
  excerpt: z.string().min(1, "Excerpt is required"),
  content: z.string().min(1, "Content is required"),
  date: z.string().min(1, "Date is required"),
  image: z.string().optional(),
  imageUrl: z.string().url("Must be a valid URL").optional().or(z.literal('')),
});

type BlogPostFormValues = z.infer<typeof blogPostSchema>;

function BlogPostForm({ post, onSave }: { post?: { id: string } & BlogPostFormValues, onSave: () => void }) {
  const { firestore } = useFirebase();
  const { toast } = useToast();
  const blogPostsCollection = useMemoFirebase(() => firestore ? collection(firestore, 'blog_posts') : null, [firestore]);
  
  const form = useForm<BlogPostFormValues>({
    resolver: zodResolver(blogPostSchema),
    defaultValues: post || { 
      title: "", 
      slug: "", 
      author: "",
      excerpt: "", 
      content: "", 
      date: new Date().toISOString().split('T')[0], 
      image: "",
      imageUrl: "",
    },
  });

  const onSubmit = async (data: BlogPostFormValues) => {
    try {
      if (post && firestore) {
        // Non-blocking is fine for updates/deletes as they are less complex
        updateDocumentNonBlocking(doc(firestore, 'blog_posts', post.id), data);
        toast({ title: "Blog Post Updated!" });
      } else if (blogPostsCollection) {
        // Use the standard addDoc for creation and await it
        await addDoc(blogPostsCollection, data);
        toast({ title: "Blog Post Added!" });
      }
      onSave();
      form.reset();
    } catch (error: any) {
        console.error("Failed to save blog post:", error);
        toast({
            variant: "destructive",
            title: "Operation Failed",
            description: error.message || "Could not save the blog post.",
        });
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 max-h-[80vh] overflow-y-auto p-1">
        <FormField control={form.control} name="title" render={({ field }) => (<FormItem><FormLabel>Title</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
        <FormField control={form.control} name="slug" render={({ field }) => (<FormItem><FormLabel>Slug</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
        <FormField control={form.control} name="author" render={({ field }) => (<FormItem><FormLabel>Author</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
        <FormField control={form.control} name="date" render={({ field }) => (<FormItem><FormLabel>Date</FormLabel><FormControl><Input type="date" {...field} /></FormControl><FormMessage /></FormItem>)} />
        <FormField control={form.control} name="image" render={({ field }) => (<FormItem><FormLabel>Image ID (from placeholder images)</FormLabel><FormControl><Input {...field} placeholder="e.g. blog-intro-peptides" /></FormControl><FormMessage /></FormItem>)} />
        <FormField control={form.control} name="imageUrl" render={({ field }) => (<FormItem><FormLabel>Image URL (e.g., from Google Drive)</FormLabel><FormControl><Input {...field} placeholder="https://example.com/image.png" /></FormControl><FormMessage /></FormItem>)} />
        <FormField control={form.control} name="excerpt" render={({ field }) => (<FormItem><FormLabel>Excerpt</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>)} />
        <FormField control={form.control} name="content" render={({ field }) => (<FormItem><FormLabel>Content (HTML)</FormLabel><FormControl><Textarea {...field} className="min-h-[200px]" /></FormControl><FormMessage /></FormItem>)} />
        <Button type="submit" disabled={form.formState.isSubmitting}>
          {form.formState.isSubmitting ? 'Saving...' : 'Save Post'}
        </Button>
      </form>
    </Form>
  );
}


export function BlogManagement() {
  const { firestore } = useFirebase();
  const blogPostsCollection = useMemoFirebase(() => firestore ? collection(firestore, 'blog_posts') : null, [firestore]);
  const postsQuery = useMemoFirebase(() => blogPostsCollection ? query(blogPostsCollection, orderBy('date', 'desc')) : null, [blogPostsCollection]);
  const { data: posts, isLoading } = useCollection(postsQuery);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<({ id: string } & BlogPostFormValues) | undefined>(undefined);
  const { toast } = useToast();

  const handleDelete = (id: string) => {
    if(firestore) {
      deleteDocumentNonBlocking(doc(firestore, 'blog_posts', id));
      toast({ title: "Blog Post Deleted" });
    }
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Blog Posts</CardTitle>
        <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
            <DialogTrigger asChild>
                <Button size="sm" onClick={() => setEditingPost(undefined)}>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Add Post
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[600px]">
                <DialogHeader>
                    <DialogTitle>{editingPost ? 'Edit Blog Post' : 'Add New Blog Post'}</DialogTitle>
                </DialogHeader>
                <BlogPostForm post={editingPost} onSave={() => setIsFormOpen(false)} />
            </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent>
        {isLoading && <p>Loading posts...</p>}
        <div className="space-y-4">
            {posts?.map(post => (
                <div key={post.id} className="flex items-center justify-between p-3 rounded-lg border">
                    <p className="font-medium">{post.title}</p>
                    <div className="flex items-center gap-2">
                        <Button variant="outline" size="icon" onClick={() => { setEditingPost(post); setIsFormOpen(true);}}>
                            <Edit className="h-4 w-4" />
                        </Button>
                        <AlertDialog>
                            <AlertDialogTrigger asChild>
                                <Button variant="destructive" size="icon"><Trash className="h-4 w-4" /></Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                                <AlertDialogHeader>
                                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                <AlertDialogDescription>
                                    This action cannot be undone. This will permanently delete the blog post.
                                </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction onClick={() => handleDelete(post.id)}>Delete</AlertDialogAction>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                        </AlertDialog>
                    </div>
                </div>
            ))}
        </div>
      </CardContent>
    </Card>
  );
}
