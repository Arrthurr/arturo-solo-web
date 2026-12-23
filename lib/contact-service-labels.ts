import type { ContactFormData } from '@/lib/validation/contact';

export const visitorServices = ['free-conversation', 'workaround-review'] as const;

export const serviceLabels: Record<ContactFormData['service'], string> = {
  'free-conversation': 'Free conversation',
  'workaround-review': 'Workaround Review · $500',
  'ai-jumpstart': 'Application design',
  'custom-ai-build': 'Custom AI Build — scoped implementation',
  'not-sure': 'I’m not sure yet',
};
