import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  Mail,
  MessageSquare,
  Send,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface SubmissionReceipt {
  id: string;
  receivedAt: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<SubmissionReceipt | null>(null);

  function validateClient(): Record<string, string> {
    const errors: Record<string, string> = {};
    if (form.name.trim().length < 2) {
      errors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (form.subject.trim().length < 2) {
      errors.subject = 'Please enter a subject.';
    }
    if (form.message.trim().length < 10) {
      errors.message = 'Please enter a message of at least 10 characters.';
    }
    return errors;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitError(null);
    setReceipt(null);

    const errors = validateClient();
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        id?: string;
        receivedAt?: string;
        message?: string;
        error?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!response.ok || !data.ok || !data.id) {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setSubmitError(
          data.error ||
            'Unable to submit your message right now. Please reach out directly via email or WhatsApp.'
        );
        return;
      }

      setReceipt({
        id: data.id,
        receivedAt: data.receivedAt || new Date().toISOString(),
        message: data.message || 'Your message has been recorded.',
      });
      setForm(INITIAL_FORM);
      setFieldErrors({});
    } catch {
      setSubmitError(
        'Network error while connecting to the server. Please reach out directly via email or WhatsApp.'
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="contact" className="bg-white py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Direct Channels — Vibrant Indigo-Teal Panel */}
          <div className="flex flex-col justify-between rounded-2xl bg-gradient-to-br from-[#312E81] via-[#1E40AF] to-[#0F766E] p-6 text-white shadow-sm sm:p-8 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold tracking-wide text-sky-300">06. Contact</p>
              <h2
                className="mt-3 font-display text-2xl font-bold tracking-tight text-white sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Start a Conversation
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-indigo-100 sm:text-base">
                Available for AI Engineering, AI Automation, AI Agent Development, Prompt
                Engineering, and Full Stack Development opportunities.
              </p>

              <div className="mt-8 space-y-4 border-t border-white/15 pt-6">
                <div>
                  <p className="text-xs font-medium text-sky-200">Full Name</p>
                  <p className="mt-1 text-sm font-semibold text-white">
                    {PERSONAL_INFO.fullName}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-medium text-sky-200">Email</p>
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="mt-1 inline-flex min-h-[40px] items-center gap-2 break-all text-sm font-semibold text-white underline decoration-sky-300/60 underline-offset-4 transition-colors hover:text-sky-200"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-sky-300" aria-hidden="true" />
                    <span>{PERSONAL_INFO.email}</span>
                  </a>
                </div>

                <div>
                  <p className="text-xs font-medium text-sky-200">WhatsApp</p>
                  <a
                    href={PERSONAL_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-white underline decoration-emerald-300/60 underline-offset-4 transition-colors hover:text-emerald-200"
                  >
                    <MessageSquare
                      className="h-4 w-4 shrink-0 text-emerald-300"
                      aria-hidden="true"
                    />
                    <span className="font-mono-tabular">{PERSONAL_INFO.whatsappDisplay}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-emerald-200" aria-hidden="true" />
                  </a>
                </div>

                <div className="flex flex-wrap gap-3 pt-3">
                  <a
                    href={PERSONAL_INFO.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-lg border border-white/25 bg-white/10 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-slate-950 sm:flex-initial"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <a
                    href={PERSONAL_INFO.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-lg border border-white/25 bg-white/10 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-slate-950 sm:flex-initial"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <p className="mt-8 border-t border-white/15 pt-4 text-xs font-medium text-teal-200">
              {PERSONAL_INFO.location}
            </p>
          </div>

          {/* Right Functional Contact Form */}
          <div className="rounded-2xl border border-indigo-200/80 bg-gradient-to-b from-indigo-50/40 to-white p-5 sm:p-8 lg:col-span-7">
            <h3 className="font-display text-xl font-bold text-slate-950">Send a Message</h3>
            <p className="mt-1 text-sm text-slate-600">
              Messages are validated and recorded directly on the server.
            </p>

            {receipt && (
              <div
                role="status"
                className="mt-6 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-950"
              >
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700"
                  aria-hidden="true"
                />
                <div className="text-sm">
                  <p className="font-semibold">Message Received</p>
                  <p className="mt-1 text-emerald-900">{receipt.message}</p>
                  <p className="mt-2 font-mono-tabular text-xs break-all text-emerald-800">
                    Reference ID: {receipt.id}
                  </p>
                </div>
              </div>
            )}

            {submitError && (
              <div
                role="alert"
                className="mt-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-red-950"
              >
                <AlertCircle
                  className="mt-0.5 h-5 w-5 shrink-0 text-red-700"
                  aria-hidden="true"
                />
                <div className="text-sm">
                  <p className="font-semibold">Submission Error</p>
                  <p className="mt-1 text-red-900">{submitError}</p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-slate-800"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, name: e.target.value }));
                      if (fieldErrors.name) {
                        setFieldErrors((prev) => ({ ...prev, name: '' }));
                      }
                    }}
                    placeholder="Your full name"
                    aria-invalid={Boolean(fieldErrors.name)}
                    className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
                  />
                  {fieldErrors.name && (
                    <p className="mt-1.5 text-xs font-medium text-red-700">
                      {fieldErrors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-slate-800"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, email: e.target.value }));
                      if (fieldErrors.email) {
                        setFieldErrors((prev) => ({ ...prev, email: '' }));
                      }
                    }}
                    placeholder="you@company.com"
                    aria-invalid={Boolean(fieldErrors.email)}
                    className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
                  />
                  {fieldErrors.email && (
                    <p className="mt-1.5 text-xs font-medium text-red-700">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold text-slate-800"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, subject: e.target.value }));
                    if (fieldErrors.subject) {
                      setFieldErrors((prev) => ({ ...prev, subject: '' }));
                    }
                  }}
                  placeholder="Role opportunity, AI project inquiry, or collaboration"
                  aria-invalid={Boolean(fieldErrors.subject)}
                  className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
                />
                {fieldErrors.subject && (
                  <p className="mt-1.5 text-xs font-medium text-red-700">
                    {fieldErrors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-slate-800"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, message: e.target.value }));
                    if (fieldErrors.message) {
                      setFieldErrors((prev) => ({ ...prev, message: '' }));
                    }
                  }}
                  placeholder="Share details about the role, team, or project..."
                  aria-invalid={Boolean(fieldErrors.message)}
                  className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
                />
                {fieldErrors.message && (
                  <p className="mt-1.5 text-xs font-medium text-red-700">
                    {fieldErrors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#4F46E5] to-[#0284C7] px-6 py-2.5 text-sm font-semibold text-white transition-opacity duration-150 hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>

                <span className="text-xs text-slate-500">
                  Or email directly at {PERSONAL_INFO.email}
                </span>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
