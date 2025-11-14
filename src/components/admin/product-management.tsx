
'use client';
import { useCollection, useFirebase, useMemoFirebase } from '@/firebase';
import { collection, doc, orderBy, query, deleteDoc, addDoc, updateDoc } from 'firebase/firestore';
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
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import { FirebaseError } from 'firebase/app';

const productSchema = z.object({
  name: z.string().min(1, "Name is required"),
  tagline: z.string().min(1, "Tagline is required"),
  subtitle: z.string().min(1, "Subtitle is required"),
  description_long: z.string().min(1, "Detailed description is required"),
  image: z.string().optional(), // URL will be a string, not from the form directly
  imageFile: z.any().optional(),
});

type ProductFormValues = z.infer<typeof productSchema>;

const initialProducts: Omit<ProductFormValues, 'imageFile'>[] = [
  {
    name: "Retatrutide",
    tagline: "A Triple-Agonist Peptide",
    subtitle: "A Triple-Agonist GIP, GLP-1, and Glucagon Receptor Peptide",
    description_long: "Retatrutide is an advanced triple-agonist peptide that activates three distinct receptors: GIP, GLP-1, and glucagon. This multi-pathway approach makes it a comprehensive choice for those with serious metabolic wellness goals. Our Retatrutide is a high-purity compound to support your journey.",
    image: "https://i.imgur.com/your-retatrutide-image.png"
  },
  {
    name: "Tirzepatide",
    tagline: "A Dual-Agonist Peptide",
    subtitle: "A Dual GIP and GLP-1 Receptor Agonist",
    description_long: "Tirzepatide is a well-known dual-agonist peptide, activating both the GIP and GLP-1 receptors. It is a popular and sought-after choice for individuals focusing on their metabolic wellness and weight management goals. Ascend Peptides provides high-purity, 99%+ Tirzepatide to support your wellness journey.",
    image: "https://i.imgur.com/your-tirzepatide-image.png"
  },
  {
    name: "Epitalon",
    tagline: "A Tetrapeptide for Cellular Health",
    subtitle: "A Synthetic Tetrapeptide for Longevity & Wellness",
    description_long: "Epitalon is a synthetic tetrapeptide widely known for its role in longevity and cellular health. Its primary area of focus is its relationship with telomeres, which are key to cellular aging. This makes it a popular choice for individuals focused on long-term vitality and wellness.",
    image: "https://i.imgur.com/your-epitalon-image.png"
  }
];

