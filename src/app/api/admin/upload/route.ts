import { randomBytes } from 'node:crypto';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { getCurrentAdmin } from '@/lib/auth';
import { IMAGE_TYPES, MAX_UPLOAD_BYTES, UPLOAD_DIR } from '@/lib/uploads';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  const admin = await getCurrentAdmin();
  if (!admin) {
    return Response.json({ error: 'Please sign in again.' }, { status: 401 });
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return Response.json({ error: 'Could not read the upload.' }, { status: 400 });
  }

  const file = form.get('file');
  if (!(file instanceof File)) {
    return Response.json({ error: 'Choose an image file.' }, { status: 400 });
  }
  if (file.size === 0) {
    return Response.json({ error: 'The file is empty.' }, { status: 400 });
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    return Response.json({ error: 'Image is too large. The limit is 4 MB.' }, { status: 400 });
  }

  const type = IMAGE_TYPES[file.type];
  if (!type) {
    return Response.json({ error: 'Use a JPG, PNG or WebP image.' }, { status: 400 });
  }

  const bytes = Buffer.from(await file.arrayBuffer());
  if (!type.check(bytes)) {
    return Response.json({ error: 'This file does not look like a valid image.' }, { status: 400 });
  }

  const fileName = `${Date.now()}-${randomBytes(5).toString('hex')}.${type.ext}`;
  try {
    await mkdir(UPLOAD_DIR, { recursive: true });
    await writeFile(path.join(UPLOAD_DIR, fileName), bytes);
  } catch {
    return Response.json(
      { error: 'Could not save the image. Check that the uploads folder is writable.' },
      { status: 500 }
    );
  }

  return Response.json({ url: `/uploads/${fileName}` });
}
