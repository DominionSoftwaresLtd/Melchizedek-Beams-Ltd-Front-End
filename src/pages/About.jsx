import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import CommunityShowcase from '../components/common/CommunityShowcase';
import PageHero from '../components/common/PageHero';
import Reveal from '../components/common/Reveal';
import BrandPromise from '../components/home/BrandPromise';
import WhatsAppIcon from '../components/common/WhatsAppIcon';
import { MAIN_OBJECTIVE, POLICY_OF_ADMINISTRATION, GOVERNANCE_LEADERSHIP } from '../data/ministryIdentity';
import { EMAIL, PHONE_DISPLAY, PHONE_TEL, WHATSAPP_URL } from '../lib/contact';
import { API } from '../lib/api';

const faith = [
  { id: 1, title: 'The Holy Scriptures', content: 'We believe the Bible is the inspired, infallible Word of God — the supreme authority for all matters of faith and practice (2 Timothy 3:16-17).' },
  { id: 2, title: 'Salvation by Grace',  content: 'We believe that salvation is by grace alone through faith alone in Jesus Christ alone. It is a gift of God, not by works (Ephesians 2:8-9).' },
  { id: 3, title: 'The Trinity',         content: 'We believe in one God eternally existing in three persons: Father, Son and Holy Spirit, co-equal in nature, attributes and perfection.' },
  { id: 4, title: 'The Great Commission & Multiplication', content: 'We believe every believer is called to make disciples through multiplication — raising grounded leaders who serve as Ambassadors for Christ in evangelism, nurture, community building, and church planting (Matthew 28:18-20; 2 Corinthians 5:20).' },
  { id: 5, title: 'The Priesthood & Ephesians 4:16', content: 'We believe the Church is a royal and professional priesthood in the order of Melchizedek (1 Peter 2:9). In line with Ephesians 4:16, specialty groups help individuals find meaningful and relevant needs to fill and address, guiding laymen into responsible study of God\'s Word to walk in their gifts and spiritual anointing.' },
  { id: 6, title: 'The Second Coming',   content: 'We believe in the personal, visible return of Jesus Christ to establish His kingdom and judge the living and the dead (Acts 1:11; Revelation 19-20).' },
];

const calling = [
  { title: 'A royal priesthood', text: 'Because all believers are priests (1 Peter 2:9), we restore believers to serve God in the marketplace and every sphere of life.' },
  { title: 'Grounded in the Word', text: 'We close the gap in foundational values by guiding believers into responsible study of Scripture.' },
  { title: 'Gifts in action', text: 'We help people use their gifts in their spiritual anointing — in church, at work and in the community.' },
];

const pillarImages = {
  marketplace: '/images/community/marketplace-conference-session.webp',
  'church-planting': '/images/community/church-planting-leadership.webp',
  discipleship: '/images/community/discipleship-study-tables.webp',
};

