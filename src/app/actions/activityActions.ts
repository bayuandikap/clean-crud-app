'use server';

import { db } from '@/db';
import { activities } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';

export async function createActivity(prevState: any, formData: FormData) {
  const name = formData.get('name') as string;
  const startTime = formData.get('startTime') as string;
  const endTime = formData.get('endTime') as string;
  const remarks = formData.get('remarks') as string;

  if (!name || !startTime || !endTime) {
    return { error: 'Required fields missing' };
  }

  try {
    await db.insert(activities).values({ name, startTime, endTime, remarks });
    revalidatePath('/');
    return { success: true, error: null };
  } catch (err) {
    return { error: 'Failed to save activity.' };
  }
}

export async function updateActivity(id: number, prevState: any, formData: FormData) {
  const name = formData.get('name') as string;
  const startTime = formData.get('startTime') as string;
  const endTime = formData.get('endTime') as string;
  const remarks = formData.get('remarks') as string;

  try {
    await db.update(activities)
      .set({ name, startTime, endTime, remarks })
      .where(eq(activities.id, id));
    
    revalidatePath('/');
    return { success: true, error: null };
  } catch (err) {
    return { error: 'Failed to update activity.' };
  }
}

export async function deleteActivity(id: number) {
  await db.delete(activities).where(eq(activities.id, id));
  revalidatePath('/');
}