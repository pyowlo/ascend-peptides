'use client';
import { useCollection, useFirebase, useMemoFirebase, getStorage } from '@/firebase';
import { collection, doc } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlusCircle, Edit, Trash, FlaskConical } from 'lucide-react';
import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { updateDocumentNonBlocking, deleteDocumentNonBlocking, addDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { useToast } from '@/hooks/use-toast';
import Image from 'next/image';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '../ui/alert-dialog';
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import { v4 as uuidv4 } from 'uuid';

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"];

const productSchema = z.object({
  name: z.string().min(1, "Name is required"),
  description: z.string().min(1, "Description is required"),
  image: z.any()
    .refine((files) => files?.length === 1 || typeof files === 'string', "Image is required.")
    .refine((files) => typeof files === 'string' || (files?.[0] && files[0].size <= MAX_FILE_SIZE), `Max file size is 5MB.`)
    .refine(
      (files) => typeof files === 'string' || (files?.[0] && ACCEPTED_IMAGE_TYPES.includes(files[0].type)),
      ".jpg, .jpeg, .png and .webp files are accepted."
    ),
});

type ProductFormValues = z.infer<typeof productSchema>;

function ProductForm({ product, onSave }: { product?: { id: string } & Omit<ProductFormValues, 'image'> & { image: string }, onSave: () => void }) {
  const { firestore } = useFirebase();
  const storage = getStorage();
  const { toast } = useToast();
  
  const form = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: product ? { ...product, image: product.image || '' } : { name: "", description: "", image: undefined },
  });

  const onSubmit = (data: ProductFormValues) => {
    if (!firestore || !storage) return;

    try {
        if (product) {
            // TODO: Implement update logic with image handling
            const productData = { name: data.name, description: data.description, image: product.image };
            updateDocumentNonBlocking(doc(firestore, 'products', product.id), productData);
            toast({ title: "Product Updated!" });
        } else {
             if (!data.image || typeof data.image === 'string' || data.image.length === 0) {
                throw new Error("A new image file must be provided for the product.");
            }
            
            const file = data.image[0];
            const imageRef = ref(storage, `products/${uuidv4()}-${file.name}`);
            
            const productData = {
                name: data.name,
                description: data.description,
                image: '', // Start with a placeholder
            };

            // Immediately add the document to Firestore non-blockingly
            const newDocRefPromise = addDocumentNonBlocking(collection(firestore, 'products'), productData);
            toast({ title: "Product Added!" });

            // In the background, upload the image and then update the doc
            newDocRefPromise.then(docRef => {
                uploadBytes(imageRef, file).then(snapshot => {
                    getDownloadURL(snapshot.ref).then(url => {
                        // Use the docRef from the addDocumentNonBlocking promise
                        updateDocumentNonBlocking(docRef, { image: url });
                    });
                });
            }).catch(error => {
                 console.error("Failed to add product document:", error);
                 toast({
                     variant: "destructive",
                     title: "Saving Failed",
                     description: error.message || "Could not save the product document.",
                 });
            });
        }
        onSave();
        form.reset();
    } catch (error: any) {
        console.error("Operation failed:", error);
        toast({
            variant: "destructive",
            title: "Operation Failed",
            description: error.message || "Could not save the product.",
        });
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField control={form.control} name="name" render={({ field }) => (<FormItem><FormLabel>Product Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
        <FormField control={form.control} name="description" render={({ field }) => (<FormItem><FormLabel>Description</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>)} />
        <FormField
          control={form.control}
          name="image"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Product Image</FormLabel>
              <FormControl>
                <Input type="file" accept="image/*" onChange={(e) => field.onChange(e.target.files)} />
              </FormControl>
              <FormMessage />
              {product?.image && typeof product.image === 'string' && (
                <div className="mt-2">
                  <p className="text-sm text-muted-foreground">Current Image:</p>
                  <Image src={product.image} alt={product.name} width={80} height={80} className="rounded-md object-cover mt-1" />
                </div>
              )}
            </FormItem>
          )}
        />
        <Button type="submit" disabled={form.formState.isSubmitting}>
          {form.formState.isSubmitting ? "Saving..." : "Save Product"}
        </Button>
      </form>
    </Form>
  );
}


export function ProductManagement() {
  const { firestore } = useFirebase();
  const productsCollection = useMemoFirebase(() => firestore ? collection(firestore, 'products') : null, [firestore]);
  const { data: products, isLoading } = useCollection(productsCollection);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<({ id: string } & { name: string; description: string; image: string; }) | undefined>(undefined);

  const handleDelete = (id: string) => {
    if(firestore) {
      deleteDocumentNonBlocking(doc(firestore, 'products', id));
      useToast().toast({ title: "Product Deleted" });
    }
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Products</CardTitle>
        <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
            <DialogTrigger asChild>
                <Button size="sm" onClick={() => setEditingProduct(undefined)}>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Add Product
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>{editingProduct ? 'Edit Product' : 'Add New Product'}</DialogTitle>
                </DialogHeader>
                <ProductForm product={editingProduct} onSave={() => setIsFormOpen(false)} />
            </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent>
        {isLoading && <p>Loading products...</p>}
        <div className="space-y-4">
            {products?.map(product => {
                return (
                    <div key={product.id} className="flex items-center justify-between p-3 rounded-lg border">
                        <div className="flex items-center gap-4">
                            {product.image ? (
                                <Image src={product.image} alt={product.name} width={50} height={50} className="rounded-md object-cover aspect-square" />
                            ) : (
                                <div className="h-[50px] w-[50px] bg-secondary rounded-md flex items-center justify-center">
                                    <FlaskConical className="h-6 w-6 text-muted-foreground" />
                                </div>
                            )}
                            <p className="font-medium">{product.name}</p>
                        </div>
                        <div className="flex items-center gap-2">
                            <Button variant="outline" size="icon" onClick={() => { setEditingProduct(product); setIsFormOpen(true);}}>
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
                                        This action cannot be undone. This will permanently delete the product.
                                    </AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <AlertDialogFooter>
                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                    <AlertDialogAction onClick={() => handleDelete(product.id)}>Delete</AlertDialogAction>
                                    </AlertDialogFooter>
                                </AlertDialogContent>
                            </AlertDialog>
                        </div>
                    </div>
                )
            })}
        </div>
      </CardContent>
    </Card>
  );
}
