// Melchizedeck's answers: built only from this website's own content.
// No AI service is used. A question is matched to the closest topic below by its words;
// news, events and library items are read live from the site's public lists.
import {
  VISION, MISSION, MAIN_OBJECTIVE, CORE_VALUES, POLICY_OF_ADMINISTRATION,
  REFORMATION_CALLING, SPECIALTY_GROUPS_VISION, FOUNDATIONAL_LOVE, FOUNDING_STORY,
} from '../../data/ministryIdentity';
import { PHONE_DISPLAY, EMAIL, WHATSAPP_URL } from '../../lib/contact';
import { API } from '../../lib/api';

const pillar = (id) => POLICY_OF_ADMINISTRATION.find((p) => p.id === id);
const bullets = (items) => items.map((i) => `- ${i}`).join('\n');
const CONTACT_LINE = `You can reach the team on [WhatsApp](${WHATSAPP_URL}) or by phone at **${PHONE_DISPLAY}**, or email **${EMAIL}**.`;

const pillarAnswer = (id, intro) => {
  const p = pillar(id);
  return `${intro}\n\n${p.summary}\n\n${bullets(p.points)}\n\nRead more on the [${p.pillar.replace('-', ' ')} section](${p.to}).`;
};

/* Each topic: keys (words or short phrases a visitor might use), the answer, and follow-up suggestions. */
const TOPICS = [
  {
    id: 'greeting',
    keys: ['hi', 'hello', 'hey', 'greetings', 'good morning', 'good afternoon', 'good evening', 'habari', 'shalom', 'niaje', 'mambo'],
    weak: true,
    answer: () => "Hello, and welcome! I'm Melchizedeck AI. Ask me about our ministry, the meaning of our name, our programmes, events, or how to get in touch.",
    next: ['What does Melchizedeck mean?', 'What programmes do you offer?'],
  },
  {
    id: 'thanks',
    keys: ['thanks', 'thank you', 'asante', 'appreciate', 'bless you', 'god bless'],
    weak: true,
    answer: () => 'You are most welcome. God bless you! Is there anything else you would like to know?',
    next: ['Any upcoming events?', 'How can I join a specialty group?'],
  },
  {
    id: 'about',
    keys: ['who are you', 'about us', 'about the ministry', 'ministry', 'organisation', 'organization', 'church', 'what is melchizedeck beams', 'what do you do', 'who is melchizedeck beams'],
    answer: () => `**Melchizedeck Beams** is a Christian discipleship ministry based in Kisii, Kenya. **Discipleship is our core mandate.**\n\nOur vision: ${VISION}\n\nWe serve through three pillars: discipleship, church planting and the marketplace, alongside evangelism, life coaching and community development. Learn more on our [About page](/about).`,
    next: ['What does Melchizedeck mean?', 'What programmes do you offer?'],
  },
  {
    id: 'history',
    keys: ['history', 'our history', 'story', 'our story', 'founded', 'founding', 'founder', 'began', 'begin', 'start', 'started', 'origin', 'beginning', 'background', 'mercy', 'hope', 'mercy love and hope', 'entrepreneurship', 'entrepreneur', 'entrepreneurs', 'profitable', 'faith based communities', 'social impact'],
    answer: () => `${FOUNDING_STORY}\n\nRead more on our [About page](/about).`,
    next: ['What does Melchizedeck mean?', 'What programmes do you offer?'],
  },
  {
    id: 'meaning',
    keys: ['meaning', 'mean', 'name', 'who was melchizedek', 'who is melchizedek', 'king', 'priest', 'priesthood', 'righteousness', 'genesis', 'why the name', 'order of melchizedek', 'laymen', 'layman', 'study the word', 'word study', 'royal priesthood'],
    answer: () => `${REFORMATION_CALLING[0].body}\n\n${REFORMATION_CALLING[1].body}\n\nRead the full story on our [About page](/about).`,
    next: ['What is your vision?', 'Tell me about the marketplace programme'],
  },
  {
    id: 'vision',
    keys: ['vision', 'dream', 'future'],
    answer: () => `**Our vision:** ${VISION}`,
    next: ['What is your mission?', 'What are your core values?'],
  },
  {
    id: 'mission',
    keys: ['mission', 'mandate', 'calling'],
    answer: () => `**Our mission:** ${MISSION}\n\nDiscipleship is our core mandate.`,
    next: ['What is your main objective?', 'What are your core values?'],
  },
  {
    id: 'objective',
    keys: ['objective', 'aim', 'goal', 'purpose', 'why do you exist'],
    answer: () => `**Our main objective:** ${MAIN_OBJECTIVE}`,
    next: ['What is your vision?', 'Community development'],
  },
  {
    id: 'values',
    keys: ['values', 'core values', 'value', 'believe', 'beliefs', 'principles', 'sustainability', 'collaboration', 'equality'],
    answer: () => `Our core values are:\n\n${bullets(CORE_VALUES.map((v) => `**${v.title}**: ${v.description}`))}`,
    next: ['What is your mission?', 'What anchors the ministry spiritually?'],
  },
  {
    id: 'love',
    keys: ['romans 15 13', '2 corinthians 3 17', 'love', 'anchor', 'spiritual anchor', 'romans', 'joy', 'peace', 'liberty', 'spirit', 'corinthians'],
    answer: () => `**${FOUNDATIONAL_LOVE.title}.** ${FOUNDATIONAL_LOVE.summary}`,
    next: ['What are your core values?', 'What does Melchizedeck mean?'],
  },
  {
    id: 'programmes',
    keys: ['programmes', 'programme', 'programs', 'program', 'offer', 'activities', 'ministries', 'pillars', 'what do you offer'],
    answer: () => `We run three main programmes:\n\n${bullets(['discipleship', 'church-planting', 'marketplace'].map(pillar).map((p) => `**[${p.pillar.replace('-', ' ')}](${p.to})**: ${p.summary}`))}\n\nWe also run [specialty groups](/programmes#specialty-groups), [evangelism & nurture](/programmes#evangelism), [life coaching & skills](/programmes#life-coaching) and [community development](/programmes#community-development). See them all on the [Programmes page](/programmes).`,
    next: ['How can I join a specialty group?', 'Tell me about discipleship'],
  },
  {
    id: 'discipleship',
    keys: ['discipleship', 'disciple', 'disciples', 'leaders', 'leadership training', 'grounded', 'multiplication', 'ambassador'],
    answer: () => pillarAnswer('discipleship', '**Discipleship** is our core mandate.'),
    next: ['How can I join a specialty group?', 'Tell me about church planting'],
  },
  {
    id: 'church-planting',
    keys: ['church planting', 'planting', 'plant', 'plant a church', 'ephesians', 'new church'],
    answer: () => pillarAnswer('church-planting', '**Church planting** is built on Ephesians 4:16.'),
    next: ['How can I join a specialty group?', 'Tell me about the marketplace programme'],
  },
  {
    id: 'marketplace',
    keys: ['marketplace', 'market', 'work', 'workplace', 'business', 'professional', 'professionals', 'career', 'reformation', 'restoration', 'peter'],
    answer: () => pillarAnswer('marketplace', '**Marketplace** is about restoration and reformation.'),
    next: ['What does Melchizedeck mean?', 'Tell me about discipleship'],
  },
  {
    id: 'groups',
    keys: ['specialty group', 'specialty groups', 'group', 'groups', 'join', 'member', 'membership', 'belong', 'involved', 'volunteer', 'participate', 'sign up', 'register', 'enrol', 'enroll'],
    answer: () => `**${SPECIALTY_GROUPS_VISION.title}:** ${SPECIALTY_GROUPS_VISION.statement} (${SPECIALTY_GROUPS_VISION.scripture})\n\nTo join a group, tap **Join a group** on the [Programmes page](/programmes#specialty-groups), or message us on [WhatsApp](${WHATSAPP_URL}) at **${PHONE_DISPLAY}**. The team will help you find your place.`,
    next: ['What programmes do you offer?', 'Where are you located?'],
  },
  {
    id: 'evangelism',
    keys: ['2 corinthians 5 20', 'ambassador for christ', 'evangelism', 'evangelise', 'evangelize', 'nurture', 'outreach', 'gospel', 'preach', 'salvation', 'saved'],
    answer: () => `**Evangelism & nurture:** equipping every believer as an Ambassador for Christ (2 Corinthians 5:20). See the [Outreach section](/programmes#evangelism) of our Programmes page.`,
    next: ['Tell me about discipleship', 'How can I join a specialty group?'],
  },
  {
    id: 'coaching',
    keys: ['coaching', 'life coaching', 'coach', 'skills', 'skill', 'mentor', 'mentorship', 'counsel', 'counselling', 'training', 'youth'],
    answer: () => `**Life coaching & skills:** ${MISSION.replace(/^To /, 'we work to ')}\n\nSee [Life coaching & skills](/programmes#life-coaching) on our Programmes page.`,
    next: ['Community development', 'How can I join a specialty group?'],
  },
  {
    id: 'community',
    keys: ['community', 'development', 'projects', 'project', 'vulnerable', 'social', 'economic', 'livelihood', 'poor', 'help the needy', 'charity'],
    answer: () => `**Community development:** our main objective is ${MAIN_OBJECTIVE.replace(/^To /, 'to ')}\n\nWe work alongside vulnerable individuals to promote a healthy, productive society. See [Community development](/programmes#community-development).`,
    next: ['What is your vision?', 'How can I support the ministry?'],
  },
  {
    id: 'location',
    keys: ['where', 'located', 'location', 'kisii', 'kenya', 'address', 'find you', 'visit', 'office', 'directions', 'based'],
    answer: () => `We are based in **Kisii, Kenya**. To plan a visit, ${CONTACT_LINE.charAt(0).toLowerCase()}${CONTACT_LINE.slice(1)}`,
    next: ['How do I contact you?', 'Any upcoming events?'],
  },
  {
    id: 'contact',
    keys: ['contact', 'phone', 'call', 'number', 'email', 'mail', 'whatsapp', 'reach', 'talk', 'speak', 'message', 'pray for me', 'prayer request'],
    answer: () => `${CONTACT_LINE}\n\nYou can also use the contact form from any **Contact** button on the site. We are in Kisii, Kenya.`,
    next: ['Where are you located?', 'How can I join a specialty group?'],
  },
  {
    id: 'support',
    keys: ['give', 'donate', 'donation', 'offering', 'tithe', 'support', 'partner', 'partnership', 'sponsor', 'contribute', 'mpesa', 'money', 'send money', 'pay', 'payment', 'funds', 'fund'],
    answer: () => `Thank you for your heart to partner with us. Please speak to the team about giving or partnership: ${CONTACT_LINE.charAt(0).toLowerCase()}${CONTACT_LINE.slice(1)}`,
    next: ['Community development', 'What is your main objective?'],
  },
  {
    id: 'bible',
    keys: ['bible', 'verse', 'verses', 'scripture', 'scriptures', 'read', 'chapter', 'kjv', 'translation', 'word of god', 'psalm', 'john'],
    answer: () => 'You can read the **Holy Bible** on our [Resources page](/resources). Type any book, chapter or verse in the search bar (for example **John 3:16** or **Psalm 23**), or use the Book › Chapter › Verse finder. You can switch between the KJV, WEB and BBE translations and change the text size.',
    next: ['What resources do you have?', 'What does Melchizedeck mean?'],
  },
  {
    id: 'resources',
    keys: ['resources', 'resource', 'library', 'pdf', 'pdfs', 'video', 'videos', 'download', 'materials', 'books', 'book', 'notes', 'teachings', 'sermons', 'study'],
    live: 'resources',
    next: ['How do I read the Bible here?', 'Any upcoming events?'],
  },
  {
    id: 'events',
    keys: ['event', 'events', 'news', 'upcoming', 'happening', 'next', 'conference', 'meeting', 'seminar', 'crusade', 'when', 'latest', 'update', 'updates'],
    live: 'events',
    next: ['How can I join a specialty group?', 'Where are you located?'],
  },
  {
    id: 'gallery',
    keys: ['gallery', 'photos', 'photo', 'pictures', 'picture', 'images'],
    answer: () => 'You can see photos of ministry life in our [Gallery](/gallery). Each event in [News & Events](/news) also has its own photos.',
    next: ['Any upcoming events?', 'What programmes do you offer?'],
  },
];