function ProductForm({ product, onSave }: { product?: { id: string } & ProductFormValues, onSave: () => void }) {
  const { firestore, storage } = useFirebase();
  const { toast } = useToast();
  const productsCollection = useMemoFirebase(() => firestore ? collection(firestore, 'products') : null, [firestore]);
  const [isSaving, setIsSaving] = useState(false);

  const form = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: product || { name: "", tagline: "", subtitle: "", description_long: "", image: "" },
  });

  const imageFileRef = form.register("imageFile");

  const onSubmit = async (data: ProductFormValues) => {
    if (!firestore || !storage || !productsCollection) {
      toast({ variant: "destructive", title: "Error", description: "Firebase services are not ready. Please try again." });
      return;
    }
    
    setIsSaving(true);
    let imageUrl = product?.image || '';

    try {
      const imageFile = data.imageFile?.[0];

      // Step 1: Upload image if a new one is provided
      if (imageFile) {
        const uniqueFileName = `${Date.now()}-${imageFile.name}`;
        const storageRef = ref(storage, `products/${uniqueFileName}`);
        
        const uploadResult = await uploadBytes(storageRef, imageFile);
        imageUrl = await getDownloadURL(uploadResult.ref);
        
        toast({ title: "Image Uploaded", description: "New image has been saved to Firebase Storage." });
      }

      // Step 2: Prepare data for Firestore
      const productData = {
        name: data.name,
        tagline: data.tagline,
        subtitle: data.subtitle,
        description_long: data.description_long,
        image: imageUrl,
      };
      
      // Step 3: Save data to Firestore
      if (product) {
        const productRef = doc(firestore, 'products', product.id);
        await updateDoc(productRef, productData);
        toast({ title: "Success!", description: "Product has been updated." });
      } else {
        await addDoc(productsCollection, productData);
        toast({ title: "Success!", description: "New product has been added." });
      }
      
      onSave();

    } catch (error: any) {
        console.error("Failed to save product:", error);
        let description = "An unexpected error occurred.";
        if (error instanceof FirebaseError) {
          switch (error.code) {
            case 'storage/unauthorized':
              description = "Permission denied to upload image. Check Firebase Storage security rules.";
              break;
            case 'permission-denied':
              description = "Permission denied to save product data. Check Firestore security rules.";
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
      // This is crucial to prevent the form from being stuck
      setIsSaving(false);
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 max-h-[80vh] overflow-y-auto p-1">
        <FormField control={form.control} name="name" render={({ field }) => (<FormItem><FormLabel>Product Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
        <FormField control={form.control} name="tagline" render={({ field }) => (<FormItem><FormLabel>Tagline (for catalog page)</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
        <FormField control={form.control} name="subtitle" render={({ field }) => (<FormItem><FormLabel>Scientific Subtitle (for detail page)</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
        <FormField control={form.control} name="description_long" render={({ field }) => (<FormItem><FormLabel>Detailed Description</FormLabel><FormControl><Textarea {...field} className="min-h-[150px]" /></FormControl><FormMessage /></FormItem>)} />
        
        <FormItem>
          <FormLabel>Product Image</FormLabel>
          <FormControl>
            <Input type="file" {...imageFileRef} />
          </FormControl>
          <FormMessage />
          <p className="text-xs text-muted-foreground pt-1">
            Upload a PNG or JPG file from your computer. This will be stored in Firebase Storage.
          </p>
        </FormItem>

        {product?.image && !form.watch("imageFile")?.[0] && (
          <div className="mt-4">
            <p className="text-sm font-medium mb-2">Current Image:</p>
            <Image src={product.image} alt={product.name} width={100} height={100} className="rounded-md border object-cover" />
          </div>
        )}

        <Button type="submit" disabled={isSaving}>
          {isSaving ? "Saving..." : "Save Product"}
        </Button>
      </form>
    </Form>
  );
}


export function ProductManagement() {
  const { firestore, storage } = useFirebase();
  const { toast } = useToast();
  const productsCollection = useMemoFirebase(() => firestore ? collection(firestore, 'products') : null, [firestore]);
  const productsQuery = useMemoFirebase(() => productsCollection ? query(productsCollection, orderBy('name')) : null, [productsCollection]);
  const { data: products, isLoading, error } = useCollection(productsQuery);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<({ id: string } & ProductFormValues) | undefined>(undefined);
  
  useEffect(() => {
    if (!isLoading && products && products.length === 0 && productsCollection && storage) {
      const addInitialProducts = async () => {
        toast({ title: "No products found", description: "Adding initial peptide products..." });
        for (const product of initialProducts) {
          try {
             await addDoc(productsCollection, product);
          } catch (e) {
            console.error("Could not add initial product", e)
          }
        }
        toast({ title: "Initial products added!", description: "Please update images and details."});
      };
      addInitialProducts();
    }
  }, [isLoading, products, productsCollection, toast, storage]);

  const handleDelete = (id: string) => {
    if(firestore) {
      deleteDoc(doc(firestore, 'products', id));
      toast({ title: "Product Deleted" });
    }
  }

  if (error) {
    return <Card><CardHeader><CardTitle>Error</CardTitle></CardHeader><CardContent><p className="text-destructive">Failed to load products: {error.message}</p></CardContent></Card>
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
            <DialogContent className="sm:max-w-[600px]">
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
                            <Button variant="outline" size="icon" onClick={() => { setEditingProduct(product as any); setIsFormOpen(true);}}>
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

    