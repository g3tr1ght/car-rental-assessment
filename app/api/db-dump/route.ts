import { db } from '@/app/api/db';

export async function GET(): Promise<Response> {
  const data = db;

  return Response.json({ data }, { status: 200 });
}