const focus = [
  { title: 'Discipleship & Evangelism', text: 'Making disciples who make disciples, and planting supportive communities of faith.' },
  { title: 'Word Study & Marketplace', text: 'Equipping believers to study Scripture responsibly and serve with integrity at work.' },
  { title: 'Life Coaching & Skills', text: 'Walking with vulnerable individuals toward healthy, productive lives.' },
  { title: 'Community Development', text: 'Social and economic projects rooted in sustainability, collaboration and equality.' },
];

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
  const [openFaith, setOpenFaith]     = useState(1);
  const [showContact, setShowContact] = useState(false);
  const { hash } = useLocation();

  // /about#contact (used by the footer and CTAs) opens the contact form directly
  useEffect(() => {
    if (hash === '#contact') {
      setShowContact(true);
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [hash]);

  return (
    <div>
      <PageHero
        title={<>Rooted in the Word. <em className="font-medium italic text-secondary-light">Raised to serve.</em></>}
        crumb="About"
        image="/images/community/ministry-leadership-group.webp"
        lead="Melchizedeck Beams equips believers to live out their faith in every sphere of life."
      >
        <button type="button" onClick={() => setShowContact(true)} className="btn btn-primary btn-lg !rounded-lg">Get in Touch</button>
        <a href="#leadership" className="btn btn-lg !rounded-lg border border-white/40 text-white hover:bg-white hover:text-primary-dark">Meet Our Leadership</a>
      </PageHero>

      {/* ── Our story & calling ── */}
      <section className="bg-cream py-20 md:py-28">
        <div className="container-custom">
          <Reveal className="mx-auto max-w-3xl text-center">
            <h2 className="section-title text-balance">The meaning of <Accent>Melchizedeck Beams</Accent></h2>
            <p className="section-lead mx-auto mt-6">
              Discipleship is our core mandate. Our name recalls Melchizedek — king of righteousness and priest of God
              Most High (Genesis 14:18) — a picture of the royal priesthood every believer is called to.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
            {calling.map((c, i) => (
              <Reveal key={c.title} delay={i * 100} className="text-center">
                <p className="font-display text-4xl text-secondary">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="mt-4 font-display text-xl text-primary-dark">{c.title}</h3>
                <p className="mx-auto mt-3 max-w-xs leading-relaxed text-gray-600">{c.text}</p>
              </Reveal>
            ))}
          </div>

          <Reveal className="mx-auto mt-16 max-w-3xl border-t border-gray-200 pt-12 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-secondary-dark">Our objective</p>
            <p className="mt-4 font-display text-xl italic leading-snug text-primary md:text-2xl">&ldquo;{MAIN_OBJECTIVE}&rdquo;</p>
          </Reveal>
        </div>
      </section>

      {/* ── Vision, mission & values (shared with Home) ── */}
      <BrandPromise />

      {/* ── Three pillars ── */}
      <section className="bg-white py-20 md:py-28">
        <div className="container-custom">
          <Reveal className="mx-auto mb-14 max-w-2xl text-center">
            <h2 className="section-title">Three pillars of <Accent>our work</Accent></h2>
            <p className="mt-5 text-gray-600">Our ministry and operations rest on these foundations.</p>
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

      {/* ── Focus areas ── */}
      <section className="bg-cream py-20 md:py-28">
        <div className="container-custom grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <h2 className="section-title">Where we <Accent>serve</Accent></h2>
            <p className="mt-5 leading-relaxed text-gray-600">Four areas where our discipleship reaches people and communities.</p>
          </Reveal>
          <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:col-span-8">
            {focus.map((f, i) => (
              <Reveal key={f.title} delay={i * 80} className="border-t-2 border-secondary-light pt-6">
                <h3 className="font-display text-xl text-primary-dark">{f.title}</h3>
                <p className="mt-2 leading-relaxed text-gray-600">{f.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Gallery ── */}
      <CommunityShowcase limit={5} bgClass="bg-white" bento />

      {/* ── Statement of faith ── */}
      <section className="bg-cream py-20 md:py-28">
        <div className="container-custom max-w-3xl">
          <Reveal className="mb-12 text-center">
            <h2 className="section-title">What we <Accent>believe</Accent></h2>
          </Reveal>
          <div className="divide-y divide-gray-200 border-y border-gray-200">
            {faith.map((item) => {
              const open = openFaith === item.id;
              return (
                <div key={item.id}>
                  <button type="button" onClick={() => setOpenFaith(open ? null : item.id)} aria-expanded={open}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left">
                    <span className={`font-display text-lg md:text-xl transition-colors ${open ? 'text-secondary-dark' : 'text-primary-dark'}`}>{item.title}</span>
                    <span className={`relative h-8 w-8 shrink-0 rounded-full border transition-colors ${open ? 'border-secondary-light bg-secondary-light' : 'border-gray-300'}`} aria-hidden="true">
                      <span className="absolute left-1/2 top-1/2 h-px w-3 -translate-x-1/2 -translate-y-1/2 bg-primary-dark" />
                      <span className={`absolute left-1/2 top-1/2 h-3 w-px -translate-x-1/2 -translate-y-1/2 bg-primary-dark transition-transform duration-300 ${open ? 'scale-y-0' : ''}`} />
                    </span>
                  </button>
                  <div className={`grid transition-[grid-template-rows] duration-300 ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                    <div className="overflow-hidden">
                      <p className="pb-6 pr-12 leading-relaxed text-gray-600">{item.content}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Leadership ── */}
      <section id="leadership" className="scroll-mt-32 bg-white py-20 md:py-28">
        <div className="container-custom">
          <Reveal className="mx-auto mb-14 max-w-2xl text-center">
            <h2 className="section-title">Our <Accent>leadership</Accent></h2>
            <p className="mt-5 text-gray-600">Stewarding the vision, policy and projects of the ministry.</p>
          </Reveal>
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-5">
            {GOVERNANCE_LEADERSHIP.map((m, i) => (
              <Reveal key={m.role} delay={i * 80} className={i === GOVERNANCE_LEADERSHIP.length - 1 ? 'col-span-2 mx-auto w-1/2 sm:w-auto lg:col-span-1 lg:w-auto' : ''}>
                <article className="group h-full rounded-2xl border border-gray-100 bg-cream p-4 text-center sm:p-7 transition-all duration-500 hover:-translate-y-1 hover:border-secondary-light/50 hover:shadow-lift">
                  <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary-dark font-display text-base sm:h-20 sm:w-20 sm:text-xl text-white ring-4 ring-secondary-light/40 ring-offset-4 ring-offset-cream transition-all group-hover:ring-secondary-light">
                    {m.name.startsWith('Office') ? 'T' : m.name.split(' ').slice(0, 2).map((n) => n[0]).join('')}
                  </span>
                  <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-secondary-dark sm:mt-6 sm:text-xs">{m.role}</p>
                  <h3 className="mt-2 font-display text-base text-primary-dark sm:text-lg">{m.name}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-gray-600 sm:mt-3 sm:text-sm">{m.focus}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact ── */}
      <section id="contact" className="relative isolate scroll-mt-32 overflow-hidden bg-primary-dark py-20 text-white md:py-28">
        <div className="absolute -left-40 -top-40 -z-10 h-[480px] w-[480px] rounded-full bg-secondary-light/10 blur-3xl" aria-hidden="true" />
        <div className="container-custom">
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="section-title !text-white">Let&rsquo;s <em className="font-medium italic text-secondary-light">talk</em></h2>
            <p className="mt-5 text-white/70">Questions about the ministry, or ready to partner with us? We&rsquo;d love to hear from you.</p>
          </Reveal>

          <div className="mx-auto mt-12 grid max-w-5xl gap-4 md:grid-cols-3">
            {[
              { label: 'Email', value: EMAIL, href: `mailto:${EMAIL}` },
              { label: 'Phone / WhatsApp', value: PHONE_DISPLAY, href: PHONE_TEL },
              { label: 'Location', value: 'Nairobi, Kenya' },
            ].map((c) => {
              const inner = (
                <>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary-light">{c.label}</p>
                  <p className="mt-2 text-[15px] text-white">{c.value}</p>
                </>
              );
              const cls = 'block rounded-2xl border border-white/10 bg-white/[0.04] p-6 text-center transition-colors';
              return c.href
                ? <a key={c.label} href={c.href} className={`${cls} hover:border-secondary-light/40 hover:bg-white/[0.07]`}>{inner}</a>
                : <div key={c.label} className={cls}>{inner}</div>;
            })}
          </div>

          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <button type="button" onClick={() => setShowContact(true)} className="btn btn-primary btn-lg !rounded-lg">Send Us a Message</button>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"
              className="btn btn-lg !rounded-lg inline-flex items-center justify-center gap-2 bg-[#25D366] text-white hover:bg-[#1EBE5A]">
              <WhatsAppIcon className="h-5 w-5" /> Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {showContact && <ContactModal onClose={() => setShowContact(false)} />}
    </div>
  );
};

export default About;
