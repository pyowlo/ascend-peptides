'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useFirebase, useUser } from "@/firebase";
import { Alert, AlertDescription, AlertTitle } from "../ui/alert";
import { Terminal } from "lucide-react";

export function UserManagement() {
    const { user } = useUser();
    
    return (
        <Card>
            <CardHeader>
                <CardTitle>Admin User Management</CardTitle>
                <CardDescription>
                    Manage who has access to the admin control panel. For security, admin roles are managed directly in the Firestore database.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <Alert>
                    <Terminal className="h-4 w-4" />
                    <AlertTitle>How to Add a New Admin</AlertTitle>
                    <AlertDescription>
                        <ol className="list-decimal list-inside space-y-2 mt-2">
                            <li>
                                First, have the new user sign up for a regular account in your application (if sign-up is enabled) or create an account for them in the Firebase Authentication console.
                            </li>
                            <li>
                                Go to the <a href="https://console.firebase.google.com/" target="_blank" rel="noopener noreferrer" className="underline font-semibold">Firebase Console</a> and navigate to your project.
                            </li>
                            <li>
                                In the Authentication tab, find the user and copy their <strong>User UID</strong>.
                            </li>
                            <li>
                                Go to the <strong>Firestore Database</strong> tab.
                            </li>
                            <li>
                                Navigate to the <code>roles_admin</code> collection. If it doesn't exist, create it.
                            </li>
                            <li>
                                Click <strong>Add document</strong>. Paste the user's UID as the <strong>Document ID</strong>.
                            </li>
                             <li>
                                You can add a field like <code>isAdmin: true</code> to the document, but it's not strictly necessary. The existence of the document is what grants admin rights. Click Save.
                            </li>
                            <li>The user will now have admin access the next time they log in.</li>
                        </ol>
                    </AlertDescription>
                </Alert>

                {user && (
                    <div className="p-4 border rounded-lg">
                        <h4 className="font-semibold">Your User ID</h4>
                        <p className="text-sm text-muted-foreground mt-1">
                            Your User ID for admin role configuration is:
                        </p>
                        <pre className="text-xs bg-muted p-2 rounded-md mt-2"><code>{user.uid}</code></pre>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
