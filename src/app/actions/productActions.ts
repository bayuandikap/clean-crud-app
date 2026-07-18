'use server';

import { db } from '@/db';
import { products } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';

// CREATE
// Add prevState as the first argument (even if we don't use it, the hook requires it)
export async function createProduct(prevState: any, formData: FormData) {
  const name = formData.get('name') as string;
  const description = formData.get('description') as string;
  const price = formData.get('price') as string;

  if (!name || !price) {
    return { error: 'Required fields missing' };
  }

  try {
    await db.insert(products).values({ name, description, price });
    revalidatePath('/');
    return { success: true, error: null }; // Return explicit success
  } catch (err) {
    return { error: 'Failed to save product to the database' };
  }
}

// READ (Optional helper, though you can query directly in Server Components)
export async function getProducts() {
  return await db.select().from(products);
}

// UPDATE
export async function updateProduct(id: number, formData: FormData) {
  const name = formData.get('name') as string;
  const description = formData.get('description') as string;
  const price = formData.get('price') as string;

  await db.update(products)
    .set({ name, description, price })
    .where(eq(products.id, id));

  revalidatePath('/');
}

// DELETE
export async function deleteProduct(id: number) {
  await db.delete(products).where(eq(products.id, id));
  revalidatePath('/');
}