export const FALLBACK_NEXT = ['What programmes do you offer?', 'How can I join a specialty group?', 'How do I contact you?'];
const FALLBACK = `I'm sorry, I don't have that information on our website. The team will gladly help: ${CONTACT_LINE.charAt(0).toLowerCase()}${CONTACT_LINE.slice(1)}`;

/* ── Matching ──
 * 1. Topic keywords, tolerant of spelling slips ("dicipleship", "programms", "evangilism").
 * 2. If no keyword fits, a search through all the website wording each topic holds,
 *    so smaller details ("Genesis 14:18", "laymen", "Ambassador for Christ") are still found. */
const STOP = new Set('a an the is are am was were be to of in on at for and or i me my you your we our us it this that do does did can could how what which please tell about with from have has any there so as by its into their them they who will would should also all not no yes get got know want like just here more some'.split(' '));
const norm = (s) => s.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
const stem = (w) => (w.length > 4 ? w.replace(/(ings|ing|es|s)$/, '') : w) || w;
const contentWords = (text) => norm(text).split(' ').filter((w) => w.length > 1 && !STOP.has(w));

// Edit distance, stopping early once it is clearly too far.
function distance(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i += 1) {
    const cur = [i];
    let rowMin = i;
    for (let j = 1; j <= b.length; j += 1) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      rowMin = Math.min(rowMin, cur[j]);
    }
    if (rowMin > max) return max + 1;
    prev = cur;
  }
  return prev[b.length];
}
const allowed = (w) => (w.length >= 9 ? 2 : w.length >= 5 ? 1 : 0);

