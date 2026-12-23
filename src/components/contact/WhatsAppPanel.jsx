import { useState } from 'react';
import Reveal from '../common/Reveal';
import WhatsAppIcon from '../common/WhatsAppIcon';
import { PHONE_DISPLAY, whatsappWith } from '../../lib/contact';

const GREEN = '#25D366';

const TOPICS = [
  { label: 'Join a programme',  text: 'Hello Melchizedeck Beams, I would like to join one of your programmes. Could you share the details?' },
  { label: 'Partner with us',   text: 'Hello Melchizedeck Beams, I am interested in partnering with your ministry. Who can I speak to?' },
  { label: 'Prayer request',    text: 'Hello Melchizedeck Beams, I would like to share a prayer request.' },
  { label: 'Invite a speaker',  text: 'Hello Melchizedeck Beams, we would like to invite your team to minister at our church/event.' },
];

const Tick = () => (
  <svg viewBox="0 0 16 11" className="ml-1 inline h-2.5 w-3.5 text-[#53BDEB]" fill="currentColor" aria-hidden="true">
    <path d="M11.07.65 10.4 0 4.6 5.8 2.06 3.26l-.66.66L4.6 7.12zM15.07.65 14.4 0 8.6 5.8l-.8-.8-.66.66 1.46 1.46z" />
  </svg>
);

