import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { answerQuestion, loadLive } from './knowledge';
import { WHATSAPP_URL } from '../../lib/contact';
import { LogoMark } from '../common/Logo';
import WhatsAppIcon from '../common/WhatsAppIcon';

/**
 * "Melchizedeck AI": the website assistant, bottom-right on every public page,
 * with the WhatsApp shortcut stacked above it. Answers come only from the site's own content
 * (see ./knowledge.js); no outside AI service is used.
 */
const HIDDEN_ON = ['/admin', '/dashboard', '/signin', '/forgot-password'];
const STORE = 'mb_assistant';
const SUGGESTIONS = [
  'What does Melchizedeck mean?',
  'What programmes do you offer?',
  'How can I join a specialty group?',
  'Any upcoming events?',
  'Where are you located?',
];

/* ── Tiny, safe markdown: paragraphs, "- " lists, **bold**, [links](/path) ── */
const inline = (text, onNavigate, keyBase) => {
  const out = [];
  const re = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  let m;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const k = `${keyBase}-${m.index}`;
    if (m[1]) out.push(<strong key={k} className="font-semibold text-primary-dark">{inline(m[1], onNavigate, k)}</strong>);
    else if (m[3].startsWith('/')) {
      out.push(<Link key={k} to={m[3]} onClick={onNavigate} className="font-medium text-secondary-dark underline decoration-secondary/40 underline-offset-2 hover:decoration-secondary">{m[2]}</Link>);
    } else if (/^https?:\/\//.test(m[3])) {
      out.push(<a key={k} href={m[3]} target="_blank" rel="noopener noreferrer" className="font-medium text-secondary-dark underline decoration-secondary/40 underline-offset-2 hover:decoration-secondary">{m[2]}</a>);
    } else out.push(m[2]);
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
};

