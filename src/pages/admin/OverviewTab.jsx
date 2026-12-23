import { useState, useEffect } from 'react';
import { API, mediaUrl } from '../../lib/api';

const DAY = 86400000;
const ago = (d) => {
  if (!d) return '—';
  const diff = Date.now() - new Date(d).getTime();
  if (diff < 3600000) return `${Math.max(1, Math.floor(diff / 60000))} min ago`;
  if (diff < DAY) return `${Math.floor(diff / 3600000)} h ago`;
  if (diff < 2 * DAY) return 'Yesterday';
  if (diff < 30 * DAY) return `${Math.floor(diff / DAY)} days ago`;
  return new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
};

const Icon = ({ d }) => (
  <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d={d} />
  </svg>
);

const Panel = ({ title, action, onAction, children }) => (
  <section className="card flex flex-col">
    <div className="flex items-center justify-between border-b border-gray-100 px-5 py-3.5">
      <h3 className="text-sm font-semibold text-primary">{title}</h3>
      {action && <button type="button" onClick={onAction} className="text-xs font-semibold text-secondary-dark hover:underline">{action} →</button>}
    </div>
    <div className="flex-1">{children}</div>
  </section>
);

const EmptyRow = ({ children }) => <p className="px-5 py-8 text-center text-sm text-gray-400">{children}</p>;

