import { useState, useEffect, useRef } from 'react';
import { BOOKS, TRANSLATIONS } from '../../data/bible';
import { Icon } from '../common/Lightbox';

const API = 'https://bible-api.com';
const STORE = 'mb_bible';
const cache = new Map();

const load = () => {
  try { return JSON.parse(localStorage.getItem(STORE)) || {}; } catch { return {}; }
};

const fetchChapter = async (bookIndex, chapter, translation) => {
  const ref = `${BOOKS[bookIndex].name} ${chapter}`;
  const key = `${translation}|${ref}`;
  if (cache.has(key)) return cache.get(key);
  const res = await fetch(`${API}/${encodeURIComponent(ref)}?translation=${translation}`);
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.verses?.length) throw new Error('not found');
  cache.set(key, data);
  return data;
};

/* ── Reference parsing: "john 3:16", "1 cor 13", "ps 23:1-4", "genesis" ── */
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
const ALIASES = { psalm: 18, ps: 18, song: 21, songs: 21, canticles: 21, jn: 42, mt: 39, mk: 40, lk: 41, rom: 44, rev: 65, phil: 49, philem: 56 };

/** Books whose name starts with what was typed (best match first). */
const matchBooks = (text) => {
  const q = norm(text);
  if (!q) return BOOKS.map((_, i) => i);
  const hits = [];
  if (ALIASES[q] !== undefined) hits.push(ALIASES[q]);
  BOOKS.forEach((b, i) => { if (norm(b.name).startsWith(q) && !hits.includes(i)) hits.push(i); });
  BOOKS.forEach((b, i) => { if (!hits.includes(i) && norm(b.name).includes(q) && q.length > 2) hits.push(i); });
  return hits;
};

/** "John 3:16-18" → { book, chapter, from, to }; "John" → { book }; null if no book matches. */
const parseRef = (text) => {
  const t = text.trim();
  const m = t.match(/^(.*?[a-z].*?)\s*(\d+)(?:\s*[:.]\s*(\d+)(?:\s*[-–]\s*(\d+))?)?$/i);
  const [bookText, ch, v1, v2] = m ? [m[1], +m[2], m[3] && +m[3], m[4] && +m[4]] : [t];
  const book = matchBooks(bookText)[0];
  if (book === undefined || !norm(bookText)) return null;
  if (!ch) return { book };
  // One-chapter books (Jude 5, Philemon 4) are cited by verse alone.
  if (BOOKS[book].chapters === 1 && !v1 && ch > 1) return { book, chapter: 1, from: ch, to: ch };
  if (ch < 1 || ch > BOOKS[book].chapters) return null;
  return { book, chapter: ch, from: v1 || null, to: v2 && v2 >= v1 ? v2 : v1 || null };
};

const label = (r) => `${BOOKS[r.book].name}${r.chapter ? ` ${r.chapter}` : ''}${r.from ? `:${r.from}${r.to && r.to !== r.from ? `–${r.to}` : ''}` : ''}`;

const NumberGrid = ({ count, current, onPick }) => (
  <div className="grid grid-cols-6 gap-1.5 sm:grid-cols-10">
    {Array.from({ length: count }, (_, i) => i + 1).map((n) => (
      <button key={n} type="button" onClick={() => onPick(n)}
        className={`h-10 rounded-lg text-sm font-semibold transition-colors ${n === current ? 'bg-primary-dark text-white' : 'bg-cream text-primary-dark hover:bg-secondary-light/30'}`}>
        {n}
      </button>
    ))}
  </div>
);

const barBtn = 'flex h-11 items-center justify-center rounded-lg border border-primary/15 bg-white text-primary-dark transition-colors hover:border-primary/40 disabled:opacity-40';

