import { Resend } from 'resend';
import { z } from 'zod';
import { serviceLabels } from '@/lib/contact-service-labels';
import type { ContactFormData } from '@/lib/validation/contact';

export { serviceLabels };

export async function notifyLead(data: ContactFormData): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const to =
    process.env.LEAD_NOTIFICATION_EMAIL?.trim() ?? 'start@arturosolo.com';

  if (!apiKey) {
    console.warn('RESEND_API_KEY not set; skipping lead notification email');
    return;
  }

  if (!z.string().email().safeParse(to).success) {
    console.error(
      'Lead saved, but LEAD_NOTIFICATION_EMAIL is not a valid email address',
    );
    return;
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: 'Arturo Solo LLC <notifications@arturosolo.com>',
      to,
      replyTo: data.email,
      subject: `New contact: ${data.name} (${data.company})`,
      text: [
        `Name: ${data.name}`,
        `Email: ${data.email}`,
        `Company: ${data.company}`,
        `Service: ${serviceLabels[data.service]}`,
        '',
        data.message ? `Message:\n${data.message}` : 'No message provided.',
      ].join('\n'),
    });
    if (error) {
      console.error(
        'Lead saved, but Resend rejected the notification:',
        error.name,
      );
    }
  } catch {
    // The inquiry is already saved. Asking the visitor to retry would duplicate it.
    console.error('Lead saved, but the Resend notification request failed');
  }
}
