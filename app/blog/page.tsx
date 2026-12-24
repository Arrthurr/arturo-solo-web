import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { createClient } from '@/lib/supabase/server';

export const metadata: Metadata = {
  title: 'Blog',
  description:
    'Notes on building custom software for small businesses and nonprofits, so teams can answer everyday questions as part of doing the work.',
};

export default async function BlogPage() {
  const supabase = await createClient();
  const { data: posts } = await supabase
    .from('posts')
    .select('slug, title, excerpt, published_at')
    .eq('status', 'published')
    .order('published_at', { ascending: false });

  return (
    <div className="studio">
      <Header />

      <main className="wrap">
        <div className="split reading">
          <h1 className="document-title">Notes from the work</h1>

          {!posts?.length ? (
            <div>
              <p className="tag">Posts coming soon.</p>
              <p>
                I&apos;m writing about how to map operational work, find the
                real barriers, compare simpler process, software, automation,
                AI, and custom builds, and leave teams able to run what
                ships—testing what matters before scaling it. Check back soon—or{' '}
                <Link href="/contact">start a conversation</Link> if you have a
                bottleneck now.
              </p>
            </div>
          ) : (
            <div className="post-list">
              {posts.map((post) => (
                <article key={post.slug}>
                  <Link href={`/blog/${post.slug}`} className="block">
                    {post.published_at && (
                      <time dateTime={post.published_at} className="tag block">
                        {new Date(post.published_at).toLocaleDateString(
                          'en-US',
                          {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                          },
                        )}
                      </time>
                    )}
                    <h2>{post.title}</h2>
                    {post.excerpt && <p>{post.excerpt}</p>}
                    <span className="inline-flex items-center gap-2 mt-4 font-semibold text-base">
                      Read more
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </Link>
                </article>
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