/** 1 for the same word (or a plural/-ing form), 0.8 for a close misspelling, 0 otherwise. */
function wordMatch(qWord, word) {
  if (qWord === word || stem(qWord) === stem(word)) return 1;
  const max = Math.min(allowed(qWord), allowed(word));
  // A slip in the first letter is rarer, so "mision" prefers "mission" over "vision".
  if (max && distance(qWord, word, max) <= max) return qWord[0] === word[0] ? 0.8 : 0.6;
  // "disciple" ~ "discipleship", "plant" ~ "planting"
  if (qWord.length >= 5 && word.length >= 5 && (word.startsWith(qWord) || qWord.startsWith(word))) return 0.7;
  return 0;
}

function score(qWords, qText, topic) {
  let s = 0;
  for (const key of topic.keys) {
    const k = norm(key);
    if (k.includes(' ')) {
      if (qText.includes(` ${k} `)) { s += 3; continue; }
      // Phrase with a typo: every meaningful word of the key must be (nearly) present.
      const kw = contentWords(k);
      if (kw.length > 1 && kw.every((w) => qWords.some((q) => wordMatch(q, w)))) s += 2;
    } else if (qText.includes(` ${k} `)) s += 2;
    else if (!STOP.has(k)) {
      const best = Math.max(0, ...qWords.map((q) => wordMatch(q, k)));
      s += best * 1.5;
    }
  }
  return topic.weak ? s * 0.6 : s;
}

