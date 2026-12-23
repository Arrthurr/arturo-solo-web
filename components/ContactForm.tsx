'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { ArrowRight } from 'lucide-react';
import {
  submitContact,
  type ContactActionState,
} from '@/app/actions/submit-contact';
import { serviceLabels, visitorServices } from '@/lib/contact-service-labels';

const initialState: ContactActionState = { status: 'idle' };

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className="btn-primary w-full">
      {pending ? 'Sending...' : 'Send my message'}{' '}
      <ArrowRight className="inline ml-2" />
    </button>
  );
}

export default function ContactForm({
  initialService,
}: {
  initialService: (typeof visitorServices)[number];
}) {
  const [state, formAction] = useActionState(submitContact, initialState);

  return (
    <form action={formAction} className="space-y-6">
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          type="text"
          id="website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <fieldset className="space-y-2">
        <legend className="text-sm font-medium">
          How would you like to start?
        </legend>
        {visitorServices.map((service) => (
          <label
            key={service}
            className="flex items-center gap-3 cursor-pointer rounded-lg border border-gray-300 p-3 text-base font-semibold has-[:checked]:border-[#244bea] has-[:checked]:bg-[#e4eaff]"
          >
            <input
              type="radio"
              name="service"
              value={service}
              required
              defaultChecked={service === initialService}
              className="size-4 accent-[#244bea]"
            />
            {serviceLabels[service]}
          </label>
        ))}
        <div className="text-sm text-gray-700">
          For a review, I’ll confirm it’s a good fit before I send a Stripe
          invoice. Payment confirms your booking. Sending this form is free.
        </div>
        {state.errors?.service && <p role="alert">{state.errors.service}</p>}
      </fieldset>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <Field id="name" label="Full Name*" error={state.errors?.name}>
          <input
            id="name"
            name="name"
            type="text"
            required
            minLength={2}
            className={inputClass(state.errors?.name)}
          />
        </Field>
        <Field id="email" label="Email Address*" error={state.errors?.email}>
          <input
            id="email"
            name="email"
            type="email"
            required
            className={inputClass(state.errors?.email)}
          />
        </Field>
      </div>

      <Field id="company" label="Company Name*" error={state.errors?.company}>
        <input
          id="company"
          name="company"
          type="text"
          required
          className={inputClass(state.errors?.company)}
        />
      </Field>

      <Field
        id="message"
        label="What happened? (optional)"
        error={state.errors?.message}
      >
        <textarea
          id="message"
          name="message"
          placeholder="A customer asked if we could deliver by Friday. I had to…"
          rows={4}
          className={inputClass(state.errors?.message)}
        />
      </Field>

      <SubmitButton />

      {state.status === 'validation-error' && !state.errors && (
        <p className="text-red-600 text-center text-sm" role="alert">
          Please fix the errors above and try again.
        </p>
      )}

      {state.status === 'server-error' && state.message && (
        <p className="text-red-600 text-center text-sm" role="alert">
          {state.message}
        </p>
      )}
    </form>
  );
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-sm font-medium text-gray-700 mb-2"
      >
        {label}
      </label>
      {children}
      {error && (
        <p className="mt-1 text-sm text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

function inputClass(hasError?: string) {
  return [
    'w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-colors',
    hasError ? 'border-red-400' : 'border-gray-200',
  ].join(' ');
}
