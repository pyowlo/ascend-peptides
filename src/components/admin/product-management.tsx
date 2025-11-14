
'use client';
import { useCollection, useFirebase, useMemoFirebase } from '@/firebase';
import { collection, doc, orderBy, query } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlusCircle, Edit, Trash } from 'lucide-react';
import { useState, useEffect } from 'react';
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
import { updateDocumentNonBlocking, deleteDocumentNonBlocking, addDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { VisuallyHidden } from '../ui/visually-hidden';

const productSchema = z.object({
  name: z.string().min(1, "Name is required"),
  description: z.string().min(1, "Short description is required"),
  description_long: z.string().min(1, "Detailed description is required"),
  image: z.string().url("Must be a valid URL").optional().or(z.literal('')),
});

type ProductFormValues = z.infer<typeof productSchema>;

const initialProducts: ProductFormValues[] = [
  {
    name: "Retatrutide",
    description: "A peptide researched for its potential effects on metabolism and weight management.",
    description_long: "Retatrutide is an experimental triple agonist peptide that targets GCGR, GIPR, and GLP-1R, making it a subject of research for metabolic conditions.",
    image: "https://i.imgur.com/your-retatrutide-image.png"
  },
  {
    name: "Tirzepatide",
    description: "A dual GIP and GLP-1 receptor agonist studied for its role in glycemic control and weight reduction.",
    description_long: "Tirzepatide activates both GIP and GLP-1 pathways, which is being investigated for its comprehensive impact on metabolic health.",
    image: "https://i.imgur.com/your-tirzepatide-image.png"
  },
  {
    name: "Epitalon",
    description: "A synthetic peptide researched for its potential to influence telomerase and cellular longevity.",
    description_long: "Epitalon is a tetrapeptide that has been studied for its potential effects on the pineal gland and its relationship with aging processes.",
    image: "https://i.imgur.com/your-epitalon-image.png"
  }
];

function ProductForm({ product, onSave }: { product?: { id: string } & ProductFormValues, onSave: () => void }) {
  const { firestore } = useFirebase();
  const { toast } = useToast();
  const productsCollection = useMemoFirebase(() => firestore ? collection(firestore, 'products') : null, [firestore]);
  const [isSaving, setIsSaving] = useState(false);

  const form = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: product || { name: "", description: "", description_long: "", image: "" },
  });

  const onSubmit = async (data: ProductFormValues) => {
    if (!firestore || !productsCollection) {
      toast({ variant: "destructive", title: "Error", description: "Database not ready. Please try again." });
      return;
    }
    
    setIsSaving(true);
    try {
      if (product) {
        updateDocumentNonBlocking(doc(firestore, 'products', product.id), data);
        toast({ title: "Product Updated!" });
      } else {
        await addDocumentNonBlocking(productsCollection, data);
        toast({ title: "Product Added!" });
      }
      onSave();
    } catch (error: any) {
        console.error("Failed to save product:", error);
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
        <FormField control={form.control} name="description" render={({ field }) => (<FormItem><FormLabel>Short Description (Home Page)</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>)} />
        <FormField control={form.control} name="description_long" render={({ field }) => (<FormItem><FormLabel>Detailed Description (Product Page)</FormLabel><FormControl><Textarea {...field} className="min-h-[150px]" /></FormControl><FormMessage /></FormItem>)} />
        <FormField control={form.control} name="image" render={({ field }) => (<FormItem><FormLabel>Image URL</FormLabel><FormControl><Input placeholder="https://example.com/image.png" {...field} /></FormControl><FormMessage /></FormItem>)} />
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
  const productsQuery = useMemoFirebase(() => productsCollection ? query(productsCollection, orderBy('name')) : null, [productsCollection]);
  const { data: products, isLoading } = useCollection(productsQuery);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<({ id: string } & ProductFormValues) | undefined>(undefined);
  
  useEffect(() => {
    if (!isLoading && products && products.length === 0 && productsCollection) {
      const addInitialProducts = async () => {
        toast({ title: "No products found", description: "Adding initial peptide products..." });
        for (const product of initialProducts) {
          await addDocumentNonBlocking(productsCollection, product);
        }
        toast({ title: "Initial products added!", description: "Please update images and details."});
      };
      addInitialProducts();
    }
  }, [isLoading, products, productsCollection, toast]);

  const handleDelete = (id: string) => {
    if(firestore) {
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
