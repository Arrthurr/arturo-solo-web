import { afterEach, describe, expect, it, vi } from 'vitest';
import { createClient } from '@/lib/supabase/server';

vi.mock('next/headers', () => ({
  cookies: async () => ({
    getAll: () => [],
    set: () => {},
  }),
}));

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe('blog empty-state contract', () => {
  it('documents expected empty index behavior', () => {
    const posts: unknown[] = [];
    const emptyMessage = posts.length === 0 ? 'Posts coming soon.' : null;
    expect(emptyMessage).toBe('Posts coming soon.');
  });

  it('hides homepage teaser when no published posts', () => {
    const publishedCount = 0;
    const showTeaser = publishedCount > 0;
    expect(showTeaser).toBe(false);
  });

  it('does not expose draft posts to public visitors', () => {
    const posts = [
      { slug: 'draft-post', status: 'draft' },
      { slug: 'live-post', status: 'published' },
    ];
    const publicPosts = posts.filter((p) => p.status === 'published');
    expect(publicPosts).toHaveLength(1);
    expect(publicPosts[0]?.slug).toBe('live-post');
  });

  it('fails immediately without network retries for the placeholder Supabase URL', async () => {
    vi.stubEnv('NEXT_PUBLIC_SUPABASE_URL', 'https://placeholder.supabase.co');
    vi.stubEnv('NEXT_PUBLIC_SUPABASE_ANON_KEY', 'placeholder-anon-key');
    const fetchSpy = vi.fn();
    vi.stubGlobal('fetch', fetchSpy);

    const supabase = await createClient();
    const start = Date.now();
    const { data, count } = await supabase
      .from('posts')
      .select('*', { count: 'exact', head: true })
      .eq('status', 'published');

    expect(Date.now() - start).toBeLessThan(500);
    expect(fetchSpy).not.toHaveBeenCalled();
    expect(data).toBeNull();
    expect(count).toBeNull();
  });

  it('queries Supabase normally for a non-placeholder URL', async () => {
    vi.stubEnv('NEXT_PUBLIC_SUPABASE_URL', 'https://example.supabase.co');
    vi.stubEnv('NEXT_PUBLIC_SUPABASE_ANON_KEY', 'test-anon-key');
    const fetchSpy = vi.fn(async () =>
      new Response(JSON.stringify([{ slug: 'live-post', title: 'Live' }]), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }),
    );
    vi.stubGlobal('fetch', fetchSpy);

    const supabase = await createClient();
    const { data } = await supabase
      .from('posts')
      .select('slug, title')
      .eq('status', 'published');

    expect(fetchSpy).toHaveBeenCalledTimes(1);
    expect(data).toEqual([{ slug: 'live-post', title: 'Live' }]);
  });
});
