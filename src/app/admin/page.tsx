
'use client';

import { useFirebase, useUser } from '@/firebase';
import { initiateEmailSignIn } from '@/firebase/non-blocking-login';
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

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const handleLogin = (data: LoginFormValues) => {
    initiateEmailSignIn(auth, data.email, data.password);
    toast({
      title: 'Signing In...',
      description: 'Please wait while we verify your credentials.',
    });
  };
  
  const handleLogout = () => {
    auth.signOut();
    toast({
        title: 'Signed Out',
        description: 'You have been successfully signed out.',
    });
  }

  if (isUserLoading) {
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
        </CardContent>
      </Card>
    </div>
  );
}
