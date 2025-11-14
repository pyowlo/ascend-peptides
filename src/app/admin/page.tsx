'use client';

import { useFirebase, useUser } from '@/firebase';
import { useUserIsAdmin } from '@/hooks/use-user-is-admin';
import { AdminDashboard } from '@/components/admin-dashboard';
import { useEffect, useState } from 'react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { ShieldAlert } from 'lucide-react';
import { AdminLoginForm } from '@/components/admin-login-form';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

export default function AdminPage() {
  const { auth } = useFirebase();
  const { user, isUserLoading } = useUser();
  const isAdmin = useUserIsAdmin();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (isUserLoading || !isClient) {
    return <p className="text-center py-16">Loading Admin Panel...</p>;
  }

  // If a user is logged in...
  if (user) {
    // and they are an admin, show the dashboard.
    if (isAdmin) {
      return (
        <div className="container py-16 md:py-24">
            <div className="flex justify-between items-center mb-8">
              <h1 className="text-3xl font-bold">Admin Control Panel</h1>
            </div>
            <p className="mb-4 text-muted-foreground">Welcome, Administrator.</p>
            <AdminDashboard />
        </div>
      );
    }
    // and they are NOT an admin, show access denied.
    return (
      <div className="container py-16 md:py-24 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="text-2xl text-center">Administrator Access</CardTitle>
          </CardHeader>
          <CardContent>
             <Alert variant="destructive">
                <ShieldAlert className="h-4 w-4" />
                <AlertTitle>Access Denied</AlertTitle>
                <AlertDescription>
                  You do not have the required privileges to access this page. Please contact support if you believe this is an error.
                </AlertDescription>
              </Alert>
              <p className="text-sm text-muted-foreground mt-4 text-center">
                To gain admin access, your user ID must be added to the `roles_admin` collection in Firestore by an existing administrator.
              </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  // If no user is logged in, show the login form.
  return <AdminLoginForm />;
}
