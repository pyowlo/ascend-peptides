
'use client';
import { useCollection, useFirebase, useMemoFirebase } from '@/firebase';
import { collection, doc, orderBy, query, addDoc, updateDoc, deleteDoc } from 'firebase/firestore';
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
import Image from 'next/image';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '../ui/alert-dialog';
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import { FirebaseError } from 'firebase/app';

const transformationSchema = z.object({
  name: z.string().min(1, "Name is required"),
  story_short: z.string().min(1, "Short story is required for the homepage."),
  story_long: z.string().min(1, "Long story is required for the detail page."),
  beforeImageUrl: z.string().url("Please enter a valid URL.").optional().or(z.literal('')),
  afterImageUrl: z.string().url("Please enter a valid URL.").optional().or(z.literal('')),
  beforeImageFile: z.any().optional(),
  afterImageFile: z.any().optional(),
});

type TransformationFormValues = z.infer<typeof transformationSchema>;

async function uploadImage(storage: any, imageFile: File): Promise<string> {
    const uniqueFileName = `${Date.now()}-${imageFile.name}`;
    const storageRef = ref(storage, `transformations/${uniqueFileName}`);
    const uploadResult = await uploadBytes(storageRef, imageFile);
    return getDownloadURL(uploadResult.ref);
}

function TransformationForm({ transformation, onSave }: { transformation?: { id: string } & TransformationFormValues, onSave: () => void }) {
  const { firestore, storage } = useFirebase();
  const { toast } = useToast();
  const [isSaving, setIsSaving] = useState(false);

  const form = useForm<TransformationFormValues>({
    resolver: zodResolver(transformationSchema),
    defaultValues: transformation || { 
      name: "", 
      story_short: "",
      story_long: "",
      beforeImageUrl: "", 
      afterImageUrl: "",
    },
  });

  const beforeImageFileRef = form.register("beforeImageFile");
  const afterImageFileRef = form.register("afterImageFile");

  const onSubmit = async (data: TransformationFormValues) => {
    if (!firestore || !storage) {
      toast({ variant: "destructive", title: "Error", description: "Firebase services are not ready. Please try again." });
      return;
    }
    
    setIsSaving(true);
    let beforeImageUrl = transformation?.beforeImageUrl || data.beforeImageUrl || '';
    let afterImageUrl = transformation?.afterImageUrl || data.afterImageUrl || '';

    try {
      const beforeFile = data.beforeImageFile?.[0];
      const afterFile = data.afterImageFile?.[0];

      if (beforeFile) {
        beforeImageUrl = await uploadImage(storage, beforeFile);
        toast({ title: "Before Image Uploaded" });
      }

      if (afterFile) {
        afterImageUrl = await uploadImage(storage, afterFile);
        toast({ title: "After Image Uploaded" });
      }

      if (!beforeImageUrl || !afterImageUrl) {
        toast({ variant: "destructive", title: "Missing Images", description: "Please provide both a 'before' and 'after' image via upload or URL." });
        setIsSaving(false);
        return;
      }

      const transformationData = {
        name: data.name,
        story_short: data.story_short,
        story_long: data.story_long,
        beforeImageUrl,
        afterImageUrl,
      };
      
      const transformationsCollection = collection(firestore, 'transformations');
      if (transformation) {
        await updateDoc(doc(firestore, 'transformations', transformation.id), transformationData);
        toast({ title: "Transformation Updated!" });
      } else {
        await addDoc(transformationsCollection, transformationData);
        toast({ title: "Transformation Added!" });
      }
      onSave();

    } catch (error: any) {
        console.error("Failed to save transformation:", error);
        let description = "An unexpected error occurred.";
        if (error instanceof FirebaseError) {
          switch (error.code) {
            case 'storage/unauthorized':
              description = "Permission denied to upload image. Check Firebase Storage security rules.";
              break;
            case 'permission-denied':
              description = "Permission denied to save transformation data. Check Firestore security rules.";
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
        <FormField control={form.control} name="name" render={({ field }) => (<FormItem><FormLabel>Client Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
        <FormField control={form.control} name="story_short" render={({ field }) => (<FormItem><FormLabel>Short Story (for homepage)</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>)} />
        <FormField control={form.control} name="story_long" render={({ field }) => (<FormItem><FormLabel>Long Story (for detail page)</FormLabel><FormControl><Textarea {...field} className="min-h-[150px]" /></FormControl><FormMessage /></FormItem>)} />
        
        <div className="space-y-2 p-3 border rounded-md">
            <h4 className="text-sm font-medium">Before Image</h4>
            <FormField control={form.control} name="beforeImageUrl" render={({ field }) => (<FormItem><FormLabel>Image URL</FormLabel><FormControl><Input {...field} placeholder="https://example.com/before.jpg" /></FormControl><FormMessage /></FormItem>)} />
            <p className="text-xs text-center text-muted-foreground">OR</p>
            <FormItem>
              <FormLabel>Upload File</FormLabel>
              <FormControl>
                <Input type="file" {...beforeImageFileRef} />
              </FormControl>
              <FormMessage />
            </FormItem>
             {transformation?.beforeImageUrl && !form.watch("beforeImageFile")?.[0] && (
                <div className="mt-2"><p className="text-xs mb-1">Current:</p><Image src={transformation.beforeImageUrl} alt="Current before image" width={80} height={80} className="rounded-md object-cover" /></div>
            )}
        </div>
        
        <div className="space-y-2 p-3 border rounded-md">
            <h4 className="text-sm font-medium">After Image</h4>
            <FormField control={form.control} name="afterImageUrl" render={({ field }) => (<FormItem><FormLabel>Image URL</FormLabel><FormControl><Input {...field} placeholder="https://example.com/after.jpg" /></FormControl><FormMessage /></FormItem>)} />
            <p className="text-xs text-center text-muted-foreground">OR</p>
            <FormItem>
              <FormLabel>Upload File</FormLabel>
              <FormControl>
                <Input type="file" {...afterImageFileRef} />
              </FormControl>
              <FormMessage />
            </FormItem>
            {transformation?.afterImageUrl && !form.watch("afterImageFile")?.[0] && (
                <div className="mt-2"><p className="text-xs mb-1">Current:</p><Image src={transformation.afterImageUrl} alt="Current after image" width={80} height={80} className="rounded-md object-cover" /></div>
            )}
        </div>


        <Button type="submit" disabled={isSaving}>
          {isSaving ? "Saving..." : "Save Transformation"}
        </Button>
      </form>
    </Form>
  );
}


export function TransformationManagement() {
  const { firestore } = useFirebase();
  const { toast } = useToast();
  const transformationsCollection = useMemoFirebase(() => firestore ? collection(firestore, 'transformations') : null, [firestore]);
  const transformationsQuery = useMemoFirebase(() => transformationsCollection ? query(transformationsCollection, orderBy('name')) : null, [transformationsCollection]);
  const { data: transformations, isLoading } = useCollection(transformationsQuery);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTransformation, setEditingTransformation] = useState<({ id: string } & TransformationFormValues) | undefined>(undefined);
  
  const handleDelete = (id: string) => {
    if(firestore) {
      deleteDoc(doc(firestore, 'transformations', id));
      toast({ title: "Transformation Deleted" });
    }
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Client Transformations</CardTitle>
        <Dialog open={isFormOpen} onOpenChange={(isOpen) => {
          setIsFormOpen(isOpen);
          if (!isOpen) {
            setEditingTransformation(undefined);
          }
        }}>
            <DialogTrigger asChild>
                <Button size="sm" onClick={() => { setEditingTransformation(undefined); setIsFormOpen(true); }}>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Add Transformation
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>{editingTransformation ? 'Edit Transformation' : 'Add New Transformation'}</DialogTitle>
                </DialogHeader>
                <TransformationForm transformation={editingTransformation} onSave={() => setIsFormOpen(false)} />
            </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent>
        {isLoading && <p>Loading transformations...</p>}
        <div className="space-y-4">
            {transformations?.map(t => {
                return (
                    <div key={t.id} className="flex items-center justify-between p-3 rounded-lg border">
                        <div className="flex items-center gap-4">
                            {t.beforeImageUrl && t.afterImageUrl && (
                                <div className="flex -space-x-4">
                                <Image src={t.beforeImageUrl} alt={t.name} width={50} height={50} className="rounded-md object-cover aspect-square border-2 border-background" />
                                <Image src={t.afterImageUrl} alt={t.name} width={50} height={50} className="rounded-md object-cover aspect-square border-2 border-background" />
                                </div>
                            )}
                            <p className="font-medium">{t.name}</p>
                        </div>
                        <div className="flex items-center gap-2">
                            <Button variant="outline" size="icon" onClick={() => { setEditingTransformation(t); setIsFormOpen(true);}}>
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
                                        This action cannot be undone. This will permanently delete this transformation.
                                    </AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <AlertDialogFooter>
                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                    <AlertDialogAction onClick={() => handleDelete(t.id)}>Delete</AlertDialogAction>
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

    

    
