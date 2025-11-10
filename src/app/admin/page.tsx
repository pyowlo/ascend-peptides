'use client';

import { useFirebase, useUser } from '@/firebase';
import {
  initiateAnonymousSignIn,
  initiateEmailSignIn,
} from '@/firebase/non-blocking-login';
import { Button } from '@/components/ui/button';
import { useUserIsAdmin } from '@/hooks/use-user-is-admin';
import { doc } from 'firebase/firestore';
import { setDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { useToast } from '@/hooks/use-toast';
import { useEffect } from 'react';

export default function AdminPage() {
  const { auth, firestore } = useFirebase();
  const { user, isUserLoading } = useUser();
  const isAdmin = useUserIsAdmin();
  const { toast } = useToast();

  useEffect(() => {
    // If no user is logged in after the initial check, sign in anonymously.
    if (!isUserLoading && !user) {
      initiateAnonymousSignIn(auth);
    }
  }, [isUserLoading, user, auth]);

  const grantAdminRole = () => {
    if (user) {
      const adminRoleRef = doc(firestore, 'roles_admin', user.uid);
      setDocumentNonBlocking(adminRoleRef, { isAdmin: true }, {});
      toast({
        title: 'Admin Role Granted',
        description: 'You are now an administrator.',
      });
    } else {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'You must be signed in to grant admin roles.',
      });
    }
  };

  if (isUserLoading) {
    return <p>Loading user status...</p>;
  }

  return (
    <div className="container py-16 md:py-24 text-center">
      <h1 className="text-3xl font-bold mb-4">Admin Control Panel</h1>
      {user ? (
        <div>
          <p className="mb-4">Welcome, {user.isAnonymous ? 'Anonymous User' : user.email} (UID: {user.uid})</p>
          {isAdmin ? (
            <p className="text-green-500 font-semibold">You have administrator privileges.</p>
          ) : (
            <div className="flex flex-col items-center gap-4">
              <p>You are a standard user.</p>
              <Button onClick={grantAdminRole}>Become an Admin</Button>
            </div>
          )}
        </div>
      ) : (
         <p>Please sign in to manage roles.</p>
      )}
    </div>
  );
}
