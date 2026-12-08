import { NextResponse } from 'next/server';
import { ICON_URL } from '@/lib/url';

export async function GET(req: Request) {
  return NextResponse.redirect(new URL(ICON_URL, req.url));
}
