import { afterEach, expect, it, vi } from 'vitest';
import { submitContact } from '@/app/actions/submit-contact';

vi.mock('server-only', () => ({}));
vi.mock('next/headers', () => ({ headers: async () => new Headers() }));

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

it('keeps the visitor’s details out of the logs when the database rejects a lead', async () => {
  vi.stubEnv('NEXT_PUBLIC_SUPABASE_URL', 'https://example.supabase.co');
  vi.stubEnv('SUPABASE_SERVICE_ROLE_KEY', 'test');
  vi.stubEnv('UPSTASH_REDIS_REST_URL', undefined);
  vi.stubGlobal('fetch', async () =>
    Response.json(
      {
        code: '23514',
        message: 'new row violates check constraint',
        details:
          'Failing row contains (Jane Operator, jane@example.com, Acme Books, Private note).',
        hint: null,
      },
      { status: 400 },
    ),
  );
  const log = vi.spyOn(console, 'error').mockImplementation(() => {});

  const formData = new FormData();
  formData.set('name', 'Jane Operator');
  formData.set('email', 'jane@example.com');
  formData.set('company', 'Acme Books');
  formData.set('service', 'not-sure');
  formData.set('message', 'Private note');

  const result = await submitContact({ status: 'idle' }, formData);

  expect(result.status).toBe('server-error');
  const logged = JSON.stringify(log.mock.calls);
  expect(logged).toContain('23514');
  expect(logged).not.toMatch(/Jane|jane@|Acme|Private/);
});
