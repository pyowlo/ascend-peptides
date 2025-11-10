'use client';

import { useUser, useFirestore, useDoc } from '@/firebase';
import { doc } from 'firebase/firestore';

/**
 * Custom hook to determine if the current user has admin privileges.
 * @returns {boolean} True if the user is an admin, false otherwise.
 */
export function useUserIsAdmin(): boolean {
  const { user } = useUser();
  const firestore = useFirestore();

  // Create a document reference to the user's admin role document.
  // This will be null if the user is not logged in.
  const adminRoleRef = user ? doc(firestore, 'roles_admin', user.uid) : null;

  // Use the useDoc hook to get the admin role document.
  const { data: adminRole } = useDoc(adminRoleRef);

  // The user is an admin if the admin role document exists.
  return !!adminRole;
}
