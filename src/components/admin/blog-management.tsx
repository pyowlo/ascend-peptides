
'use client';
import { useCollection, useFirebase, useMemoFirebase } from '@/firebase';
import { collection, doc, query, orderBy, addDoc, updateDoc, deleteDoc } from 'firebase/firestore';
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
import { useToast } from '@/hooks/use-toast';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '../ui/alert-dialog';
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import Image from 'next/image';
import { FirebaseError } from 'firebase/app';

const blogPostSchema = z.object({
  title: z.string().min(1, "Title is required"),
  slug: z.string().min(1, "Slug is required").regex(/^[a-z0-9-]+$/, "Slug must be lowercase with dashes"),
  author: z.string().min(1, "Author is required"),
  excerpt: z.string().min(1, "Excerpt is required"),
  content: z.string().min(1, "Content is required"),
  date: z.string().min(1, "Date is required"),
  imageUrl: z.string().url("Must be a valid URL").optional().or(z.literal('')),
  imageFile: z.any().optional(),
});

type BlogPostFormValues = z.infer<typeof blogPostSchema>;

function BlogPostForm({ post, onSave }: { post?: { id: string } & BlogPostFormValues, onSave: () => void }) {
  const { firestore, storage } = useFirebase();
  const { toast } = useToast();
  const [isSaving, setIsSaving] = useState(false);
  
  const form = useForm<BlogPostFormValues>({
    resolver: zodResolver(blogPostSchema),
    defaultValues: post || { 
      title: "", 
      slug: "", 
      author: "",
      excerpt: "", 
      content: "", 
      date: new Date().toISOString().split('T')[0], 
      imageUrl: "",
    },
  });

  const imageFileRef = form.register("imageFile");

  const onSubmit = async (data: BlogPostFormValues) => {
    if (!firestore || !storage) {
        toast({ variant: "destructive", title: "Error", description: "Firebase services are not ready." });
        return;
    }
    setIsSaving(true);
    let imageUrl = post?.imageUrl || data.imageUrl || '';

    try {
        const imageFile = data.imageFile?.[0];
        
        // Prioritize file upload over URL
        if (imageFile) {
            const uniqueFileName = `${Date.now()}-${imageFile.name}`;
            const storageRef = ref(storage, `blog_posts/${uniqueFileName}`);
            const uploadResult = await uploadBytes(storageRef, imageFile);
            imageUrl = await getDownloadURL(uploadResult.ref);
            toast({ title: "Image Uploaded", description: "Blog post image saved to Storage." });
        } else if (data.imageUrl) {
            imageUrl = data.imageUrl;
        }

        const postData = { ...data, imageUrl };
        delete postData.imageFile; // Don't save the file object to Firestore

        if (post) {
            await updateDoc(doc(firestore, 'blog_posts', post.id), postData);
            toast({ title: "Blog Post Updated!" });
        } else {
            const blogPostsCollection = collection(firestore, 'blog_posts');
            await addDoc(blogPostsCollection, postData);
            toast({ title: "Blog Post Added!" });
        }
        onSave();
        form.reset();

    } catch (error: any) {
        console.error("Failed to save blog post:", error);
        let description = "An unexpected error occurred.";
        if (error instanceof FirebaseError) {
          switch (error.code) {
            case 'storage/unauthorized':
              description = "Permission denied to upload image. Check Firebase Storage security rules.";
              break;
            case 'permission-denied':
              description = "Permission denied to save blog data. Check Firestore security rules.";
              break;
            default:
              description = `A Firebase error occurred: ${error.message}`;
          }
        }
        toast({
            variant: "destructive",
            title: "Operation Failed",
            description: description,
        });
    } finally {
        setIsSaving(false);
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 max-h-[80vh] overflow-y-auto p-1">
        <FormField control={form.control} name="title" render={({ field }) => (<FormItem><FormLabel>Title</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
        <FormField control={form.control} name="slug" render={({ field }) => (<FormItem><FormLabel>Slug</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
        <FormField control={form.control} name="author" render={({ field }) => (<FormItem><FormLabel>Author</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
        <FormField control={form.control} name="date" render={({ field }) => (<FormItem><FormLabel>Date</FormLabel><FormControl><Input type="date" {...field} /></FormControl><FormMessage /></FormItem>)} />
        
        <div className="space-y-2 p-3 border rounded-md">
            <h4 className="text-sm font-medium">Post Image</h4>
            <FormField control={form.control} name="imageUrl" render={({ field }) => (<FormItem><FormLabel>Image URL</FormLabel><FormControl><Input {...field} placeholder="https://example.com/image.jpg" /></FormControl><FormMessage /></FormItem>)} />
            <p className="text-xs text-center text-muted-foreground">OR</p>
            <FormItem>
              <FormLabel>Upload File</FormLabel>
              <FormControl>
                <Input type="file" {...imageFileRef} />
              </FormControl>
              <FormMessage />
            </FormItem>
             {post?.imageUrl && !form.watch("imageFile")?.[0] && (
                <div className="mt-2"><p className="text-xs mb-1">Current:</p><Image src={post.imageUrl} alt="Current post image" width={80} height={80} className="rounded-md object-cover" /></div>
            )}
        </div>

        <FormField control={form.control} name="excerpt" render={({ field }) => (<FormItem><FormLabel>Excerpt</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>)} />
        <FormField control={form.control} name="content" render={({ field }) => (<FormItem><FormLabel>Content (HTML)</FormLabel><FormControl><Textarea {...field} className="min-h-[200px]" /></FormControl><FormMessage /></FormItem>)} />
        <Button type="submit" disabled={isSaving}>
          {isSaving ? 'Saving...' : 'Save Post'}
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
      deleteDoc(doc(firestore, 'blog_posts', id));
      toast({ title: "Blog Post Deleted" });
    }
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Blog Posts</CardTitle>
        <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
            <DialogTrigger asChild>
                <Button size="sm" onClick={() => { setEditingPost(undefined); setIsFormOpen(true); }}>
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
                    <div className="flex items-center gap-4">
                        {post.imageUrl && (
                             <Image src={post.imageUrl} alt={post.title} width={50} height={50} className="rounded-md object-cover aspect-square" />
                        )}
                        <p className="font-medium">{post.title}</p>
                    </div>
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