/** At-a-glance summary of everything that needs attention. */
const OverviewTab = ({ token, onNavigate }) => {
  const [data, setData] = useState(null);

  useEffect(() => {
    const h = { Authorization: `Bearer ${token}` };
    const get = (path, auth = true) =>
      fetch(`${API}/${path}`, auth ? { headers: h } : undefined).then((r) => r.json()).then((d) => (d.success ? d.data : [])).catch(() => []);
    Promise.all([
      get('registrations'), get('contact'), get('students'), get('gallery', false), get('articles'), get('resources?all=true'),
    ]).then(([registrations, messages, members, gallery, articles, resources]) =>
      setData({ registrations, messages, members, gallery, articles, resources }));
  }, [token]);

  if (!data) return <div className="py-16 text-center"><div className="mx-auto h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent" /></div>;

  const now = Date.now();
  const pending = data.registrations.filter((r) => r.status === 'Pending');
  const unread  = data.messages.filter((m) => m.status === 'New');
  const active  = data.members.filter((m) => m.lastLoginAt && now - new Date(m.lastLoginAt) < 30 * DAY);
  const published = data.articles.filter((a) => a.published).length;

  const cards = [
    { label: 'Pending applications', value: pending.length, hint: `${data.registrations.length} total`, tab: 'Registrations', alert: pending.length > 0,
      icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2' },
    { label: 'Unread messages', value: unread.length, hint: `${data.messages.length} total`, tab: 'Messages', alert: unread.length > 0,
      icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z' },
    { label: 'Members', value: data.members.length, hint: `${active.length} active in 30 days`, tab: 'Members',
      icon: 'M17 20h5v-2a3 3 0 00-5.36-1.86M17 20H7m10 0v-2c0-.66-.13-1.28-.36-1.86M7 20H2v-2a3 3 0 015.36-1.86M7 20v-2c0-.66.13-1.28.36-1.86m0 0a5 5 0 019.28 0M15 7a3 3 0 11-6 0 3 3 0 016 0z' },
    { label: 'Content live', value: published + data.gallery.length + data.resources.filter((r) => r.published).length,
      hint: `${published} posts · ${data.gallery.length} photos · ${data.resources.length} resources`, tab: 'News',
      icon: 'M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z' },
  ];

  const todo = [
    pending.length && { text: `${pending.length} application${pending.length > 1 ? 's' : ''} waiting for review`, tab: 'Registrations' },
    unread.length && { text: `${unread.length} unread message${unread.length > 1 ? 's' : ''}`, tab: 'Messages' },
  ].filter(Boolean);

  return (
    <div className="space-y-6">
      {/* Attention banner */}
      <div className={`flex flex-col gap-3 rounded-2xl px-5 py-4 sm:flex-row sm:items-center sm:justify-between ${todo.length ? 'bg-primary text-white' : 'bg-green-50 text-green-800 ring-1 ring-green-200'}`}>
        <p className="text-sm font-semibold">
          {todo.length ? 'Needs your attention' : '✓ You’re all caught up. Nothing is waiting for you.'}
        </p>
        {todo.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {todo.map((t) => (
              <button key={t.tab} type="button" onClick={() => onNavigate(t.tab)}
                className="rounded-full bg-secondary-light px-3.5 py-1.5 text-xs font-bold text-primary-dark transition-colors hover:bg-[#F7C948]">
                {t.text} →
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {cards.map((c) => (
          <button key={c.label} type="button" onClick={() => onNavigate(c.tab)}
            className="card card-hover group p-4 text-left sm:p-5">
            <div className="flex items-start justify-between gap-2">
              <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${c.alert ? 'bg-secondary-light text-primary-dark' : 'bg-accent text-primary'}`}><Icon d={c.icon} /></span>
              {c.alert && <span className="mt-1 h-2.5 w-2.5 rounded-full bg-red-500 ring-4 ring-red-100" aria-label="Needs attention" />}
            </div>
            <p className="mt-4 font-display text-3xl font-semibold text-primary">{c.value}</p>
            <p className="mt-0.5 text-sm font-semibold text-primary/85">{c.label}</p>
            <p className="mt-0.5 truncate text-xs text-gray-500">{c.hint}</p>
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Latest messages */}
        <Panel title="Latest messages" action="Open inbox" onAction={() => onNavigate('Messages')}>
          {!data.messages.length ? <EmptyRow>No messages yet.</EmptyRow> : (
            <ul className="divide-y divide-gray-100">
              {data.messages.slice(0, 4).map((m) => (
                <li key={m._id}>
                  <button type="button" onClick={() => onNavigate('Messages')} className="flex w-full items-start gap-3 px-5 py-3 text-left hover:bg-cream/60">
                    <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${m.status === 'New' ? 'bg-blue-500' : 'bg-transparent'}`} aria-hidden="true" />
                    <span className="min-w-0 flex-1">
                      <span className="flex items-baseline justify-between gap-2">
                        <span className={`truncate text-sm ${m.status === 'New' ? 'font-semibold text-primary' : 'text-gray-700'}`}>{m.fullName}</span>
                        <span className="shrink-0 text-[11px] text-gray-400">{ago(m.createdAt)}</span>
                      </span>
                      <span className="block truncate text-xs text-secondary-dark">{m.subject}</span>
                      <span className="block truncate text-xs text-gray-500">{m.message}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </Panel>

        {/* Latest applications */}
        <Panel title="Latest applications" action="Review" onAction={() => onNavigate('Registrations')}>
          {!data.registrations.length ? <EmptyRow>No applications yet.</EmptyRow> : (
            <ul className="divide-y divide-gray-100">
              {data.registrations.slice(0, 4).map((r) => (
                <li key={r._id} className="flex items-center justify-between gap-3 px-5 py-3">
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-semibold text-primary">{r.fullName}</span>
                    <span className="block truncate text-xs text-gray-500">{r.programmeName || r.programme?.title || 'Programme'} · {ago(r.createdAt)}</span>
                  </span>
                  <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                    r.status === 'Pending' ? 'bg-amber-50 text-amber-700' : r.status === 'Approved' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'
                  }`}>{r.status}</span>
                </li>
              ))}
            </ul>
          )}
        </Panel>

        {/* Recently active members */}
        <Panel title="Recently active members" action="All members" onAction={() => onNavigate('Members')}>
          {!data.members.length ? <EmptyRow>No members yet.</EmptyRow> : (
            <ul className="divide-y divide-gray-100">
              {data.members.slice(0, 4).map((m) => (
                <li key={m._id} className="flex items-center gap-3 px-5 py-3">
                  {m.avatar
                    ? <img src={m.avatar} alt="" referrerPolicy="no-referrer" className="h-8 w-8 rounded-full object-cover" />
                    : <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-bold text-secondary-light">{m.name?.charAt(0).toUpperCase()}</span>}
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold text-primary">{m.name}</span>
                    <span className="block truncate text-xs text-gray-500">{m.email}</span>
                  </span>
                  <span className="shrink-0 text-[11px] text-gray-400">{m.lastLoginAt ? ago(m.lastLoginAt) : 'Never signed in'}</span>
                </li>
              ))}
            </ul>
          )}
        </Panel>

        {/* Gallery preview */}
        <Panel title="Gallery" action="Manage" onAction={() => onNavigate('Gallery')}>
          {!data.gallery.length ? <EmptyRow>No photos yet.</EmptyRow> : (
            <div className="grid grid-cols-4 gap-2 p-4">
              {data.gallery.slice(0, 8).map((g) => (
                <img key={g._id} src={mediaUrl(g.imageUrl)} alt="" loading="lazy" className="aspect-square w-full rounded-lg object-cover" />
              ))}
            </div>
          )}
        </Panel>
      </div>
    </div>
  );
};

export default OverviewTab;
