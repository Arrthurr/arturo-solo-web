import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { notifyLead } from './notify-lead';

const send = vi.hoisted(() => vi.fn());
vi.mock('resend', () => ({
  Resend: class {
    emails = { send };
  },
}));

const lead = {
  name: 'Jane Operator',
  company: 'Example',
  email: 'jane@example.com',
  service: 'ai-jumpstart' as const,
};

beforeEach(() => {
  vi.stubEnv('RESEND_API_KEY', 'test');
  vi.stubEnv('LEAD_NOTIFICATION_EMAIL', undefined);
  vi.spyOn(console, 'error').mockImplementation(() => {});
  send.mockReset();
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllEnvs();
});

it('sends to the studio by default with the visitor as reply-to', async () => {
  send.mockResolvedValue({ data: { id: 'sent' }, error: null });
  await notifyLead(lead);
  expect(send).toHaveBeenCalledWith(
    expect.objectContaining({
      to: 'start@arturosolo.com',
      replyTo: lead.email,
    }),
  );
  expect(console.error).not.toHaveBeenCalled();
});

it('keeps configuration notes out of Resend and the logs', async () => {
  vi.stubEnv(
    'LEAD_NOTIFICATION_EMAIL',
    'production notes\nstart@arturosolo.com',
  );
  await notifyLead(lead);
  expect(send).not.toHaveBeenCalled();
  expect(console.error).toHaveBeenCalledWith(
    expect.stringContaining('LEAD_NOTIFICATION_EMAIL'),
  );
});

it('reports Resend rejection without logging the message or asking for a duplicate submission', async () => {
  vi.stubEnv('LEAD_NOTIFICATION_EMAIL', ' team@example.com\n');
  send.mockResolvedValue({
    data: null,
    error: { name: 'validation_error', message: lead.email },
  });
  await notifyLead(lead);
  expect(send).toHaveBeenCalledWith(
    expect.objectContaining({ to: 'team@example.com' }),
  );
  expect(console.error).toHaveBeenCalledWith(
    'Lead saved, but Resend rejected the notification:',
    'validation_error',
  );
});

it('logs a network failure without failing an already saved inquiry', async () => {
  send.mockRejectedValue(new Error('Network unavailable'));
  await expect(notifyLead(lead)).resolves.toBeUndefined();
  expect(console.error).toHaveBeenCalledOnce();
});
