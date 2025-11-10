
'use client';

import { useFirebase, useUser } from '@/firebase';
import { Button } from '@/components/ui/button';
import { useUserIsAdmin } from '@/hooks/use-user-is-admin';
import { useToast } from '@/hooks/use-toast';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AdminDashboard } from '@/components/admin-dashboard';
import { initiateEmailSignIn } from '@/firebase/non-blocking-login';
import { useEffect, useState } from 'react';
import { signInWithEmailAndPassword } from 'firebase/auth';

const loginSchema = z.object({
  email: z.string().email("Please enter a valid email address."),
  password: z.string().min(1, "Password is required."),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function AdminPage() {
  const { auth } = useFirebase();
  const { user, isUserLoading } = useUser();
  const isAdmin = useUserIsAdmin();
  const { toast } = useToast();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const handleLogin = (data: LoginFormValues) => {
    if (!auth) return;
    // We use signInWithEmailAndPassword here instead of the non-blocking
    // version so we can `catch` the specific invalid credential error and show a toast.
    signInWithEmailAndPassword(auth, data.email, data.password)
        .catch((error: any) => {
            let description = "An unknown error occurred during sign-in.";
            if (error.code === 'auth/invalid-credential') {
                description = "Invalid email or password. Please double-check your credentials and try again.";
            }
            toast({
                variant: "destructive",
                title: 'Sign-in Failed',
                description: description,
            });
        });
  };
  
  const handleLogout = () => {
    if (auth) {
      auth.signOut();
      toast({
          title: 'Signed Out',
          description: 'You have been successfully signed out.',
      });
    }
  }

  if (isUserLoading || !isClient) {
    return <p className="text-center py-16">Loading...</p>;
  }
  
  if (user && !user.isAnonymous && isAdmin) {
    return (
        <div className="container py-16 md:py-24">
            <div className="flex justify-between items-center mb-8">
              <h1 className="text-3xl font-bold">Admin Control Panel</h1>
              <Button onClick={handleLogout} variant="outline">Sign Out</Button>
            </div>
            <p className="mb-4">Welcome back, {user.email}.</p>
            <AdminDashboard />
        </div>
    )
  }

  return (
    <div className="container py-16 md:py-24 flex items-center justify-center">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl text-center">Administrator Login</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(handleLogin)} className="space-y-6">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input type="email" placeholder="admin@example.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <Input type="password" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting ? 'Signing In...' : 'Sign In'}
              </Button>
            </form>
          </Form>
           {user && !isAdmin && !isUserLoading && !user.isAnonymous && (
            <div className="mt-4 text-center text-red-500">
              <p>Sign-in successful, but you do not have admin privileges.</p>
              <p className="text-sm text-muted-foreground mt-1">Please ensure an admin record exists for your user in the 'roles_admin' collection in Firestore.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
