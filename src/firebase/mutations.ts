
'use client';

import { addDoc, collection, doc, updateDoc, Firestore } from "firebase/firestore";
import { getDownloadURL, ref, uploadBytes, FirebaseStorage } from "firebase/storage";
import { v4 as uuidv4 } from 'uuid';

// Define the shape of the product data for creation
interface NewProductData {
    name: string;
    description: string;
    imageFile: File;
}

// Define the shape of the product data for updates
interface UpdateProductData {
    productId: string;
    name: string;
    description: string;
    newImage?: File;
    currentImageUrl: string;
}

/**
 * Adds a new product to Firestore, including uploading an image to Storage.
 * This is an atomic operation from the caller's perspective.
 * @param firestore - The Firestore instance.
 * @param storage - The Firebase Storage instance.
 * @param productData - The product data including the image file.
 * @returns A promise that resolves when the product is created.
 */
export async function addProduct(
    firestore: Firestore,
    storage: FirebaseStorage,
    productData: NewProductData
): Promise<void> {
    const { name, description, imageFile } = productData;

    if (!imageFile) {
        throw new Error("Image file is required to add a new product.");
    }

    // 1. Upload the image to Firebase Storage
    const imageRef = ref(storage, `products/${uuidv4()}-${imageFile.name}`);
    const uploadResult = await uploadBytes(imageRef, imageFile);
    const imageUrl = await getDownloadURL(uploadResult.ref);

    // 2. Create the product document in Firestore with the image URL
    const productsCollection = collection(firestore, 'products');
    await addDoc(productsCollection, {
        name,
        description,
        image: imageUrl,
    });
}

/**
 * Updates an existing product in Firestore.
 * If a new image is provided, it uploads the new image and updates the URL.
 * Otherwise, it updates the other product details.
 * @param firestore - The Firestore instance.
 * @param storage - The Firebase Storage instance.
 * @param productData - The data for the product to update.
 * @returns A promise that resolves when the product is updated.
 */
export async function updateProduct(
    firestore: Firestore,
    storage: FirebaseStorage,
    productData: UpdateProductData
): Promise<void> {
    const { productId, name, description, newImage, currentImageUrl } = productData;
    const productRef = doc(firestore, 'products', productId);

    let imageUrl = currentImageUrl;

    // If a new image is provided, upload it and get the new URL
    if (newImage) {
        const imageRef = ref(storage, `products/${uuidv4()}-${newImage.name}`);
        const uploadResult = await uploadBytes(imageRef, newImage);
        imageUrl = await getDownloadURL(uploadResult.ref);
    }

    // Update the document in Firestore
    await updateDoc(productRef, {
        name,
        description,
        image: imageUrl, // Use new URL if available, otherwise use existing one
    });
}
