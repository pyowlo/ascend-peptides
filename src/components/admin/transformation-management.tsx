
'use client';
import { useCollection, useFirebase, useMemoFirebase } from '@/firebase';
import { collection, doc, orderBy, query } from 'firebase/firestore';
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
import { updateDocumentNonBlocking, deleteDocumentNonBlocking, addDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';

const transformationSchema = z.object({
  name: z.string().min(1, "Name is required"),
  story: z.string().min(1, "Story is required"),
  mediaType: z.enum(['image', 'video']),
  beforeImageUrl: z.string().url("Must be a valid URL").optional().or(z.literal('')),
  afterImageUrl: z.string().url("Must be a valid URL").optional().or(z.literal('')),
  beforeVideoUrl: z.string().url("Must be a valid URL").optional().or(z.literal('')),
  afterVideoUrl: z.string().url("Must be a valid URL").optional().or(z.literal('')),
});

type TransformationFormValues = z.infer<typeof transformationSchema>;

function TransformationForm({ transformation, onSave }: { transformation?: { id: string } & TransformationFormValues, onSave: () => void }) {
  const { firestore } = useFirebase();
  const { toast } = useToast();
  const transformationsCollection = useMemoFirebase(() => firestore ? collection(firestore, 'transformations') : null, [firestore]);
  const [isSaving, setIsSaving] = useState(false);

  const form = useForm<TransformationFormValues>({
    resolver: zodResolver(transformationSchema),
    defaultValues: transformation || { 
      name: "", 
      story: "", 
      mediaType: 'image', 
      beforeImageUrl: "", 
      afterImageUrl: "",
      beforeVideoUrl: "",
      afterVideoUrl: ""
    },
  });

  const mediaType = form.watch('mediaType');

  const onSubmit = async (data: TransformationFormValues) => {
    if (!firestore || !transformationsCollection) {
      toast({ variant: "destructive", title: "Error", description: "Database not ready. Please try again." });
      return;
    }
    
    setIsSaving(true);
    try {
      if (transformation) {
        updateDocumentNonBlocking(doc(firestore, 'transformations', transformation.id), data);
        toast({ title: "Transformation Updated!" });
      } else {
        await addDocumentNonBlocking(transformationsCollection, data);
        toast({ title: "Transformation Added!" });
      }
      onSave();
    } catch (error: any) {
        console.error("Failed to save transformation:", error);
        toast({
            variant: "destructive",
            title: "Operation Failed",
            description: error.message || "Could not save the transformation.",
        });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 max-h-[80vh] overflow-y-auto p-1">
        <FormField control={form.control} name="name" render={({ field }) => (<FormItem><FormLabel>Client Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
        <FormField control={form.control} name="story" render={({ field }) => (<FormItem><FormLabel>Story</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>)} />
        
        <FormField
          control={form.control}
          name="mediaType"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Media Type</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select media type" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="image">Image</SelectItem>
                  <SelectItem value="video">Video</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        
        {mediaType === 'image' && (
          <>
            <FormField control={form.control} name="beforeImageUrl" render={({ field }) => (<FormItem><FormLabel>Before Image URL</FormLabel><FormControl><Input placeholder="https://example.com/before.png" {...field} /></FormControl><FormMessage /></FormItem>)} />
            <FormField control={form.control} name="afterImageUrl" render={({ field }) => (<FormItem><FormLabel>After Image URL</FormLabel><FormControl><Input placeholder="https://example.com/after.png" {...field} /></FormControl><FormMessage /></FormItem>)} />
          </>
        )}

        {mediaType === 'video' && (
          <>
            <FormField control={form.control} name="beforeVideoUrl" render={({ field }) => (<FormItem><FormLabel>Before Video URL</FormLabel><FormControl><Input placeholder="https://example.com/before.mp4" {...field} /></FormControl><FormMessage /></FormItem>)} />
            <FormField control={form.control} name="afterVideoUrl" render={({ field }) => (<FormItem><FormLabel>After Video URL</FormLabel><FormControl><Input placeholder="https://example.com/after.mp4" {...field} /></FormControl><FormMessage /></FormItem>)} />
          </>
        )}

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
      deleteDocumentNonBlocking(doc(firestore, 'transformations', id));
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
                            {t.mediaType === 'image' && t.beforeImageUrl && t.afterImageUrl && (
                                <div className="flex -space-x-4">
                                <Image src={t.beforeImageUrl} alt={t.name} width={50} height={50} className="rounded-md object-cover aspect-square border-2 border-background" />
                                <Image src={t.afterImageUrl} alt={t.name} width={50} height={50} className="rounded-md object-cover aspect-square border-2 border-background" />
                                </div>
                            )}
                            {t.mediaType === 'video' && (
                                <div className="w-[50px] h-[50px] bg-secondary rounded-md flex items-center justify-center text-xs text-muted-foreground">
                                    Video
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