// Searchable wording for each topic (its answer, as shown on the site).
let corpus = null;
const topicCorpus = () => (corpus ??= TOPICS.filter((t) => t.answer).map((t) => ({
  t,
  words: new Set(contentWords(t.answer().replace(/\]\([^)]*\)/g, ']'))),
})));

function searchContent(qWords) {
  const meaningful = qWords.filter((w) => w.length > 2);
  if (!meaningful.length) return null;
  let top = null;
  for (const entry of topicCorpus()) {
    let hits = 0;
    for (const q of meaningful) {
      let best = 0;
      for (const w of entry.words) { best = Math.max(best, wordMatch(q, w)); if (best === 1) break; }
      hits += best;
    }
    const ratio = hits / meaningful.length;
    if (!top || hits > top.hits || (hits === top.hits && ratio > top.ratio)) top = { t: entry.t, hits, ratio };
  }
  // Needs a real overlap: a whole word, and most of a short question or two words of a long one.
  return top && top.hits >= 1 && (top.ratio >= 0.5 || top.hits >= 2) ? top.t : null;
}

/* ── Live content from the site's public lists ── */
let live = null;
export const loadLive = () => {
  if (live) return live;
  const get = (path) => fetch(`${API}${path}`).then((r) => r.json()).then((d) => (d.success ? d.data : [])).catch(() => []);
  live = Promise.all([get('/articles?published=true'), get('/resources')])
    .then(([posts, resources]) => ({ posts, resources }));
  return live;
};

