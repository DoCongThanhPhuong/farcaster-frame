/** Bump the version to force browsers to refetch the favicon. */
/** Production host, used when no env or request host is available. */
export const DEFAULT_HOST = 'farcaster-frame-sepia.vercel.app';

export const ICON_URL = '/icon.png?v=2';

export function resolveBaseUrl(
  hdrs?: { get(name: string): string | null } | null,
  fallback = 'localhost:3000'
): string {
  const host =
    process.env.NEXT_PUBLIC_HOST ||
    hdrs?.get('x-forwarded-host') ||
    hdrs?.get('host') ||
    fallback;
  if (host.startsWith('http')) return host;
  const proto = hdrs?.get('x-forwarded-proto') || 'https';
  return `${proto}://${host}`;
}
