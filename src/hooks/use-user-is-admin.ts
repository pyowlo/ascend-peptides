'use client';

import { useUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import { useAuth } from '@/firebase';

/**
 * Custom hook to determine if the current user has admin privileges.
 * @returns {boolean} True if the user is an admin, false otherwise.
 */
export function useUserIsAdmin(): boolean {
  const { user } = useUser();
  const firestore = useFirestore();

  // Create a document reference to the user's admin role document.
  // This is memoized to prevent re-creating the reference on every render,
  // which would cause an infinite loop in the useDoc hook.
  const adminRoleRef = useMemoFirebase(
    () => (user && firestore ? doc(firestore, 'roles_admin', user.uid) : null),
    [firestore, user]
  );

  // Use the useDoc hook to get the admin role document.
  const { data: adminRole } = useDoc(adminRoleRef);

  // The user is an admin if the admin role document exists.
  return !!adminRole;
}

    