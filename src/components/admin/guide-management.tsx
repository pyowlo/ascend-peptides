'use client';
import { useDoc, useFirebase, useMemoFirebase } from '@/firebase';
import { doc, setDoc } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import { FirebaseError } from 'firebase/app';
import Image from 'next/image';
import { Skeleton } from '../ui/skeleton';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

// A single document will hold all the guide content.
const GUIDE_DOC_ID = 'main-guide';

const guideSchema = z.object({
  reconstitutionVideoUrl: z.string().url("Must be a valid YouTube URL").or(z.literal('')),
  safeInjectionVideoUrl: z.string().url("Must be a valid YouTube URL").or(z.literal('')),
  tirzepatideImageFile: z.any().optional(),
  retatrutideImageFile: z.any().optional(),
});

type GuideFormValues = z.infer<typeof guideSchema>;

export function GuideManagement() {
  const { firestore, storage } = useFirebase();
  const { toast } = useToast();
  const [isSaving, setIsSaving] = useState(false);

  const guideDocRef = useMemoFirebase(() => firestore ? doc(firestore, 'guides', GUIDE_DOC_ID) : null, [firestore]);
  const { data: guideData, isLoading } = useDoc(guideDocRef);

  const form = useForm<GuideFormValues>({
    resolver: zodResolver(guideSchema),
    values: { // Use `values` to keep form in sync with Firestore data
        reconstitutionVideoUrl: guideData?.reconstitutionVideoUrl || '',
        safeInjectionVideoUrl: guideData?.safeInjectionVideoUrl || '',
        tirzepatideImageFile: undefined,
        retatrutideImageFile: undefined,
    },
  });
  
  const tirzepatideImageFileRef = form.register("tirzepatideImageFile");
  const retatrutideImageFileRef = form.register("retatrutideImageFile");

  const onSubmit = async (data: GuideFormValues) => {
    if (!firestore || !storage || !guideDocRef) {
      toast({ variant: "destructive", title: "Error", description: "Firebase services not ready." });
      return;
    }
    setIsSaving(true);
    
    let tirzepatideImageUrl = guideData?.tirzepatideImageUrl || '';
    let retatrutideImageUrl = guideData?.retatrutideImageUrl || '';

    try {
      const tirzepatideFile = data.tirzepatideImageFile?.[0];
      const retatrutideFile = data.retatrutideImageFile?.[0];

      const uploadImage = async (imageFile: File, path: string): Promise<string> => {
        const uniqueFileName = `${Date.now()}-${imageFile.name}`;
        const storageRef = ref(storage, `guides/${path}/${uniqueFileName}`);
        const uploadResult = await uploadBytes(storageRef, imageFile);
        return getDownloadURL(uploadResult.ref);
      };

      if (tirzepatideFile) {
        tirzepatideImageUrl = await uploadImage(tirzepatideFile, 'tirzepatide');
        toast({ title: "Tirzepatide Image Uploaded" });
      }
      if (retatrutideFile) {
        retatrutideImageUrl = await uploadImage(retatrutideFile, 'retatrutide');
        toast({ title: "Retatrutide Image Uploaded" });
      }

      const finalData = {
        tirzepatideImageUrl,
        retatrutideImageUrl,
        reconstitutionVideoUrl: data.reconstitutionVideoUrl,
        safeInjectionVideoUrl: data.safeInjectionVideoUrl,
      };

      setDoc(guideDocRef, finalData, { merge: true })
        .then(() => {
            toast({ title: "Guide Content Updated!" });
            form.reset({
                ...form.getValues(),
                tirzepatideImageFile: undefined,
                retatrutideImageFile: undefined
            });
        })
        .catch(async (serverError) => {
            const permissionError = new FirestorePermissionError({
                path: guideDocRef.path,
                operation: 'write',
                requestResourceData: finalData,
            });
            errorEmitter.emit('permission-error', permissionError);
            // No toast here; the error overlay will show the detailed error.
        })
        .finally(() => {
            setIsSaving(false);
        });

    } catch (error: any) {
      console.error("Failed to save guide content:", error);
      let description = "An unexpected error occurred during image upload.";
      if (error instanceof FirebaseError) {
        switch (error.code) {
          case 'storage/unauthorized':
            description = "Permission denied to upload image. Check Firebase Storage security rules.";
            break;
        }
      }
      toast({ variant: "destructive", title: "Operation Failed", description });
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Manage Preparation Guides</CardTitle>
                <CardDescription>Upload dosing images and set video links for the guide page.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <Skeleton className="h-10 w-1/3" />
                <Skeleton className="h-24 w-full" />
                <Skeleton className="h-24 w-full" />
                <Skeleton className="h-10 w-24" />
            </CardContent>
        </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Manage Preparation Guides</CardTitle>
        <CardDescription>Upload dosing images and set video links for the guide page.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            
            <div className="space-y-4 p-4 border rounded-md">
                <h4 className="text-lg font-medium">Dosing Images</h4>
                 <FormField control={form.control} name="tirzepatideImageFile" render={({ field }) => (
                    <FormItem>
                        <FormLabel>Tirzepatide Dosing Image</FormLabel>
                        <FormControl><Input type="file" {...tirzepatideImageFileRef} /></FormControl>
                        <FormMessage />
                         {guideData?.tirzepatideImageUrl && (
                            <div className="mt-2 text-sm">
                                <p className="font-medium mb-2">Current Image:</p>
                                <Image src={guideData.tirzepatideImageUrl} alt="Current Tirzepatide Image" width={200} height={150} className="rounded-md object-contain border p-2" />
                            </div>
                        )}
                    </FormItem>
                )} />
                 <FormField control={form.control} name="retatrutideImageFile" render={({ field }) => (
                    <FormItem>
                        <FormLabel>Retatrutide Dosing Image</FormLabel>
                        <FormControl><Input type="file" {...retatrutideImageFileRef} /></FormControl>
                        <FormMessage />
                         {guideData?.retatrutideImageUrl && (
                            <div className="mt-2 text-sm">
                                <p className="font-medium mb-2">Current Image:</p>
                                <Image src={guideData.retatrutideImageUrl} alt="Current Retatrutide Image" width={200} height={150} className="rounded-md object-contain border p-2" />
                            </div>
                        )}
                    </FormItem>
                )} />
            </div>

            <div className="space-y-4 p-4 border rounded-md">
                <h4 className="text-lg font-medium">Instructional Videos</h4>
                <FormField control={form.control} name="reconstitutionVideoUrl" render={({ field }) => (<FormItem><FormLabel>Peptide Reconstitution Video URL</FormLabel><FormControl><Input placeholder="https://www.youtube.com/watch?v=..." {...field} /></FormControl><FormMessage /></FormItem>)} />
                <FormField control={form.control} name="safeInjectionVideoUrl" render={({ field }) => (<FormItem><FormLabel>Peptide Safe Injection Video URL</FormLabel><FormControl><Input placeholder="https://www.youtube.com/watch?v=..." {...field} /></FormControl><FormMessage /></FormItem>)} />
            </div>

            <Button type="submit" disabled={isSaving}>
              {isSaving ? 'Saving Changes...' : 'Save Guide Content'}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
