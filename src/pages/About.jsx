import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import PageHero from '../components/common/PageHero';
import Reveal from '../components/common/Reveal';
import BrandPromise from '../components/home/BrandPromise';
import {
  MAIN_OBJECTIVE, POLICY_OF_ADMINISTRATION,
  REFORMATION_CALLING, SPECIALTY_GROUPS_VISION, FOUNDATIONAL_LOVE,
  FOUNDING_STORY,
} from '../data/ministryIdentity';
import { API } from '../lib/api';

const pillarImages = {
  marketplace: '/images/community/marketplace-conference-session.webp',
  'church-planting': '/images/community/church-planting-leadership.webp',
  discipleship: '/images/community/discipleship-study-tables.webp',
};

const Accent = ({ children }) => <em className="font-medium italic text-secondary">{children}</em>;

/* ── Contact Modal ── */
const ContactModal = ({ onClose }) => {
  const [form, setForm]       = useState({ fullName: '', email: '', phone: '', subject: 'General Enquiry', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone]       = useState(false);
  const [error, setError]     = useState('');

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const res  = await fetch(`${API}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message);
      setDone(true);
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="bg-primary px-6 py-4 flex items-center justify-between rounded-t-2xl">
          <div>
            <p className="text-secondary text-xs font-bold uppercase tracking-wider">Get in Touch</p>
            <h4 className="text-white text-base font-bold">Send Us a Message</h4>
          </div>
          <button onClick={onClose} className="text-white/60 hover:text-white p-1">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="p-6">
          {done ? (
            <div className="text-center py-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h4 className="text-lg font-bold text-primary mb-2">Message Received!</h4>
              <p className="text-gray-600 text-[15px] mb-1">Thank you for reaching out.</p>
              <p className="text-gray-600 text-[15px] mb-5">We'll get back to you within 24–48 hours. A confirmation has been sent to your email.</p>
              <button onClick={onClose} className="btn btn-primary text-sm px-6 py-2">Close</button>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-4">
              {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg px-4 py-2.5 text-red-700 text-sm">{error}</div>
              )}

              {[
                { label: 'Full Name',     name: 'fullName', type: 'text',  placeholder: 'Your full name' },
                { label: 'Email Address', name: 'email',    type: 'email', placeholder: 'your@email.com' },
                { label: 'Phone (optional)', name: 'phone', type: 'tel',   placeholder: '+254 7XX XXX XXX', required: false },
              ].map(({ label, name, type, placeholder, required = true }) => (
                <div key={name}>
                  <label className="block text-xs font-semibold text-primary mb-1">{label}</label>
                  <input
                    type={type} name={name} value={form[name]} onChange={handle}
                    placeholder={placeholder} required={required}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-secondary/40 focus:border-secondary"
                  />
                </div>
              ))}

              <div>
                <label className="block text-xs font-semibold text-primary mb-1">Subject</label>
                <select name="subject" value={form.subject} onChange={handle}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-secondary/40">
                  {['General Enquiry', 'Programme Information', 'Partnership', 'Prayer Request', 'Feedback', 'Complaint'].map(s => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-primary mb-1">Your Message</label>
                <textarea
                  name="message" value={form.message} onChange={handle} rows={4} required
                  placeholder="Tell us how we can help, share feedback, a recommendation or a prayer request..."
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-secondary/40 focus:border-secondary resize-none"
                />
              </div>

              <button type="submit" disabled={submitting}
                className="btn btn-primary w-full text-sm py-2.5 disabled:opacity-50">
                {submitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

const About = () => {
  const [showContact, setShowContact] = useState(false);
  const { hash } = useLocation();

  // /about#contact (used by the footer and CTAs) opens the contact form directly
  useEffect(() => {
    if (hash === '#contact') {
      setShowContact(true);
    }
  }, [hash]);

  return (
    <div>
      <PageHero slim title="About Us" crumb="About" image="/images/community/ministry-leadership-group.webp" />

      {/* ── Brief history ── */}
      <section className="bg-white pt-12 pb-10 md:pt-16 md:pb-12">
        <Reveal className="container-custom mx-auto max-w-3xl text-center">
          <h2 className="section-title">Our <Accent>history</Accent></h2>
          <p className="mt-5 text-[17px] leading-relaxed text-gray-600 md:text-lg">{FOUNDING_STORY}</p>
        </Reveal>
      </section>

      {/* ── The meaning of the name ── */}
      <section className="bg-cream pt-10 pb-16 md:pt-14 md:pb-24">
        <div className="container-custom">
          <Reveal className="mx-auto max-w-3xl text-center">
            <h2 className="section-title text-balance">The meaning of <Accent>Melchizedeck Beams</Accent></h2>
            <p className="mt-4 font-display text-xl text-primary md:text-2xl">Discipleship is our core mandate.</p>
          </Reveal>

          <div className="mt-10 grid gap-5 md:mt-14 md:grid-cols-3 md:gap-6">
            {REFORMATION_CALLING.map((c, i) => (
              <Reveal key={c.heading} delay={i * 100}
                className="flex flex-col rounded-2xl bg-white p-7 ring-1 ring-primary/10 transition-shadow duration-500 hover:shadow-lift md:p-8">
                <h3 className="font-display text-xl leading-snug text-primary-dark md:text-[1.35rem]">{c.heading}</h3>
                <p className="mt-4 leading-relaxed text-gray-600">{c.body}</p>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-5 rounded-2xl bg-primary-dark px-7 py-10 text-center md:mt-6 md:px-16 md:py-14">
            <h3 className="font-display text-lg text-secondary-light">Our main objective</h3>
            <p className="mx-auto mt-3 max-w-3xl font-display text-xl leading-snug text-white text-balance md:text-[1.75rem] md:leading-snug">{MAIN_OBJECTIVE}</p>
          </Reveal>
        </div>
      </section>

      {/* ── Vision, mission & values (shared with Home) ── */}
      <BrandPromise />

      {/* ── Three pillars ── */}
      <section className="bg-white pt-16 pb-10 md:pt-24 md:pb-14">
        <div className="container-custom">
          <Reveal className="mx-auto mb-14 max-w-2xl text-center">
            <h2 className="section-title">Three pillars of <Accent>our work</Accent></h2>
          </Reveal>
          <div className="grid gap-7 md:grid-cols-3">
            {POLICY_OF_ADMINISTRATION.map((p, i) => (
              <Reveal key={p.id} delay={i * 100}>
                <Link to={p.to} className="group flex h-full flex-col overflow-hidden rounded-2xl bg-cream transition-all duration-500 hover:-translate-y-1 hover:shadow-lift">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img src={pillarImages[p.id]} alt="" aria-hidden="true" loading="lazy" decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/70 to-transparent" aria-hidden="true" />
                    <p className="absolute bottom-4 left-6 font-display text-3xl text-secondary-light">{String(i + 1).padStart(2, '0')}</p>
                  </div>
                  <div className="flex flex-1 flex-col p-7">
                    <h3 className="font-display text-2xl text-primary-dark">{p.pillar.replace('-', ' ')}</h3>
                    <p className="mt-1 text-sm font-medium text-secondary-dark">{p.subtitle}</p>
                    <p className="mt-4 flex-1 leading-relaxed text-gray-600">{p.summary}</p>
                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                      Learn more
                      <svg className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Specialty groups & spiritual anchor ── */}
      <section className="bg-cream pt-10 pb-10 md:pt-14 md:pb-14">
        <div className="container-custom grid gap-5 md:grid-cols-2 md:gap-6">
          {[
            { title: SPECIALTY_GROUPS_VISION.title, text: SPECIALTY_GROUPS_VISION.statement, ref: SPECIALTY_GROUPS_VISION.scripture },
            { title: FOUNDATIONAL_LOVE.title, text: FOUNDATIONAL_LOVE.summary },
          ].map((b, i) => (
            <Reveal key={b.title} delay={i * 100}
              className={`flex flex-col rounded-2xl p-7 md:p-10 ${i === 0 ? 'bg-primary-dark text-white' : 'bg-white ring-1 ring-primary/10'}`}>
              <h2 className={`font-display text-2xl md:text-3xl ${i === 0 ? 'text-white' : 'text-primary-dark'}`}>{b.title}</h2>
              <p className={`mt-4 flex-1 text-lg leading-relaxed ${i === 0 ? 'text-white/80' : 'text-gray-600'}`}>{b.text}</p>
              {b.ref && <p className={`mt-6 font-display italic ${i === 0 ? 'text-secondary-light' : 'text-secondary-dark'}`}>{b.ref}</p>}
            </Reveal>
          ))}
        </div>
      </section>

      {showContact && <ContactModal onClose={() => setShowContact(false)} />}
    </div>
  );
};

export default About;
