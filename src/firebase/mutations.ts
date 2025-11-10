'use client';
import { addDoc, collection, Firestore } from 'firebase/firestore';
import { FirebaseStorage, getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import { v4 as uuidv4 } from 'uuid';
import { errorEmitter } from './error-emitter';
import { FirestorePermissionError } from './errors';

interface FirebaseServices {
    firestore: Firestore;
    storage: FirebaseStorage;
}

interface ProductData {
    name: string;
    description: string;
    image: any; // Initially file list, then becomes URL string
}

/**
 * Handles the complete process of adding a new product:
 * 1. Uploads the product image to Firebase Storage.
 * 2. Gets the public URL of the uploaded image.
 * 3. Creates a new product document in Firestore with the image URL.
 * Throws an error if any step fails.
 */
export async function addProduct(services: FirebaseServices, data: ProductData): Promise<void> {
    const { firestore, storage } = services;

    if (!data.image || typeof data.image === 'string' || data.image.length === 0) {
        throw new Error("A new image file must be provided for the product.");
    }
    
    const file = data.image[0];
    const imageRef = ref(storage, `products/${uuidv4()}-${file.name}`);
    
    // 1. Upload image
    let snapshot;
    try {
        snapshot = await uploadBytes(imageRef, file);
    } catch (error) {
        console.error("Image upload failed:", error);
        throw new Error("Could not upload the product image.");
    }

    // 2. Get image URL
    let imageUrl;
    try {
        imageUrl = await getDownloadURL(snapshot.ref);
    } catch (error) {
        console.error("Failed to get download URL:", error);
        throw new Error("Could not get the public URL for the product image.");
    }

    const productData = {
        name: data.name,
        description: data.description,
        image: imageUrl,
    };

    // 3. Add product to Firestore
    const productsCollection = collection(firestore, 'products');
    try {
        await addDoc(productsCollection, productData);
    } catch (serverError) {
        // Create and emit the specialized permission error for debugging
        const permissionError = new FirestorePermissionError({
            path: productsCollection.path,
            operation: 'create',
            requestResourceData: productData,
        });
        errorEmitter.emit('permission-error', permissionError);

        // Also throw a general error to be caught by the form's logic
        throw new Error('Failed to save product to database. Check permissions.');
    }
}