/* Read any chapter of the Bible right on the page; find any book, chapter or verse. */
const BibleReader = () => {
  const saved = load();
  const [book, setBook]               = useState(saved.book ?? 42);   // John
  const [chapter, setChapter]         = useState(saved.chapter ?? 1);
  const [translation, setTranslation] = useState(saved.translation ?? 'kjv');
  const [size, setSize]               = useState(saved.size ?? 1);
  const [mark, setMark]               = useState(null);        // { from, to } verses to highlight
  const [passage, setPassage]         = useState(null);
  const [loading, setLoading]         = useState(true);
  const [error, setError]             = useState(false);
  const [attempt, setAttempt]         = useState(0);

  // Finder panel: step = 'book' | 'chapter' | 'verse'
  const [panel, setPanel]   = useState(null);
  const [pick, setPick]     = useState({ book: saved.book ?? 42, chapter: null });
  const [query, setQuery]   = useState('');
  const [pickVerses, setPickVerses] = useState(null);           // verse count for the picked chapter

  const topRef   = useRef(null);
  const finderRef = useRef(null);
  const inputRef = useRef(null);

  /* Load the chapter being read */
  useEffect(() => {
    let live = true;
    setLoading(true);
    setError(false);
    fetchChapter(book, chapter, translation)
      .then((d) => { if (live) setPassage(d); })
      .catch(() => { if (live) setError(true); })
      .finally(() => { if (live) setLoading(false); });
    return () => { live = false; };
  }, [book, chapter, translation, attempt]);

  useEffect(() => {
    localStorage.setItem(STORE, JSON.stringify({ book, chapter, translation, size }));
  }, [book, chapter, translation, size]);

  /* Bring a searched verse into view once its chapter has loaded */
  useEffect(() => {
    if (loading || !mark) return;
    const t = setTimeout(() => document.getElementById(`v-${mark.from}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 60);
    return () => clearTimeout(t);
  }, [loading, mark, passage]);

  /* Verse numbers for the verse step come from the chapter text itself */
  useEffect(() => {
    if (panel !== 'verse' || !pick.chapter) return;
    let live = true;
    setPickVerses(null);
    fetchChapter(pick.book, pick.chapter, translation)
      .then((d) => { if (live) setPickVerses(d.verses.length); })
      .catch(() => { if (live) setPickVerses(0); });
    return () => { live = false; };
  }, [panel, pick, translation]);

  /* Close the finder on outside click or Esc */
  useEffect(() => {
    if (!panel) return;
    const onDown = (e) => { if (finderRef.current && !finderRef.current.contains(e.target)) setPanel(null); };
    const onKey = (e) => { if (e.key === 'Escape') setPanel(null); };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('mousedown', onDown); document.removeEventListener('keydown', onKey); };
  }, [panel]);

  const open = (b, c, from = null, to = null) => {
    setBook(b);
    setChapter(c);
    setMark(from ? { from, to: to || from } : null);
    setPanel(null);
    setQuery('');
    inputRef.current?.blur();
    // Back to the top of the text when moving to a new chapter from further down.
    if (!from && topRef.current && topRef.current.getBoundingClientRect().top < 0) {
      topRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };
  const prev = () => (chapter > 1 ? open(book, chapter - 1) : book > 0 && open(book - 1, BOOKS[book - 1].chapters));
  const next = () => (chapter < BOOKS[book].chapters ? open(book, chapter + 1) : book < BOOKS.length - 1 && open(book + 1, 1));
  const atStart = book === 0 && chapter === 1;
  const atEnd = book === BOOKS.length - 1 && chapter === BOOKS[book].chapters;

  const chooseBook = (b) => {
    if (BOOKS[b].chapters === 1) { setPick({ book: b, chapter: 1 }); setPanel('verse'); }
    else { setPick({ book: b, chapter: null }); setPanel('chapter'); }
    setQuery('');
  };
  const chooseChapter = (c) => { setPick((p) => ({ ...p, chapter: c })); setPanel('verse'); };

  const parsed = query.trim() ? parseRef(query) : null;
  const bookHits = matchBooks(query.replace(/\s*\d+(\s*[:.].*)?$/, '').trim() || query);

  const submit = (e) => {
    e.preventDefault();
    if (parsed?.chapter) return open(parsed.book, parsed.chapter, parsed.from, parsed.to);
    if (parsed) return chooseBook(parsed.book);
    if (bookHits.length && query.trim()) chooseBook(bookHits[0]);
  };

  const textSize = ['text-[17px] leading-8', 'text-lg leading-[2.1rem] md:text-[19px] md:leading-[2.2rem]', 'text-xl leading-[2.4rem] md:text-[22px] md:leading-[2.6rem]'][size];
  const inMark = (n) => mark && n >= mark.from && n <= mark.to;

  return (
    <div ref={topRef} className="scroll-mt-28 rounded-2xl bg-white shadow-lift ring-1 ring-primary/10 lg:scroll-mt-32">
      {/* ── Sticky control bar ── */}
      <div ref={finderRef} className="sticky top-[108px] z-20 rounded-t-2xl border-b border-primary/10 bg-white/95 p-3 backdrop-blur md:p-4 lg:top-[120px]">
        <div className="flex flex-wrap items-center gap-2 md:flex-nowrap">
          {/* Previous / current reference / next */}
          <div className="flex w-full items-center gap-2 md:w-auto">
            <button type="button" onClick={prev} disabled={atStart} aria-label="Previous chapter" className={`${barBtn} w-11 shrink-0`}>
              <Icon d="M15 19l-7-7 7-7" className="h-4 w-4" />
            </button>
            <button type="button" onClick={() => { setPick({ book, chapter }); setPanel(panel === 'chapter' ? null : 'chapter'); }}
              aria-expanded={!!panel} aria-label="Choose book and chapter"
              className={`${barBtn} min-w-0 flex-1 gap-2 px-4 font-display text-lg md:w-48 md:flex-none`}>
              <span className="truncate">{BOOKS[book].name} {chapter}</span>
              <Icon d="M19 9l-7 7-7-7" className="h-4 w-4 shrink-0 text-secondary-dark" />
            </button>
            <button type="button" onClick={next} disabled={atEnd} aria-label="Next chapter" className={`${barBtn} w-11 shrink-0`}>
              <Icon d="M9 5l7 7-7 7" className="h-4 w-4" />
            </button>
          </div>

          {/* Search */}
          <form onSubmit={submit} className="relative min-w-0 flex-1" role="search">
            <Icon d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input ref={inputRef} value={query}
              onChange={(e) => { setQuery(e.target.value); setPanel('book'); }}
              onFocus={() => setPanel('book')}
              placeholder="Search, e.g. John 3:16"
              aria-label="Search the Bible"
              className="h-11 w-full rounded-lg border border-primary/15 bg-cream/60 pl-9 pr-3 text-[15px] text-primary-dark placeholder:text-gray-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-secondary/40" />
          </form>

          <select aria-label="Translation" value={translation} onChange={(e) => setTranslation(e.target.value)}
            title={TRANSLATIONS.find((t) => t.id === translation)?.name}
            className="h-11 shrink-0 rounded-lg border border-primary/15 bg-white px-2.5 text-sm font-semibold text-primary-dark focus:outline-none focus:ring-2 focus:ring-secondary/40">
            {TRANSLATIONS.map((t) => <option key={t.id} value={t.id}>{t.id.toUpperCase()}</option>)}
          </select>

          <button type="button" onClick={() => setSize((s) => (s + 1) % 3)} aria-label="Change text size"
            className={`${barBtn} w-11 shrink-0 font-display`}>
            <span className="text-sm">A</span><span className="text-lg">A</span>
          </button>
        </div>

        {/* ── Finder panel ── */}
        {panel && (
          <div className="absolute inset-x-3 top-full z-30 mt-2 max-h-[min(70vh,34rem)] overflow-y-auto rounded-xl bg-white p-4 shadow-2xl ring-1 ring-primary/10 md:inset-x-4 md:p-5">
            {/* Steps */}
            <div className="mb-4 flex items-center gap-0.5 text-[13px] sm:gap-1 sm:text-sm">
              {[
                ['book', 'Book', BOOKS[pick.book]?.name],
                ['chapter', 'Chapter', pick.chapter && `Ch. ${pick.chapter}`],
                ['verse', 'Verse', null],
              ].map(([id, name, value], i) => (
                <span key={id} className="flex items-center gap-1">
                  {i > 0 && <Icon d="M9 5l7 7-7 7" className="h-3.5 w-3.5 text-gray-300" />}
                  <button type="button" disabled={(id === 'chapter' && pick.book == null) || (id === 'verse' && !pick.chapter)}
                    onClick={() => setPanel(id)}
                    className={`max-w-[9rem] truncate whitespace-nowrap rounded-full px-3 py-1.5 font-semibold transition-colors disabled:text-gray-300 ${panel === id ? 'bg-primary-dark text-white' : 'text-primary hover:bg-cream'}`}>
                    {value && panel !== id ? value : name}
                  </button>
                </span>
              ))}
              <button type="button" onClick={() => setPanel(null)} aria-label="Close" className="ml-auto rounded-full p-1.5 text-gray-400 hover:bg-cream hover:text-primary">
                <Icon d="M6 18L18 6M6 6l12 12" className="h-4 w-4" />
              </button>
            </div>

            {panel === 'book' && (
              <>
                {parsed?.chapter && (
                  <button type="button" onClick={() => open(parsed.book, parsed.chapter, parsed.from, parsed.to)}
                    className="mb-4 flex w-full items-center justify-between rounded-lg bg-primary-dark px-4 py-3 text-left text-white transition-colors hover:bg-primary">
                    <span><span className="text-white/60">Go to </span><span className="font-display text-lg">{label(parsed)}</span></span>
                    <span className="text-xs text-white/60">Enter ↵</span>
                  </button>
                )}
                {bookHits.length ? ['Old', 'New'].map((t) => {
                  const list = bookHits.filter((i) => BOOKS[i].testament === t);
                  return list.length > 0 && (
                    <div key={t} className="mb-4 last:mb-0">
                      <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-400">{t} Testament</p>
                      <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4 lg:grid-cols-5">
                        {list.map((i) => (
                          <button key={i} type="button" onClick={() => chooseBook(i)}
                            className={`truncate rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors ${i === book ? 'bg-secondary-light/25 text-primary-dark' : 'text-primary-dark hover:bg-cream'}`}>
                            {BOOKS[i].name}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                }) : <p className="py-6 text-center text-sm text-gray-500">No book matches &ldquo;{query}&rdquo;.</p>}
              </>
            )}

            {panel === 'chapter' && pick.book != null && (
              <>
                <p className="mb-3 font-display text-xl text-primary-dark">{BOOKS[pick.book].name}</p>
                <NumberGrid count={BOOKS[pick.book].chapters} current={pick.book === book ? chapter : null} onPick={chooseChapter} />
              </>
            )}

            {panel === 'verse' && pick.chapter && (
              <>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                  <p className="font-display text-xl text-primary-dark">{BOOKS[pick.book].name} {pick.chapter}</p>
                  <button type="button" onClick={() => open(pick.book, pick.chapter)}
                    className="rounded-lg bg-primary-dark px-4 py-2 text-sm font-semibold text-white hover:bg-primary">
                    Read whole chapter
                  </button>
                </div>
                {pickVerses === null
                  ? <div className="py-8 text-center"><div className="mx-auto h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent" /></div>
                  : pickVerses === 0
                    ? <p className="py-6 text-center text-sm text-gray-500">Couldn&rsquo;t load the verses. Please try again.</p>
                    : <NumberGrid count={pickVerses} current={null} onPick={(v) => open(pick.book, pick.chapter, v)} />}
              </>
            )}
          </div>
        )}
      </div>

      {/* ── Reading area ── */}
      <div className="px-5 py-8 sm:px-10 md:px-16 md:py-12">
        <div className="mx-auto max-w-2xl">
          <h3 className="font-display text-3xl text-primary-dark md:text-4xl">
            {BOOKS[book].name} {chapter}
            {mark && <span className="text-secondary-dark">:{mark.from}{mark.to !== mark.from && `–${mark.to}`}</span>}
          </h3>
          <p className="mt-1 text-sm text-gray-500">{TRANSLATIONS.find((t) => t.id === translation)?.name}</p>
          <span className="mt-5 block h-[3px] w-12 bg-secondary-light" aria-hidden="true" />

          <div className={`mt-6 min-h-[16rem] font-display text-primary-dark/90 ${textSize}`} aria-live="polite">
            {loading ? (
              <div className="space-y-4 pt-2" aria-label="Loading">
                {[100, 94, 98, 88, 96, 70].map((w, i) => <div key={i} className="h-4 animate-pulse rounded bg-gray-100" style={{ width: `${w}%` }} />)}
              </div>
            ) : error ? (
              <div className="font-sans text-base text-gray-600">
                <p>The Bible could not be loaded. Please check your connection.</p>
                <button type="button" onClick={() => setAttempt((n) => n + 1)} className="mt-3 font-semibold text-primary underline">Try again</button>
              </div>
            ) : (
              <p>
                {passage.verses.map((v) => (
                  <span key={v.verse} id={`v-${v.verse}`}
                    className={`rounded transition-colors duration-700 ${inMark(v.verse) ? 'bg-secondary-light/30 box-decoration-clone px-0.5' : ''}`}>
                    <sup className="mr-1 font-sans text-[0.6em] font-semibold text-secondary-dark">{v.verse}</sup>
                    {v.text.replace(/\s+/g, ' ').trim()}{' '}
                  </span>
                ))}
              </p>
            )}
          </div>

          {/* End of chapter */}
          {!loading && !error && (
            <div className="mt-10 flex items-center justify-between gap-3 border-t border-gray-100 pt-5">
              <button type="button" onClick={prev} disabled={atStart}
                className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-primary transition-colors hover:bg-cream disabled:invisible">
                <Icon d="M15 19l-7-7 7-7" className="h-4 w-4" />
                {chapter > 1 ? `${BOOKS[book].name} ${chapter - 1}` : !atStart && `${BOOKS[book - 1].name} ${BOOKS[book - 1].chapters}`}
              </button>
              <button type="button" onClick={next} disabled={atEnd}
                className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-primary transition-colors hover:bg-cream disabled:invisible">
                {chapter < BOOKS[book].chapters ? `${BOOKS[book].name} ${chapter + 1}` : !atEnd && `${BOOKS[book + 1].name} 1`}
                <Icon d="M9 5l7 7-7 7" className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BibleReader;
