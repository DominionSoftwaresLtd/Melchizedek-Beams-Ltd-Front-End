import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import PageHero from '../components/common/PageHero';
import Reveal from '../components/common/Reveal';
import WhatsAppIcon from '../components/common/WhatsAppIcon';
import { API } from '../lib/api';
import WhatsAppPanel from '../components/contact/WhatsAppPanel';
import { EMAIL, PHONE_DISPLAY, PHONE_TEL, WHATSAPP_URL, whatsappWith } from '../lib/contact';

const SUBJECTS = [
  'General Enquiry',
  'Programme Information',
  'Partnership',
  'Prayer Request',
  'Feedback',
  'Complaint',
];

const MAX_MESSAGE = 5000;
const EMPTY = { fullName: '', email: '', phone: '', subject: SUBJECTS[0], message: '', website: '' };

const Icon = ({ d }) => (
  <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d={d} />
  </svg>
);

const channels = [
  {
    title: 'Email',
    value: EMAIL,
    href: `mailto:${EMAIL}`,
    icon: <Icon d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />,
  },
  {
    title: 'Phone',
    value: PHONE_DISPLAY,
    href: PHONE_TEL,
    icon: <Icon d="M3 5a2 2 0 012-2h3.28a1 1 0 01.95.68l1.5 4.49a1 1 0 01-.5 1.21l-2.26 1.13a11.04 11.04 0 005.52 5.52l1.13-2.26a1 1 0 011.21-.5l4.49 1.5a1 1 0 01.68.95V19a2 2 0 01-2 2h-1C9.72 21 3 14.28 3 6V5z" />,
  },
  {
    title: 'WhatsApp',
    value: 'Chat with us',
    href: WHATSAPP_URL,
    external: true,
    icon: <WhatsAppIcon className="h-5 w-5" />,
  },
  {
    title: 'Visit',
    value: 'Kisii, Kenya',
    icon: <Icon d="M17.66 16.66L13.41 20.9a2 2 0 01-2.83 0l-4.24-4.24a8 8 0 1111.32 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z" />,
  },
];

const validate = (f) => {
  const e = {};
  if (f.fullName.trim().length < 2) e.fullName = 'Please enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = 'Please enter a valid email address.';
  if (f.phone.trim() && !/^[+\d][\d\s()-]{6,}$/.test(f.phone.trim())) e.phone = 'Please enter a valid phone number.';
  if (f.message.trim().length < 10) e.message = 'Please write a little more (at least 10 characters).';
  return e;
};

