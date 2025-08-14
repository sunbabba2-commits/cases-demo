'use server';

import { revalidatePath } from 'next/cache';
import { sql } from '../lib/db';

export async function createCase(formData: FormData) {
  const title = formData.get('title')?.toString().trim();
  const description = formData.get('description')?.toString().trim() || null;

  if (!title) throw new Error('标题必填');

  await sql`
    INSERT INTO cases (title, description)
    VALUES (${title}, ${description})
  `;

  revalidatePath('/');
}

export async function deleteCase(id: number) {
  await sql`DELETE FROM cases WHERE id = ${id}`;
  revalidatePath('/');
}