/** "Chat with us" band: a live WhatsApp-style phone that composes a real message. */
const WhatsAppPanel = () => {
  const [draft, setDraft] = useState('');

  const open = (text) => window.open(whatsappWith(text), '_blank', 'noopener,noreferrer');
  const send = (e) => {
    e.preventDefault();
    if (draft.trim()) open(draft.trim());
  };

  return (
    <section id="whatsapp" className="relative isolate overflow-hidden bg-primary-dark pt-10 pb-14 text-white md:pt-14 md:pb-20">
      {/* Soft green glow + faint chat-pattern dots */}
      <div className="absolute -right-40 top-1/2 -z-10 h-[34rem] w-[34rem] -translate-y-1/2 rounded-full bg-[#25D366]/20 blur-3xl" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 opacity-[0.06] [background-image:radial-gradient(circle,#fff_1px,transparent_1px)] [background-size:22px_22px]" aria-hidden="true" />

      <div className="container-custom grid items-center gap-14 lg:grid-cols-2">
        {/* ── Copy ── */}
        <Reveal>
          <h2 className="font-display text-3xl font-semibold leading-tight text-white text-balance md:text-[2.6rem]">
            Prefer to chat? <span className="italic text-secondary-light">Talk to us on WhatsApp.</span>
          </h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/70">
            Send us a message straight from your phone and keep the whole conversation in one place: quick
            questions, voice notes, documents or photos.
          </p>

          <ul className="mt-8 space-y-3 text-[15px] text-white/80">
            {['A real person from our team replies, not a bot', 'Share voice notes, photos and documents', 'Your conversation stays private between you and us'].map((t) => (
              <li key={t} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#25D366]/15 text-[#5BE38F]">
                  <svg className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                </span>
                {t}
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href={whatsappWith('Hello Melchizedeck Beams, I would like to know more about your ministry.')}
              target="_blank" rel="noopener noreferrer"
              className="btn btn-lg text-white shadow-[0_12px_34px_-10px_rgba(37,211,102,0.75)] hover:-translate-y-0.5"
              style={{ backgroundColor: GREEN }}
            >
              <WhatsAppIcon className="h-5 w-5" /> Start a chat
            </a>
            <span className="text-sm text-white/55">or save our number: <span className="font-semibold text-white/85">{PHONE_DISPLAY}</span></span>
          </div>
        </Reveal>

        {/* ── Phone ── */}
        <Reveal delay={120} className="mx-auto w-full max-w-[22rem]">
          <div className="relative rounded-[2.6rem] bg-gradient-to-b from-[#2a3a55] to-[#0c1730] p-2.5 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)] ring-1 ring-white/10 transition-transform duration-500 hover:-rotate-1 lg:rotate-2">
            <div className="overflow-hidden rounded-[2.1rem] bg-[#0B141A]">
              {/* Chat header */}
              <div className="flex items-center gap-3 bg-[#1F2C34] px-4 pb-3 pt-6">
                <img src="/brand/logo-dark-96.webp" alt="" className="h-10 w-10 rounded-full bg-white p-1" />
                <div className="min-w-0 leading-tight">
                  <p className="flex items-center gap-1 truncate text-[15px] font-semibold text-white">
                    Melchizedeck Beams
                    <svg className="h-3.5 w-3.5 shrink-0" viewBox="0 0 24 24" fill={GREEN} aria-label="Business account"><path d="M12 1l2.6 2.3 3.4-.5.9 3.3 3.1 1.6-1.2 3.3 1.2 3.3-3.1 1.6-.9 3.3-3.4-.5L12 23l-2.6-2.3-3.4.5-.9-3.3-3.1-1.6L3.2 13 2 9.7l3.1-1.6.9-3.3 3.4.5z" /><path d="M10.5 15.5l-3-3 1.4-1.4 1.6 1.6 4.6-4.6 1.4 1.4z" fill="#0B141A" /></svg>
                  </p>
                  <p className="text-xs text-white/55">Business account</p>
                </div>
              </div>

              {/* Messages */}
              <div className="space-y-2.5 px-3 py-4 [background-image:radial-gradient(rgba(255,255,255,0.035)_1px,transparent_1px)] [background-size:14px_14px]">
                <p className="mx-auto w-fit rounded-md bg-[#182229] px-2.5 py-1 text-[11px] text-white/50">Today</p>

                <div className="max-w-[85%] rounded-lg rounded-tl-none bg-[#202C33] px-3 py-2 text-[13.5px] leading-snug text-white/90 shadow">
                  Shalom! 👋 Welcome to Melchizedeck Beams.
                  <span className="ml-2 align-bottom text-[10px] text-white/40">now</span>
                </div>
                <div className="max-w-[85%] rounded-lg bg-[#202C33] px-3 py-2 text-[13.5px] leading-snug text-white/90 shadow">
                  How can we serve you today? Pick a topic or type below.
                </div>

                {/* Quick topics */}
                <div className="flex flex-wrap justify-end gap-1.5 pt-1">
                  {TOPICS.map(({ label, text }) => (
                    <a key={label} href={whatsappWith(text)} target="_blank" rel="noopener noreferrer"
                      className="rounded-full border border-[#25D366]/40 bg-[#005C4B]/40 px-3 py-1.5 text-[12.5px] font-medium text-[#7BEBA6] transition-colors hover:bg-[#005C4B] hover:text-white">
                      {label}
                    </a>
                  ))}
                </div>

                {draft.trim() ? (
                  <div className="ml-auto max-w-[85%] break-words rounded-lg rounded-tr-none bg-[#005C4B] px-3 py-2 text-[13.5px] leading-snug text-white shadow">
                    {draft}
                    <span className="ml-2 whitespace-nowrap align-bottom text-[10px] text-white/50">now<Tick /></span>
                  </div>
                ) : (
                  <div className="flex w-fit items-center gap-1 rounded-lg bg-[#202C33] px-3.5 py-3" aria-hidden="true">
                    {[0, 150, 300].map((d) => (
                      <span key={d} className="h-1.5 w-1.5 animate-bounce rounded-full bg-white/50" style={{ animationDelay: `${d}ms` }} />
                    ))}
                  </div>
                )}
              </div>

              {/* Composer */}
              <form onSubmit={send} className="flex items-center gap-2 bg-[#0B141A] px-2.5 pb-5 pt-1">
                <label htmlFor="wa-draft" className="sr-only">Type a WhatsApp message</label>
                <input
                  id="wa-draft"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  maxLength={600}
                  placeholder="Type a message"
                  className="min-w-0 flex-1 rounded-full bg-[#202C33] px-4 py-2.5 text-[14px] text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-[#25D366]/50"
                />
                <button type="submit" disabled={!draft.trim()} aria-label="Send on WhatsApp"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white transition-transform enabled:hover:scale-105 disabled:opacity-50"
                  style={{ backgroundColor: GREEN }}>
                  <svg className="h-4 w-4 translate-x-px" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M2 21l21-9L2 3v7l15 2-15 2z" /></svg>
                </button>
              </form>
            </div>
          </div>
          <p className="mt-4 text-center text-xs text-white/45">Typing here opens WhatsApp with your message ready to send.</p>
        </Reveal>
      </div>
    </section>
  );
};

export default WhatsAppPanel;