const Rich = ({ text, onNavigate }) => {
  const blocks = text.trim().split(/\n{2,}/);
  return blocks.map((block, bi) => {
    const lines = block.split('\n').filter((l) => l.trim());
    const isList = lines.length && lines.every((l) => /^\s*([-*•]|\d+\.)\s+/.test(l));
    if (isList) {
      return (
        <ul key={bi} className="space-y-1.5">
          {lines.map((l, li) => (
            <li key={li} className="flex gap-2.5">
              <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-secondary" aria-hidden="true" />
              <span>{inline(l.replace(/^\s*([-*•]|\d+\.)\s+/, ''), onNavigate, `${bi}-${li}`)}</span>
            </li>
          ))}
        </ul>
      );
    }
    return <p key={bi}>{inline(lines.join(' ').replace(/^#+\s*/, ''), onNavigate, `${bi}`)}</p>;
  });
};

const Icon = ({ d, className = 'h-5 w-5' }) => (
  <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d={d} />
  </svg>
);

const loadHistory = () => {
  try { return JSON.parse(sessionStorage.getItem(STORE)) || []; } catch { return []; }
};

const Assistant = () => {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState(loadHistory);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const listRef = useRef(null);
  const panelRef = useRef(null);
  const inputRef = useRef(null);
  const runRef = useRef(0);

  useEffect(() => {
    try { sessionStorage.setItem(STORE, JSON.stringify(messages.filter((m) => !m.pending).slice(-30))); } catch { /* storage full or blocked */ }
  }, [messages]);

  // Keep the newest message in view.
  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, open]);

  useEffect(() => {
    if (!open) return undefined;
    const t = setTimeout(() => inputRef.current?.focus(), 120);
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    // A tap or click anywhere outside the chat closes it.
    const onOutside = (e) => { if (panelRef.current && !panelRef.current.contains(e.target)) setOpen(false); };
    window.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onOutside);
    return () => {
      clearTimeout(t);
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onOutside);
    };
  }, [open]);

  // Fetch news, events and library items once, when the chat is first opened.
  useEffect(() => { if (open) loadLive(); }, [open]);

  const ask = useCallback(async (question) => {
    const q = question.trim().slice(0, 500);
    if (!q || busy) return;
    setInput('');
    setMessages((prev) => [...prev, { role: 'user', content: q }, { role: 'assistant', content: '', pending: true }]);
    setBusy(true);
    const run = ++runRef.current;
    // A short, natural pause before the reply.
    const [reply] = await Promise.all([answerQuestion(q), new Promise((r) => setTimeout(r, 650))]);
    if (run !== runRef.current) return;  // conversation was reset meanwhile
    setMessages((prev) => {
      const next = [...prev];
      next[next.length - 1] = { role: 'assistant', content: reply.text, next: reply.next, miss: reply.miss };
      return next;
    });
    setBusy(false);
  }, [busy]);

  const reset = () => {
    runRef.current += 1;
    setMessages([]);
    setBusy(false);
    inputRef.current?.focus();
  };

  if (HIDDEN_ON.some((p) => pathname.startsWith(p))) return null;

  const closeOnNavigate = () => {
    if (window.matchMedia('(max-width: 639px)').matches) setOpen(false);
  };

  return (
    <>
      {/* ── Launchers ── */}
      <div className={`fixed bottom-5 right-5 z-30 flex flex-col items-end gap-3 transition-all duration-300 md:bottom-7 md:right-7 ${open ? 'pointer-events-none translate-y-3 opacity-0' : 'opacity-100'}`}>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
          title="Chat with us on WhatsApp"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_26px_-8px_rgba(37,211,102,0.6)] transition-colors duration-300 hover:bg-[#1EBE5A]"
        >
          <WhatsAppIcon className="h-6 w-6" />
        </a>
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-label="Ask Melchizedeck AI, our website assistant"
          className="flex items-center gap-2.5 rounded-full bg-white p-1.5 text-primary-dark shadow-[0_10px_30px_-10px_rgba(1,26,66,0.45)] ring-1 ring-primary/10 transition-shadow duration-300 hover:shadow-[0_14px_34px_-10px_rgba(1,26,66,0.55)] md:pr-5"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary-dark text-white">
            <Icon d="M8 10h8M8 14h5m-9 6l2.6-2.6A2 2 0 018 17h10a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v14z" className="h-[22px] w-[22px]" />
          </span>
          <span className="hidden text-[15px] font-medium md:block">Ask Melchizedeck AI</span>
        </button>
      </div>

      {/* ── Chat panel ── */}
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="false"
        aria-label="Melchizedeck AI, website assistant"
        className={`fixed bottom-4 right-3 z-50 flex h-[min(540px,calc(100dvh-9rem))] w-[calc(100vw-2.5rem)] max-w-[350px] origin-bottom-right flex-col overflow-hidden rounded-2xl bg-cream shadow-[0_24px_60px_-12px_rgba(1,26,66,0.5)] ring-1 ring-primary/15 transition-all duration-300 ease-out sm:bottom-6 sm:right-6 sm:h-[min(640px,calc(100vh-7rem))] sm:w-[400px] sm:max-w-none ${open ? 'visible translate-y-0 scale-100 opacity-100' : 'invisible translate-y-3 scale-95 opacity-0'}`}
      >
        {/* Header */}
        <div className="relative flex items-center gap-3 bg-primary-dark px-4 py-3.5 text-white">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full ring-1 ring-secondary/60">
            <LogoMark tone="light" small className="h-9 w-9" alt="" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-display text-lg leading-tight">Melchizedeck <span className="text-secondary-light">AI</span></p>
            <p className="truncate text-xs text-white/65">Ask about our ministry, programmes and events</p>
          </div>
          {messages.length > 0 && (
            <button type="button" onClick={reset} title="New conversation" aria-label="Start a new conversation"
              className="rounded-full p-2 text-white/70 transition-colors hover:bg-white/10 hover:text-white">
              <Icon d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" className="h-[18px] w-[18px]" />
            </button>
          )}
          <button type="button" onClick={() => setOpen(false)} aria-label="Close assistant"
            className="rounded-full p-2 text-white/70 transition-colors hover:bg-white/10 hover:text-white">
            <Icon d="M6 18L18 6M6 6l12 12" />
          </button>
          <span className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-secondary/60 to-transparent" aria-hidden="true" />
        </div>

        {/* Messages */}
        <div ref={listRef} className="flex-1 space-y-4 overflow-y-auto overscroll-contain px-4 py-5" aria-live="polite">
          {messages.length === 0 ? (
            <div>
              <div className="rounded-2xl rounded-tl-md bg-white p-4 text-[15px] leading-relaxed text-gray-700 ring-1 ring-primary/5">
                <p>Welcome. I'm <span className="font-display text-primary-dark">Melchizedeck <span className="text-secondary">AI</span></span>, here to help you learn about Melchizedeck Beams — our calling, programmes, events and how to get involved.</p>
              </div>
              <p className="mb-2.5 mt-6 text-xs font-medium uppercase tracking-[0.14em] text-gray-400">You could ask</p>
              <div className="flex flex-wrap gap-2">
                {SUGGESTIONS.map((s) => (
                  <button key={s} type="button" onClick={() => ask(s)}
                    className="rounded-full bg-white px-3.5 py-2 text-left text-sm text-primary ring-1 ring-primary/15 transition-colors hover:bg-primary hover:text-white">
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ) : messages.map((m, i) => (m.role === 'user' ? (
            <div key={i} className="flex justify-end">
              <p className="max-w-[85%] whitespace-pre-wrap break-words rounded-2xl rounded-tr-md bg-primary px-4 py-2.5 text-[15px] leading-relaxed text-white">{m.content}</p>
            </div>
          ) : (
            <div key={i} className={`max-w-[92%] space-y-3 break-words rounded-2xl rounded-tl-md px-4 py-3 text-[15px] leading-relaxed ring-1 ${m.miss ? 'bg-secondary/5 text-gray-700 ring-secondary/20' : 'bg-white text-gray-700 ring-primary/5'}`}>
              {m.pending ? (
                <span className="flex items-center gap-1.5 py-1.5" aria-label="Melchizedeck AI is typing">
                  {[0, 150, 300].map((d) => (
                    <span key={d} className="h-2 w-2 animate-bounce rounded-full bg-secondary/70" style={{ animationDelay: `${d}ms` }} />
                  ))}
                </span>
              ) : <Rich text={m.content} onNavigate={closeOnNavigate} />}
              {m.miss && (
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-3.5 py-1.5 text-sm font-medium text-white hover:bg-[#1EBE5A]">
                  <WhatsAppIcon className="h-4 w-4" /> WhatsApp us
                </a>
              )}
            </div>
          )))}
          {/* Follow-up suggestions under the latest answer */}
          {!busy && messages.at(-1)?.next?.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-1">
              {messages.at(-1).next.map((s) => (
                <button key={s} type="button" onClick={() => ask(s)}
                  className="rounded-full bg-white px-3 py-1.5 text-left text-[13px] text-primary ring-1 ring-primary/15 transition-colors hover:bg-primary hover:text-white">
                  {s}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Composer */}
        <form
          onSubmit={(e) => { e.preventDefault(); ask(input); }}
          className="border-t border-primary/10 bg-white px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3"
        >
          <div className="flex items-end gap-2 rounded-xl bg-cream px-2 py-1.5 ring-1 ring-primary/10 focus-within:ring-secondary/60">
            <textarea
              ref={inputRef}
              rows={1}
              value={input}
              maxLength={1000}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); ask(input); } }}
              placeholder="Type your question…"
              aria-label="Your question"
              className="max-h-28 min-h-[40px] flex-1 resize-none bg-transparent px-2 py-2 text-[15px] text-gray-800 placeholder:text-gray-400 !border-0 !shadow-none !outline-none !ring-0"
            />
            <button type="submit" disabled={busy || !input.trim()} aria-label="Send"
              className="mb-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary-dark text-white transition-colors hover:bg-primary disabled:bg-primary/25">
              <Icon d="M5 12h14M13 6l6 6-6 6" className="h-[18px] w-[18px]" />
            </button>
          </div>
          <p className="mt-2 text-center text-[11px] text-gray-400">
            Answers come from this website. For anything else, <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="underline hover:text-primary">WhatsApp us</a>.
          </p>
        </form>
      </div>
    </>
  );
};

export default Assistant;