const Contact = () => {
  const [params] = useSearchParams();
  const [form, setForm]       = useState(EMPTY);
  const [errors, setErrors]   = useState({});
  const [status, setStatus]   = useState('idle'); // idle | sending | sent
  const [serverError, setServerError] = useState('');

  // /contact?subject=Partnership pre-selects a subject
  useEffect(() => {
    const s = params.get('subject');
    if (s && SUBJECTS.includes(s)) setForm((f) => ({ ...f, subject: s }));
  }, [params]);

  const handle = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const submit = async (e) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(`contact-${Object.keys(found)[0]}`)?.focus();
      return;
    }
    setStatus('sending');
    setServerError('');
    try {
      const res = await fetch(`${API}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) throw new Error(data.message || 'Something went wrong. Please try again.');
      setStatus('sent');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setServerError(
        err instanceof TypeError
          ? 'We couldn’t reach our server. Check your connection, or reach us by phone or WhatsApp.'
          : err.message
      );
      setStatus('idle');
    }
  };

  // Same message, composed for WhatsApp
  const waText = () => [
    `Hello Melchizedeck Beams${form.subject ? ` — ${form.subject}` : ''}`,
    '',
    form.message.trim(),
    '',
    form.fullName.trim() && `— ${form.fullName.trim()}`,
    form.email.trim(),
  ].filter((l) => l !== false && l !== undefined).join('\n').trim();

  const sendViaWhatsApp = () => {
    if (form.message.trim().length < 10) {
      setErrors((er) => ({ ...er, message: 'Write your message first, then choose WhatsApp.' }));
      document.getElementById('contact-message')?.focus();
      return;
    }
    window.open(whatsappWith(waText()), '_blank', 'noopener,noreferrer');
  };

  const reset = () => { setForm(EMPTY); setErrors({}); setStatus('idle'); };

  const field = (name) => ({
    id: `contact-${name}`,
    name,
    value: form[name],
    onChange: handle,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `contact-${name}-error` : undefined,
    className: `input ${errors[name] ? '!border-red-400 focus:!ring-red-100' : ''}`,
  });

  const Err = ({ name }) => errors[name]
    ? <p id={`contact-${name}-error`} className="mt-1.5 text-[13px] text-red-600">{errors[name]}</p>
    : null;

  return (
    <div>
      <PageHero slim title="Contact Us" crumb="Contact" image="/images/community/ministry-leaders-dialogue.webp" />

      <section className="bg-cream pt-14 pb-10 md:pt-20 md:pb-12">
        <div className="container-custom grid gap-10 lg:grid-cols-12 lg:gap-14">

          {/* ── Details ── */}
          <Reveal className="lg:col-span-5">
            <h2 className="section-title text-balance">We&rsquo;d love to hear from you</h2>
            <p className="section-lead mt-5">
              Questions about a programme, a partnership idea, or a prayer request — send us a message and
              our team will respond personally, usually within 24–48 hours.
            </p>

            <ul className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {channels.map(({ title, value, href, external, icon }) => {
                const inner = (
                  <>
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary text-secondary-light">{icon}</span>
                    <span className="min-w-0">
                      <span className="block text-xs font-semibold uppercase tracking-wider text-gray-500">{title}</span>
                      <span className="block truncate text-[15px] font-semibold text-primary">{value}</span>
                    </span>
                  </>
                );
                return (
                  <li key={title}>
                    {href ? (
                      <a href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        className="card card-hover flex items-center gap-4 p-4">{inner}</a>
                    ) : (
                      <div className="card flex items-center gap-4 p-4">{inner}</div>
                    )}
                  </li>
                );
              })}
            </ul>

            <div className="mt-6 rounded-2xl border border-secondary/20 bg-secondary-50 p-5 text-[14.5px] leading-relaxed text-primary/85">
              <p className="font-semibold text-primary">Need an answer quickly?</p>
              <p className="mt-1">
                Call us or <a href="#whatsapp" className="font-semibold text-secondary-dark underline-offset-4 hover:underline">chat on WhatsApp</a>.
                Every message sent with the form reaches our team by email and WhatsApp.
              </p>
            </div>
          </Reveal>

          {/* ── Form ── */}
          <Reveal delay={100} className="order-first lg:order-none lg:col-span-7">
            <div className="card p-6 sm:p-8 md:p-10">
              {status === 'sent' ? (
                <div className="py-8 text-center" role="status" aria-live="polite">
                  <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                    <svg className="h-8 w-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-primary">Thank you, {form.fullName.trim().split(' ')[0]}!</h3>
                  <p className="mx-auto mt-3 max-w-md text-gray-600">
                    Your message has reached our team. We&rsquo;ll reply to <strong className="text-primary">{form.email.trim()}</strong> within 24–48 hours.
                  </p>
                  <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                    <button type="button" onClick={reset} className="btn btn-outline">Send another message</button>
                    <a href={whatsappWith(waText())} target="_blank" rel="noopener noreferrer"
                      className="btn bg-[#25D366] text-white hover:bg-[#1EBE5A]">
                      <WhatsAppIcon className="h-4 w-4" /> Continue on WhatsApp
                    </a>
                    <Link to="/programmes" className="btn btn-primary">Explore Programmes</Link>
                  </div>
                </div>
              ) : (
                <form onSubmit={submit} noValidate className="relative space-y-5">
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-primary">Send us a message</h3>
                    <p className="mt-1 text-sm text-gray-500">Fields marked <span className="text-red-500">*</span> are required.</p>
                  </div>

                  {serverError && (
                    <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{serverError}</div>
                  )}

                  {/* Honeypot — hidden from people, tempting to bots */}
                  <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
                    <label htmlFor="contact-website">Website</label>
                    <input id="contact-website" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={handle} />
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-fullName" className="label">Full name <span className="text-red-500">*</span></label>
                      <input type="text" autoComplete="name" maxLength={100} placeholder="Your full name" {...field('fullName')} />
                      <Err name="fullName" />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="label">Email address <span className="text-red-500">*</span></label>
                      <input type="email" autoComplete="email" maxLength={200} placeholder="you@example.com" {...field('email')} />
                      <Err name="email" />
                    </div>
                    <div>
                      <label htmlFor="contact-phone" className="label">Phone <span className="font-normal text-gray-400">(optional)</span></label>
                      <input type="tel" autoComplete="tel" maxLength={30} placeholder="+254 7XX XXX XXX" {...field('phone')} />
                      <Err name="phone" />
                    </div>
                    <div>
                      <label htmlFor="contact-subject" className="label">Subject</label>
                      <select {...field('subject')}>
                        {SUBJECTS.map((s) => <option key={s}>{s}</option>)}
                      </select>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-baseline justify-between">
                      <label htmlFor="contact-message" className="label">Message <span className="text-red-500">*</span></label>
                      <span className={`text-xs ${form.message.length > MAX_MESSAGE * 0.9 ? 'text-amber-600' : 'text-gray-400'}`}>
                        {form.message.length.toLocaleString()} / {MAX_MESSAGE.toLocaleString()}
                      </span>
                    </div>
                    <textarea rows={6} maxLength={MAX_MESSAGE} placeholder="How can we help you?" {...field('message')}
                      className={`${field('message').className} resize-y`} />
                    <Err name="message" />
                  </div>

                  <div className="flex flex-col-reverse gap-4 pt-1">
                    <p className="text-xs leading-relaxed text-gray-500 sm:text-right">
                      We use your details only to reply to you. You&rsquo;ll get an email confirming we received your message.
                    </p>
                    <div className="flex flex-col gap-3 sm:flex-row-reverse sm:items-center sm:justify-start">
                    <button type="submit" disabled={status === 'sending'} className="btn btn-primary btn-lg">
                      {status === 'sending' ? (
                        <>
                          <span className="h-4 w-4 animate-spin rounded-full border-2 border-primary-dark/30 border-t-primary-dark" aria-hidden="true" />
                          Sending…
                        </>
                      ) : 'Send Message'}
                    </button>
                    <button type="button" onClick={sendViaWhatsApp}
                      className="btn btn-lg border-2 border-[#25D366] text-[#128C4B] hover:bg-[#25D366] hover:text-white">
                      <WhatsAppIcon className="h-5 w-5" /> Via WhatsApp
                    </button>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      <WhatsAppPanel />
    </div>
  );
};

export default Contact;