const fmt = (d) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

function eventsAnswer({ posts }) {
  if (!posts.length) return `There are no events or news posted just yet. Keep an eye on [News & Events](/news), or ask the team on [WhatsApp](${WHATSAPP_URL}).`;
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const line = (p) => `[${p.title}](/news/${p.slug}): ${fmt(p.eventDate || p.createdAt)}${p.eventVenue ? `, ${p.eventVenue}` : ''}`;
  const upcoming = posts.filter((p) => p.eventDate && new Date(p.eventDate) >= today)
    .sort((a, b) => new Date(a.eventDate) - new Date(b.eventDate));
  if (upcoming.length) {
    return `Here ${upcoming.length === 1 ? 'is what is' : 'are the events'} coming up:\n\n${bullets(upcoming.slice(0, 5).map(line))}\n\nSee everything on [News & Events](/news).`;
  }
  const latest = [...posts].sort((a, b) => new Date(b.eventDate || b.createdAt) - new Date(a.eventDate || a.createdAt)).slice(0, 4);
  return `There are no upcoming events posted right now. Here is our latest:\n\n${bullets(latest.map(line))}\n\nSee everything on [News & Events](/news).`;
}

function resourcesAnswer({ resources }) {
  const bible = 'The [Resources page](/resources) has the **Holy Bible**, searchable by book, chapter and verse.';
  if (!resources.length) return `${bible} Our study library of PDFs, videos and photo albums is being prepared. Check back soon.`;
  const counts = resources.reduce((m, r) => ({ ...m, [r.kind]: (m[r.kind] || 0) + 1 }), {});
  const names = { PDF: 'PDF', Video: 'video', Photo: 'photo album', Link: 'link' };
  const summary = Object.entries(counts).map(([k, n]) => `${n} ${names[k] || k.toLowerCase()}${n > 1 ? 's' : ''}`).join(', ');
  return `${bible} The study library also has ${summary}, including:\n\n${bullets(resources.slice(0, 5).map((r) => `**${r.title}**`))}\n\nOpen them in the [study library](/resources#library).`;
}

/** Answer a visitor's question from the website's content. Returns { text, next }. */
export async function answerQuestion(question) {
  const qText = ` ${norm(question)} `;
  const qWords = contentWords(question);
  const ranked = TOPICS.map((t) => ({ t, s: score(qWords, qText, t) })).sort((a, b) => b.s - a.s);
  let best = ranked[0];
  if (!best || best.s < 1.2) {
    const found = searchContent(qWords);
    if (!found) return { text: FALLBACK, next: FALLBACK_NEXT, miss: true };
    best = { t: found, s: Infinity };
  }

  const render = async (t) => {
    if (t.live === 'events') return eventsAnswer(await loadLive());
    if (t.live === 'resources') return resourcesAnswer(await loadLive());
    return t.answer();
  };

  // A question that clearly covers two topics ("where are you and how do I call?") gets both.
  const second = ranked[1];
  const parts = [await render(best.t)];
  if (second && !second.t.weak && second.s >= 2 && second.s >= best.s * 0.8 && second.t.id !== best.t.id) {
    parts.push(await render(second.t));
  }
  return { text: parts.join('\n\n'), next: best.t.next };
}
