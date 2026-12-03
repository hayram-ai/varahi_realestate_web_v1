import { useState, type FormEvent } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2, Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { CONTACT_EMAILS, ENQUIRY_TYPES, PHONE, PROJECTS } from '@/data/projects';
import { useRouter } from '@/lib/router-context';

type Status = 'idle' | 'sending' | 'success' | 'error';

const initialForm = {
  name: '',
  phone: '',
  email: '',
  project: ENQUIRY_TYPES[0],
  message: '',
};

export default function Contact() {
  const { path } = useRouter();
  const propertyId = new URLSearchParams(path.split('?')[1] ?? '').get('property');
  const selectedProject = PROJECTS.find(({ id }) => id === propertyId);
  const [form, setForm] = useState(() => ({
    ...initialForm,
    project: selectedProject?.name ?? initialForm.project,
  }));
  const [status, setStatus] = useState<Status>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const set = (key: keyof typeof initialForm, value: string) =>
    setForm((f) => ({ ...f, [key]: value }));
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    setErrorMessage('');
    if (!supabase) {
      setErrorMessage('Online enquiries are not configured yet. Please call us directly.');
      setStatus('error');
      return;
    }

    const { error } = await supabase.from('enquiries').insert({
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim() || null,
      project: form.project,
      message: form.message.trim() || null,
    });
    if (error) {
      setStatus('error');
      return;
    }
    setStatus('success');
    setForm(initialForm);
  };

  return (
    <section id="contact" className="section-pad bg-white">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <span className="text-xs font-bold tracking-widest text-brand-600 uppercase">
            Contact Us
          </span>
          <h2 className="mt-2 font-display text-3xl font-semibold text-ink-900 sm:text-4xl">
            Let&apos;s find your next home
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-stone-500 sm:text-base">
            Share your details and a Varahi advisor will call you within one
            working hour — with prices, availability and a site-visit slot that
            suits you.
          </p>

          <div className="mt-8 space-y-4">
            <a
              href={`tel:${PHONE.replace(/\s/g, '')}`}
              className="flex items-center gap-4 rounded-xl border border-stone-100 bg-stone-50 p-4 transition hover:border-brand-300 hover:bg-brand-50"
            >
              <span className="animate-pulse-ring flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white">
                <Phone size={18} />
              </span>
              <span>
                <span className="block text-xs font-medium text-stone-500">
                  Call our sales desk
                </span>
                <span className="block text-sm font-bold text-ink-900">{PHONE}</span>
              </span>
            </a>

            <div className="rounded-xl border border-stone-100 bg-stone-50 p-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink-800 text-white">
                  <Mail size={18} />
                </span>
                <span className="text-xs font-medium text-stone-500">Email our team</span>
              </div>
              <ul className="mt-4 space-y-3 pl-[52px]">
                {CONTACT_EMAILS.map(({ label, email }) => (
                  <li key={email} className="flex flex-col gap-0.5 sm:flex-row sm:items-center sm:gap-2">
                    <span className="text-xs font-medium text-stone-500">{label}</span>
                    <a href={`mailto:${email}`} className="text-sm font-bold text-ink-900 transition hover:text-brand-700">
                      {email}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center gap-4 rounded-xl border border-stone-100 bg-stone-50 p-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink-800 text-white">
                <MapPin size={18} />
              </span>
              <span>
                <span className="block text-xs font-medium text-stone-500">
                  Head office
                </span>
                <span className="block text-sm font-bold text-ink-900">
                  Varahi Towers, GST Road, Chennai 600032
                </span>
              </span>
            </div>

            <div className="flex items-center gap-4 rounded-xl border border-stone-100 bg-stone-50 p-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink-800 text-white">
                <Clock size={18} />
              </span>
              <span>
                <span className="block text-xs font-medium text-stone-500">
                  Open hours
                </span>
                <span className="block text-sm font-bold text-ink-900">
                  Mon – Sun, 9:00 AM – 7:00 PM
                </span>
              </span>
            </div>
          </div>
        </div>

        <div className="card p-6 sm:p-8 lg:mt-2">
          {status === 'success' ? (
            <div className="flex h-full flex-col items-center justify-center py-14 text-center">
              <CheckCircle2 size={56} className="text-emerald-600" />
              <h3 className="mt-4 font-display text-2xl font-semibold text-ink-900">
                Thank you, we&apos;ve got it
              </h3>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-stone-500">
                Your enquiry is with our team. A Varahi advisor will reach you
                within one working hour.
              </p>
              <button
                onClick={() => setStatus('idle')}
                className="mt-6 rounded-full border border-stone-300 px-5 py-2.5 text-sm font-semibold text-ink-800 transition hover:bg-stone-100 active:scale-95"
              >
                Send another enquiry
              </button>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-4">
              <h3 className="font-display text-xl font-semibold text-ink-900">
                Request a callback
              </h3>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-xs font-semibold text-stone-600">
                    Full name *
                  </label>
                  <input
                    id="name"
                    required
                    value={form.name}
                    onChange={(e) => set('name', e.target.value)}
                    placeholder="Your name"
                    className="input"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="mb-1.5 block text-xs font-semibold text-stone-600">
                    Phone *
                  </label>
                  <input
                    id="phone"
                    required
                    type="tel"
                    pattern="[0-9+ \-]{8,15}"
                    value={form.phone}
                    onChange={(e) => set('phone', e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="input"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="mb-1.5 block text-xs font-semibold text-stone-600">
                  Email (optional)
                </label>
                <input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => set('email', e.target.value)}
                  placeholder="you@example.com"
                  className="input"
                />
              </div>

              <div>
                <label htmlFor="project" className="mb-1.5 block text-xs font-semibold text-stone-600">
                  I&apos;m interested in
                </label>
                <select
                  id="project"
                  value={form.project}
                  onChange={(e) => set('project', e.target.value)}
                  className="input"
                >
                  {(selectedProject ? [selectedProject.name, ...ENQUIRY_TYPES] : ENQUIRY_TYPES).map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="message" className="mb-1.5 block text-xs font-semibold text-stone-600">
                  Message (optional)
                </label>
                <textarea
                  id="message"
                  rows={3}
                  value={form.message}
                  onChange={(e) => set('message', e.target.value)}
                  placeholder="Budget, preferred location, anything we should know…"
                  className="input resize-none"
                />
              </div>

              {status === 'error' && (
                <p className="rounded-lg bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                  {errorMessage ||
                    'Something went wrong sending your enquiry. Please try again or call us directly.'}
                </p>
              )}

              <button
                type="submit"
                disabled={status === 'sending'}
                className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-70"
              >
                {status === 'sending' ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Sending…
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    Request Callback
                  </>
                )}
              </button>

              <p className="text-center text-xs text-stone-400">
                By submitting, you agree to be contacted about Varahi projects.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
