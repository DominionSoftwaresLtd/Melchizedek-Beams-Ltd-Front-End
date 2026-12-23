import { useState, useEffect, useMemo } from 'react';
import { API } from '../../lib/api';

const auth = (token) => ({ Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' });
const DAY = 86400000;

const relative = (d) => {
  if (!d) return null;
  const diff = Date.now() - new Date(d).getTime();
  if (diff < 60000) return 'Just now';
  if (diff < 3600000) return `${Math.floor(diff / 60000)} min ago`;
  if (diff < DAY) return `${Math.floor(diff / 3600000)} h ago`;
  if (diff < 2 * DAY) return 'Yesterday';
  if (diff < 30 * DAY) return `${Math.floor(diff / DAY)} days ago`;
  return new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
};
const shortDate = (d) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

const Avatar = ({ m, size = 'h-10 w-10' }) => (
  m.avatar
    ? <img src={m.avatar} alt="" referrerPolicy="no-referrer" className={`${size} shrink-0 rounded-full object-cover`} />
    : <span className={`${size} flex shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-secondary-light`}>
        {m.name?.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase()}
      </span>
);

const Method = ({ name }) => (
  <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ${
    name === 'Google' ? 'bg-blue-50 text-blue-700' : 'bg-gray-100 text-gray-600'
  }`}>{name}</span>
);

const Activity = ({ d }) => {
  const recent = d && Date.now() - new Date(d).getTime() < 7 * DAY;
  return (
    <span className="inline-flex items-center gap-1.5 text-[13px] text-gray-600">
      <span className={`h-2 w-2 rounded-full ${!d ? 'bg-gray-300' : recent ? 'bg-green-500' : 'bg-amber-400'}`} aria-hidden="true" />
      {relative(d) || 'Never signed in'}
    </span>
  );
};

const Stat = ({ label, value, hint }) => (
  <div className="card p-4 sm:p-5">
    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-gray-400">{label}</p>
    <p className="mt-1.5 font-display text-3xl font-semibold text-primary">{value}</p>
    {hint && <p className="mt-0.5 text-xs text-gray-500">{hint}</p>}
  </div>
);

/** Progress + certificate tools for members enrolled in programmes. */
const Progress = ({ m, token, onUpdate }) => {
  const markModule = async (programmeId, moduleLabel) => {
    const res = await fetch(`${API}/students/${m._id}/progress`, { method: 'PATCH', headers: auth(token), body: JSON.stringify({ programmeId, moduleLabel }) });
    const data = await res.json();
    if (data.success) onUpdate({ ...m, progress: data.data.map((p, i) => ({ ...p, programmeId: m.progress[i]?.programmeId })) });
  };
  const issueCert = async (programmeId) => {
    const res = await fetch(`${API}/students/${m._id}/certificate`, { method: 'POST', headers: auth(token), body: JSON.stringify({ programmeId }) });
    const data = await res.json();
    if (data.success) onUpdate({ ...m, progress: m.progress.map((p) => ((p.programmeId?._id || p.programmeId) === programmeId ? { ...p, certificateIssued: true } : p)) });
  };

  if (!m.progress?.length) return <p className="text-sm text-gray-500">Not enrolled in a programme yet.</p>;
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {m.progress.map((prog, i) => {
        const pid = prog.programmeId?._id || prog.programmeId;
        const mods = prog.programmeId?.syllabus || [];
        return (
          <div key={i} className="rounded-xl border border-gray-200 bg-white p-4">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-semibold text-primary">{prog.programmeId?.title || prog.programmeName}</p>
              <span className="text-xs font-semibold text-gray-500">{prog.percentComplete || 0}%</span>
            </div>
            <div className="mt-2 h-1.5 w-full rounded-full bg-gray-100">
              <div className="h-1.5 rounded-full bg-secondary" style={{ width: `${prog.percentComplete || 0}%` }} />
            </div>
            <ul className="mt-3 space-y-1">
              {mods.map((mod) => {
                const done = prog.completedModules?.includes(mod);
                return (
                  <li key={mod} className="flex items-center justify-between gap-2 text-xs">
                    <span className={done ? 'font-medium text-green-700' : 'text-gray-500'}>{done ? '✓' : '○'} {mod}</span>
                    {!done && <button type="button" onClick={() => markModule(pid, mod)} className="shrink-0 font-semibold text-secondary-dark hover:underline">Mark complete</button>}
                  </li>
                );
              })}
            </ul>
            {prog.certificateIssued
              ? <p className="mt-3 text-xs font-semibold text-green-700">✓ Certificate issued</p>
              : prog.percentComplete >= 100 && (
                <button type="button" onClick={() => issueCert(pid)} className="btn mt-3 bg-green-600 px-4 py-1.5 text-xs text-white hover:bg-green-700">Issue certificate</button>
              )}
          </div>
        );
      })}
    </div>
  );
};

const MembersTab = ({ token }) => {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState('');
  const [query, setQuery]     = useState('');
  const [filter, setFilter]   = useState('all'); // all | active | google | enrolled
  const [open, setOpen]       = useState(null);
  const [confirmId, setConfirmId] = useState(null);

  useEffect(() => {
    fetch(`${API}/students`, { headers: auth(token) })
      .then((r) => r.json())
      .then((d) => (d.success ? setMembers(d.data) : setError(d.message)))
      .catch(() => setError('Could not load members.'))
      .finally(() => setLoading(false));
  }, [token]);

  const stats = useMemo(() => {
    const now = Date.now();
    return {
      total:   members.length,
      active:  members.filter((m) => m.lastLoginAt && now - new Date(m.lastLoginAt) < 30 * DAY).length,
      newest:  members.filter((m) => now - new Date(m.createdAt) < 30 * DAY).length,
      google:  members.filter((m) => m.signInMethods?.includes('Google')).length,
    };
  }, [members]);

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    const now = Date.now();
    return members.filter((m) => {
      if (q && !`${m.name} ${m.email} ${m.phone || ''}`.toLowerCase().includes(q)) return false;
      if (filter === 'active') return m.lastLoginAt && now - new Date(m.lastLoginAt) < 30 * DAY;
      if (filter === 'google') return m.signInMethods?.includes('Google');
      if (filter === 'enrolled') return m.progress?.length > 0;
      return true;
    });
  }, [members, query, filter]);

  const update = (m) => setMembers((list) => list.map((x) => (x._id === m._id ? m : x)));

  const remove = async (id) => {
    const res = await fetch(`${API}/students/${id}`, { method: 'DELETE', headers: auth(token) });
    const data = await res.json().catch(() => ({}));
    if (data.success) { setMembers((list) => list.filter((m) => m._id !== id)); setOpen(null); }
    setConfirmId(null);
  };

  if (loading) return <div className="py-16 text-center"><div className="mx-auto h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent" /></div>;
  if (error) return <div className="card p-8 text-center text-sm text-red-600">{error}</div>;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat label="Members" value={stats.total} hint="All accounts" />
        <Stat label="Active" value={stats.active} hint="Signed in, last 30 days" />
        <Stat label="New" value={stats.newest} hint="Joined, last 30 days" />
        <Stat label="Google" value={stats.google} hint="Use Google sign-in" />
      </div>

      <div className="card overflow-visible">
        {/* Toolbar */}
        <div className="flex flex-col gap-3 border-b border-gray-100 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative sm:w-72">
            <svg className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z" /></svg>
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search name, email or phone" aria-label="Search members"
              className="w-full rounded-xl border border-gray-200 py-2.5 pl-9 pr-3 text-sm focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/10" />
          </div>
          <div className="flex gap-1 overflow-x-auto rounded-xl bg-cream p-1 text-xs font-semibold">
            {[['all', 'All'], ['active', 'Active'], ['enrolled', 'Enrolled'], ['google', 'Google']].map(([id, label]) => (
              <button key={id} type="button" onClick={() => setFilter(id)}
                className={`whitespace-nowrap rounded-lg px-3 py-1.5 transition-colors ${filter === id ? 'bg-white text-primary shadow-sm' : 'text-gray-500 hover:text-primary'}`}>
                {label}
              </button>
            ))}
          </div>
        </div>

        {!members.length ? (
          <div className="px-6 py-14 text-center">
            <p className="font-semibold text-primary">No members yet</p>
            <p className="mt-1 text-sm text-gray-500">People who sign in with Google, or whose applications you approve, will appear here.</p>
          </div>
        ) : !shown.length ? (
          <p className="px-6 py-12 text-center text-sm text-gray-500">No members match your search.</p>
        ) : (
          <>
            {/* Column headings (desktop) */}
            <div className="hidden grid-cols-[minmax(0,2.2fr)_1fr_1.2fr_1fr_2rem] gap-4 border-b border-gray-100 bg-gray-50/60 px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.12em] text-gray-400 md:grid">
              <span>Member</span><span>Joined</span><span>Last active</span><span>Sign-in</span><span />
            </div>
            <ul className="divide-y divide-gray-100">
              {shown.map((m) => {
                const expanded = open === m._id;
                return (
                  <li key={m._id}>
                    <button type="button" onClick={() => setOpen(expanded ? null : m._id)} aria-expanded={expanded}
                      className="grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2 px-4 py-3.5 text-left transition-colors hover:bg-cream/60 sm:px-5 md:grid-cols-[minmax(0,2.2fr)_1fr_1.2fr_1fr_2rem]">
                      <span className="flex min-w-0 items-center gap-3">
                        <Avatar m={m} />
                        <span className="min-w-0">
                          <span className="block truncate text-sm font-semibold text-primary">{m.name}</span>
                          <span className="block truncate text-xs text-gray-500">{m.email}</span>
                        </span>
                      </span>
                      <span className="hidden text-[13px] text-gray-600 md:block">{shortDate(m.createdAt)}</span>
                      <span className="col-span-2 row-start-2 pl-[3.25rem] md:col-span-1 md:row-start-auto md:pl-0"><Activity d={m.lastLoginAt} /></span>
                      <span className="hidden flex-wrap gap-1 md:flex">{m.signInMethods?.map((s) => <Method key={s} name={s} />)}</span>
                      <svg className={`h-4 w-4 justify-self-end text-gray-400 transition-transform ${expanded ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
                    </button>

                    {expanded && (
                      <div className="space-y-5 border-t border-gray-100 bg-cream/50 px-4 py-5 sm:px-5">
                        <dl className="grid gap-4 text-sm sm:grid-cols-2 lg:grid-cols-4">
                          {[
                            ['Email', <a key="e" href={`mailto:${m.email}`} className="font-medium text-primary hover:underline">{m.email}</a>],
                            ['Phone', m.phone ? <a key="p" href={`tel:${m.phone}`} className="font-medium text-primary hover:underline">{m.phone}</a> : '—'],
                            ['Joined', shortDate(m.createdAt)],
                            ['Sign-ins', `${m.loginCount || 0} total`],
                            ['Sign-in method', <span key="s" className="flex flex-wrap gap-1">{m.signInMethods?.length ? m.signInMethods.map((s) => <Method key={s} name={s} />) : '—'}</span>],
                            ['Last active', m.lastLoginAt ? new Date(m.lastLoginAt).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' }) : 'Never'],
                          ].map(([k, v]) => (
                            <div key={k}>
                              <dt className="text-[11px] font-bold uppercase tracking-[0.12em] text-gray-400">{k}</dt>
                              <dd className="mt-1 text-gray-700">{v}</dd>
                            </div>
                          ))}
                        </dl>

                        <div>
                          <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.12em] text-gray-400">Programmes</p>
                          <Progress m={m} token={token} onUpdate={update} />
                        </div>

                        <div className="flex flex-wrap items-center justify-end gap-2 border-t border-gray-200 pt-4">
                          <a href={`mailto:${m.email}`} className="btn btn-teal px-4 py-2 text-xs">Email member</a>
                          {confirmId === m._id ? (
                            <span className="flex items-center gap-2 rounded-full bg-red-50 py-1 pl-3 pr-1 text-xs text-red-700">
                              Remove this account permanently?
                              <button type="button" onClick={() => remove(m._id)} className="rounded-full bg-red-600 px-3 py-1 font-semibold text-white hover:bg-red-700">Remove</button>
                              <button type="button" onClick={() => setConfirmId(null)} className="rounded-full px-2 py-1 font-semibold hover:bg-red-100">Cancel</button>
                            </span>
                          ) : (
                            <button type="button" onClick={() => setConfirmId(m._id)} className="btn border border-red-200 px-4 py-2 text-xs text-red-600 hover:bg-red-50">Remove member</button>
                          )}
                        </div>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
            <p className="border-t border-gray-100 px-5 py-3 text-xs text-gray-400">Showing {shown.length} of {members.length} members</p>
          </>
        )}
      </div>
    </div>
  );
};

export default MembersTab;
