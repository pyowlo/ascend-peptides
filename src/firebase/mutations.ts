'use client';

import { addDoc, collection, doc, updateDoc, Firestore } from 'firebase/firestore';
import { FirebaseStorage, ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { v4 as uuidv4 } from 'uuid';

interface ProductData {
    name: string;
    description: string;
    image?: string;
}

/**
 * Adds a new product to Firestore, including uploading an image to Storage.
 * @param firestore - The Firestore instance.
 * @param storage - The Firebase Storage instance.
 * @param product - The product data (name, description).
 * @param imageFile - The image file to upload.
 */
export async function addProduct(firestore: Firestore, storage: FirebaseStorage, product: Omit<ProductData, 'image'>, imageFile: File) {
    if (!imageFile) {
        throw new Error("Image file is required to add a new product.");
    }

    // 1. Upload image to Firebase Storage
    const imageRef = ref(storage, `products/${uuidv4()}-${imageFile.name}`);
    await uploadBytes(imageRef, imageFile);

    // 2. Get the download URL of the uploaded image
    const imageUrl = await getDownloadURL(imageRef);

    // 3. Add the product document to Firestore with the image URL
    const productsCollection = collection(firestore, 'products');
    await addDoc(productsCollection, {
        ...product,
        image: imageUrl,
    });
}

/**
 * Updates an existing product in Firestore. If a new image is provided, it's uploaded to Storage.
 * @param firestore - The Firestore instance.
 * @param storage - The Firebase Storage instance.
 * @param productId - The ID of the product to update.
 * @param product - The updated product data.
 * @param imageFile - The optional new image file to upload.
 */
export async function updateProduct(firestore: Firestore, storage: FirebaseStorage, productId: string, product: Omit<ProductData, 'image'>, imageFile?: File) {
    const productDocRef = doc(firestore, 'products', productId);

    let imageUrl: string | undefined = undefined;

    if (imageFile) {
        // NOTE: This doesn't delete the old image. For a production app,
        // you'd want a Firebase Function to clean up orphaned images.
        const imageRef = ref(storage, `products/${uuidv4()}-${imageFile.name}`);
        await uploadBytes(imageRef, imageFile);
        imageUrl = await getDownloadURL(imageRef);
    }
    
    const dataToUpdate: Partial<ProductData> = { ...product };
    if (imageUrl) {
        dataToUpdate.image = imageUrl;
    }

    await updateDoc(productDocRef, dataToUpdate);
}
    