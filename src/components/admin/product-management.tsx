'use client';
import { useCollection, useFirebase, useMemoFirebase } from '@/firebase';
import { collection, doc, orderBy, query } from 'firebase/firestore';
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
import { useToast } from '@/hooks/use-toast';
import Image from 'next/image';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '../ui/alert-dialog';
import { addProduct, updateProduct } from '@/firebase/mutations';
import { deleteDocumentNonBlocking } from '@/firebase/non-blocking-updates';

// Use z.any() for the image field to avoid server-side errors with FileList.
// Validation will be handled in the component logic.
const productSchema = z.object({
  name: z.string().min(1, "Name is required"),
  description: z.string().min(1, "Description is required"),
  image: z.any().optional(),
});

type ProductFormValues = z.infer<typeof productSchema>;

function ProductForm({ product, onSave }: { product?: { id: string } & ProductFormValues, onSave: () => void }) {
  const { firestore, storage } = useFirebase();
  const { toast } = useToast();
  const [isSaving, setIsSaving] = useState(false);

  const form = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: product ? { name: product.name, description: product.description } : { name: "", description: "" },
  });

  const onSubmit = async (data: ProductFormValues) => {
    if (!firestore || !storage) {
        toast({
            variant: "destructive",
            title: "Firebase not available",
            description: "Please try again later.",
        });
        return;
    }
    
    setIsSaving(true);
    try {
      const imageFile = data.image && data.image.length > 0 ? data.image[0] : undefined;

      if (product) {
        // Update existing product
        await updateProduct(firestore, storage, product.id, { name: data.name, description: data.description }, imageFile);
        toast({ title: "Product Updated!" });
      } else {
        // Create new product
        if (!imageFile) {
          form.setError("image", { type: "manual", message: "Image is required." });
          setIsSaving(false);
          return;
        }
        await addProduct(firestore, storage, { name: data.name, description: data.description }, imageFile);
        toast({ title: "Product Added!" });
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
    } finally {
      setIsSaving(false);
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
            render={({ field: { onChange, value, ...rest } }) => (
                <FormItem>
                    <FormLabel>{product ? 'Replace Image (Optional)' : 'Product Image'}</FormLabel>
                    <FormControl>
                        <Input
                            type="file"
                            accept="image/*"
                            onChange={(e) => {
                                onChange(e.target.files);
                            }}
                            {...rest}
                        />
                    </FormControl>
                    <FormMessage />
                </FormItem>
            )}
        />
        <Button type="submit" disabled={isSaving}>
          {isSaving ? "Saving..." : "Save Product"}
        </Button>
      </form>
    </Form>
  );
}


export function ProductManagement() {
  const { firestore } = useFirebase();
  const { toast } = useToast();
  const productsCollection = useMemoFirebase(() => firestore ? collection(firestore, 'products') : null, [firestore]);
  const { data: products, isLoading } = useCollection(productsCollection);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<({ id: string } & ProductFormValues) | undefined>(undefined);
  
  const handleDelete = (id: string) => {
    if(firestore) {
      // NOTE: Deleting the product does not delete its image from storage.
      // A more complete implementation would handle this, e.g., with a Firebase Function.
      deleteDocumentNonBlocking(doc(firestore, 'products', id));
      toast({ title: "Product Deleted" });
    }
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Products</CardTitle>
        <Dialog open={isFormOpen} onOpenChange={(isOpen) => {
          setIsFormOpen(isOpen);
          if (!isOpen) {
            setEditingProduct(undefined);
          }
        }}>
            <DialogTrigger asChild>
                <Button size="sm" onClick={() => { setEditingProduct(undefined); setIsFormOpen(true); }}>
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
    