import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { SERVED_IMAGE_TYPES, UPLOAD_DIR, safeUploadName } from '@/lib/uploads';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(_request: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  const safeName = safeUploadName(name);
  if (!safeName) return new Response('Not found', { status: 404 });

  const type = SERVED_IMAGE_TYPES[path.extname(safeName).toLowerCase()];
  if (!type) return new Response('Not found', { status: 404 });

  try {
    const data = await readFile(path.join(UPLOAD_DIR, safeName));
    return new Response(new Uint8Array(data), {
      headers: {
        'Content-Type': type,
        'Content-Length': String(data.length),
        'Cache-Control': 'public, max-age=31536000, immutable',
        'X-Content-Type-Options': 'nosniff',
      },
    });
  } catch {
    return new Response('Not found', { status: 404 });
  }
}
