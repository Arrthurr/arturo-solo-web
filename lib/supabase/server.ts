import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { cookies } from 'next/headers';

const PLACEHOLDER_SUPABASE_HOST = 'placeholder.supabase.co';

function isPlaceholderSupabaseUrl(url: string | undefined): boolean {
  if (!url) return false;
  try {
    return new URL(url).hostname === PLACEHOLDER_SUPABASE_HOST;
  } catch {
    return false;
  }
}

export async function createClient() {
  const cookieStore = await cookies();
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;

  return createServerClient(
    url,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      ...(isPlaceholderSupabaseUrl(url)
        ? {
            global: {
              // Skip @supabase/postgrest-js's 1s+2s+4s retry backoff when
              // running with the documented placeholder URL in CI/local dev.
              fetch: () =>
                Promise.reject(
                  new DOMException('Placeholder Supabase URL', 'AbortError'),
                ),
            },
          }
        : {}),
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet: { name: string; value: string; options: CookieOptions }[]) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options),
            );
          } catch {
            // setAll from Server Components is a no-op when middleware handles refresh
          }
        },
      },
    },
  );
}
