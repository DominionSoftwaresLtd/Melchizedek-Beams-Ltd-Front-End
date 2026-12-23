import { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import OverviewTab from './OverviewTab';
import MembersTab from './MembersTab';
import GalleryManager from './GalleryManager';

import { API, mediaUrl } from '../../lib/api';
const ah   = (token) => ({ Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' });

/* ── Time-based greeting ── */
const greeting = (name) => {
  const h = new Date().getHours();
  const g = h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
  return `${g}, ${name || 'Admin'}`;
};

/* ── Shared status badge ── */
const SBadge = ({ s }) => {
  const c = { Pending:'bg-amber-50 text-amber-700', Approved:'bg-green-100 text-green-700', Rejected:'bg-red-100 text-red-700',
    New:'bg-blue-50 text-blue-700', Read:'bg-gray-100 text-gray-500', Responded:'bg-green-100 text-green-700' };
  return <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${c[s]||'bg-gray-100 text-gray-500'}`}>{s}</span>;
};

/* ── File or URL upload input ── */

/* ══════════════════════════════════════════════════════════════════
   REGISTRATIONS TAB
══════════════════════════════════════════════════════════════════ */
const RegistrationsTab = ({ token }) => {
  const [items, setItems]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [acting, setActing] = useState({});

  useEffect(() => {
    fetch(`${API}/registrations`, { headers: ah(token) })
      .then(r => r.json()).then(d => { if (d.success) setItems(d.data); }).finally(() => setLoading(false));
  }, []);

  const act = async (id, action) => {
    setActing(a => ({ ...a, [id]: action }));
    const res  = await fetch(`${API}/registrations/${id}/${action}`, { method:'PATCH', headers: ah(token) });
    const data = await res.json();
    if (data.success) {
      setItems(p => p.map(r => r._id === id ? { ...r, status: action==='approve'?'Approved':'Rejected' } : r));
      if (action === 'approve' && data.tempPassword)
        alert(`Approved.\n\nTemp password sent to ${data.data.email}:\n${data.tempPassword}\n\n(Email also sent automatically)`);
    } else alert(data.message);
    setActing(a => { const n={...a}; delete n[id]; return n; });
  };

  if (loading) return <Spinner />;
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-primary text-sm">Enrollment Applications</h3>
        <span className="text-xs text-gray-400">{items.length} total · {items.filter(r=>r.status==='Pending').length} pending</span>
      </div>
      {!items.length ? <Empty msg="No registrations yet." /> : (
        <div className="space-y-3">
          {items.map(r => (
            <div key={r._id} className="card p-4">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div className="flex-grow min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <p className="font-bold text-sm text-primary">{r.fullName}</p>
                    <SBadge s={r.status} />
                  </div>
                  <p className="text-xs text-gray-500 truncate">{r.email} · {r.phone}</p>
                  <p className="text-xs text-secondary font-semibold mt-0.5">{r.programmeName}</p>
                  {r.statementOfIntent && <p className="text-xs text-gray-400 mt-1 italic line-clamp-2">"{r.statementOfIntent}"</p>}
                  <p className="text-[11px] text-gray-300 mt-1">{new Date(r.createdAt).toLocaleDateString()}</p>
                </div>
                {r.status === 'Pending' && (
                  <div className="flex gap-2 shrink-0">
                    <button onClick={() => act(r._id,'approve')} disabled={!!acting[r._id]}
                      className="btn bg-green-600 text-white text-xs py-1.5 px-3 hover:bg-green-700 disabled:opacity-50">
                      {acting[r._id]==='approve'?'…':'Approve'}
                    </button>
                    <button onClick={() => act(r._id,'reject')} disabled={!!acting[r._id]}
                      className="btn bg-red-500 text-white text-xs py-1.5 px-3 hover:bg-red-600 disabled:opacity-50">
                      {acting[r._id]==='reject'?'…':'Reject'}
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

/* ══════════════════════════════════════════════════════════════════
   STUDENTS TAB
══════════════════════════════════════════════════════════════════ */

/* ══════════════════════════════════════════════════════════════════
   NEWS / EVENTS / DEVOTIONALS TAB
══════════════════════════════════════════════════════════════════ */
const NewsTab = ({ token }) => {
  const [items, setItems]   = useState([]);
  const [loading, setLoading] = useState(true);
  const blank = { type:'Event', title:'', eventDate:'', eventVenue:'', content:'', photos:[], published:true };
  const [form, setForm]     = useState(blank);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(0);
  const [showForm, setShowForm] = useState(false);
  const [busy, setBusy]     = useState({});
  const [editingId, setEditingId] = useState(null);

  // datetime-local needs "YYYY-MM-DDTHH:mm" in local time.
  const toLocalInput = (d) => {
    if (!d) return '';
    const x = new Date(d);
    return new Date(x.getTime() - x.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
  };

  const startEdit = (a) => {
    setForm({
      type: a.type === 'Event' ? 'Event' : 'Article',
      title: a.title || '',
      eventDate: toLocalInput(a.eventDate),
      eventVenue: a.eventVenue || '',
      content: a.content || '',
      photos: [a.featuredImage, ...(a.images || [])].filter((x, i, all) => x && !x.includes('/images/articles/default') && all.indexOf(x) === i),
      published: a.published,
    });
    setEditingId(a._id);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeForm = () => { setShowForm(false); setEditingId(null); setForm(blank); };

  useEffect(() => {
    fetch(`${API}/articles`).then(r=>r.json()).then(d=>{ if(d.success) setItems(d.data); }).finally(()=>setLoading(false));
  }, []);

  // Upload several photos at once; each appears as soon as it is stored.
  const addPhotos = async (files) => {
    const list = Array.from(files || []).slice(0, 20 - form.photos.length);
    setUploading(n => n + list.length);
    await Promise.all(list.map(async (file) => {
      try {
        const fd = new FormData();
        fd.append('image', file);
        const res  = await fetch(`${API}/upload?type=articles`, { method:'POST', headers:{ Authorization:`Bearer ${token}` }, body: fd });
        const data = await res.json();
        if (data.success) setForm(f => ({ ...f, photos: [...f.photos, mediaUrl(data.url)] }));
        else alert(`${file.name}: ${data.message || 'upload failed'}`);
      } catch {
        alert(`${file.name}: upload failed`);
      } finally {
        setUploading(n => n - 1);
      }
    }));
  };

  const makeCover = (i) => setForm(f => ({ ...f, photos: [f.photos[i], ...f.photos.filter((_, j) => j !== i)] }));
  const dropPhoto = (i) => setForm(f => ({ ...f, photos: f.photos.filter((_, j) => j !== i) }));

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    const [featuredImage = '', ...images] = form.photos;
    const payload = {
      type: form.type,
      category: form.type === 'Event' ? 'Events' : 'Announcements',
      title: form.title,
      content: form.content,
      featuredImage,
      images,
      published: form.published,
      eventDate: form.type === 'Event' && form.eventDate ? form.eventDate : null,
      eventVenue: form.type === 'Event' ? form.eventVenue.trim() : '',
    };
    const res  = await fetch(editingId ? `${API}/articles/${editingId}` : `${API}/articles`,
      { method: editingId ? 'PUT' : 'POST', headers: ah(token), body: JSON.stringify(payload) });
    const data = await res.json();
    if (data.success) {
      setItems(p => editingId ? p.map(x => x._id === editingId ? data.data : x) : [data.data, ...p]);
      closeForm();
    }
    else alert(data.message);
    setSaving(false);
  };

  const togglePublished = async (a) => {
    setBusy(b => ({ ...b, [a._id]: true }));
    const res  = await fetch(`${API}/articles/${a._id}`, { method:'PUT', headers: ah(token), body: JSON.stringify({ published: !a.published }) });
    const data = await res.json();
    if (data.success) setItems(p => p.map(x => x._id === a._id ? data.data : x));
    else alert(data.message);
    setBusy(b => ({ ...b, [a._id]: false }));
  };

  const remove = async (a) => {
    if (!window.confirm(`Delete "${a.title}"? This cannot be undone.`)) return;
    setBusy(b => ({ ...b, [a._id]: true }));
    const res  = await fetch(`${API}/articles/${a._id}`, { method:'DELETE', headers: ah(token) });
    const data = await res.json();
    if (data.success) { setItems(p => p.filter(x => x._id !== a._id)); if (editingId === a._id) closeForm(); }
    else { alert(data.message); setBusy(b => ({ ...b, [a._id]: false })); }
  };

  const field = 'w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-secondary/40';
  const label = 'block text-xs font-semibold text-primary mb-1';

  if (loading) return <Spinner />;
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-primary text-sm">News &amp; Events</h3>
        <button onClick={()=> showForm ? closeForm() : setShowForm(true)} className="btn btn-primary text-xs py-1.5 px-4">
          {showForm ? '− Close' : '+ Add Event / News'}
        </button>
      </div>

      {showForm && (
        <div className="card p-5 mb-5">
          <form onSubmit={save} className="space-y-4">
            {editingId && <p className="text-sm font-bold text-primary">Editing: {items.find(x => x._id === editingId)?.title}</p>}
            <div className="flex gap-2">
              {[['Event','Event'],['Article','News']].map(([t, name]) => (
                <button key={t} type="button" onClick={()=>setForm(f=>({...f,type:t}))}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold border transition-colors ${form.type===t?'bg-primary text-white border-primary':'border-gray-200 text-gray-500 hover:border-primary hover:text-primary'}`}>
                  {name}
                </button>
              ))}
            </div>

            <div>
              <label className={label}>Title</label>
              <input required value={form.title} onChange={e=>setForm(f=>({...f,title:e.target.value}))}
                placeholder={form.type === 'Event' ? 'e.g. Discipleship Graduation 2026' : 'Headline'} className={field} />
            </div>

            {form.type === 'Event' && (
              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className={label}>Date &amp; time</label>
                  <input type="datetime-local" value={form.eventDate} onChange={e=>setForm(f=>({...f,eventDate:e.target.value}))} className={field} />
                </div>
                <div>
                  <label className={label}>Venue</label>
                  <input value={form.eventVenue} onChange={e=>setForm(f=>({...f,eventVenue:e.target.value}))} placeholder="e.g. Kisii Town" className={field} />
                </div>
              </div>
            )}

            <div>
              <label className={label}>Description</label>
              <textarea required value={form.content} onChange={e=>setForm(f=>({...f,content:e.target.value}))} rows={6}
                placeholder="What happened, or what is coming up. Leave a blank line between paragraphs."
                className={`${field} resize-y`} />
            </div>

            <div>
              <label className={label}>Photos <span className="font-normal text-gray-400">· the first photo is the cover · up to 20</span></label>
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                {form.photos.map((src, i) => (
                  <div key={src} className="group relative aspect-square overflow-hidden rounded-lg bg-gray-100">
                    <img src={src} alt="" className="h-full w-full object-cover" />
                    {i === 0
                      ? <span className="absolute left-1.5 top-1.5 rounded bg-secondary px-1.5 py-0.5 text-[10px] font-bold text-white">Cover</span>
                      : <button type="button" onClick={()=>makeCover(i)} className="absolute left-1.5 top-1.5 rounded bg-white/90 px-1.5 py-0.5 text-[10px] font-semibold text-primary">Make cover</button>}
                    <button type="button" onClick={()=>dropPhoto(i)} aria-label="Remove photo"
                      className="absolute right-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-black/60 text-white hover:bg-red-600">×</button>
                  </div>
                ))}
                {Array.from({ length: uploading }).map((_, i) => (
                  <div key={`u${i}`} className="flex aspect-square items-center justify-center rounded-lg bg-gray-100">
                    <div className="h-5 w-5 animate-spin rounded-full border-2 border-primary border-t-transparent" />
                  </div>
                ))}
                {form.photos.length + uploading < 20 && (
                  <label className="flex aspect-square cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 text-gray-500 transition-colors hover:border-secondary hover:text-secondary-dark">
                    <span className="text-2xl leading-none">+</span>
                    <span className="mt-1 text-[11px] font-semibold">Add photos</span>
                    <input type="file" accept="image/jpeg,image/png,image/webp,image/gif" multiple className="sr-only"
                      onChange={e=>{ addPhotos(e.target.files); e.target.value=''; }} />
                  </label>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <input type="checkbox" id="pub" checked={form.published} onChange={e=>setForm(f=>({...f,published:e.target.checked}))} className="w-4 h-4 accent-secondary" />
              <label htmlFor="pub" className="text-xs text-gray-600">Publish on the website now</label>
            </div>

            <button type="submit" disabled={saving || uploading > 0} className="btn btn-primary text-sm py-2.5 px-6 disabled:opacity-50">
              {uploading > 0 ? 'Uploading photos…' : saving ? 'Saving…' : editingId ? 'Save changes' : form.published ? 'Publish' : 'Save as draft'}
            </button>
            {editingId && (
              <button type="button" onClick={closeForm} className="ml-2 text-sm font-semibold text-gray-500 hover:text-primary">Cancel</button>
            )}
          </form>
        </div>
      )}

      {!items.length ? <Empty msg="No posts yet. Add your first event." /> : (
        <div className="space-y-2">
          {items.map(a => {
            const thumb = a.featuredImage || a.images?.[0];
            return (
              <div key={a._id} className="card p-3 sm:p-4 flex flex-wrap sm:flex-nowrap items-center gap-3 sm:gap-4">
                {thumb
                  ? <img src={mediaUrl(thumb)} alt="" className="w-14 h-14 rounded-lg object-cover shrink-0" />
                  : <div className="w-14 h-14 rounded-lg bg-accent shrink-0" />}
                <div className="flex-grow min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-0.5">
                    <p className="text-sm font-semibold text-primary truncate">{a.title}</p>
                    {!a.published && <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-gray-100 text-gray-500">Hidden</span>}
                  </div>
                  <p className="text-xs text-gray-400">
                    {a.type === 'Event' ? 'Event' : 'News'} · {new Date(a.eventDate || a.createdAt).toLocaleDateString('en-GB')}
                    {(a.images?.length || 0) + (a.featuredImage ? 1 : 0) > 0 && ` · ${(a.images?.length || 0) + (a.featuredImage ? 1 : 0)} photos`}
                  </p>
                </div>
                <div className="flex w-full shrink-0 justify-end gap-1.5 sm:w-auto">
                  {a.published && <a href={`/news/${a.slug}`} target="_blank" rel="noreferrer" className="rounded-lg border border-gray-200 px-2.5 py-1.5 text-xs font-semibold text-primary hover:bg-cream">View</a>}
                  <button type="button" disabled={busy[a._id]} onClick={()=>startEdit(a)}
                    className="rounded-lg border border-gray-200 px-2.5 py-1.5 text-xs font-semibold text-primary hover:bg-cream disabled:opacity-50">
                    Edit
                  </button>
                  <button type="button" disabled={busy[a._id]} onClick={()=>togglePublished(a)}
                    className="rounded-lg border border-gray-200 px-2.5 py-1.5 text-xs font-semibold text-primary hover:bg-cream disabled:opacity-50">
                    {a.published ? 'Hide' : 'Publish'}
                  </button>
                  <button type="button" disabled={busy[a._id]} onClick={()=>remove(a)}
                    className="rounded-lg border border-red-200 px-2.5 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50 disabled:opacity-50">
                    Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

/* ══════════════════════════════════════════════════════════════════
   GALLERY TAB
══════════════════════════════════════════════════════════════════ */

/* ══════════════════════════════════════════════════════════════════
   RESOURCES TAB
══════════════════════════════════════════════════════════════════ */
/* Upload one file; returns { url, size } or throws with a readable message. */
const uploadFile = async (file, type, token) => {
  const fd = new FormData();
  fd.append('image', file);
  const res  = await fetch(`${API}/upload?type=${type}`, { method:'POST', headers:{ Authorization:`Bearer ${token}` }, body: fd });
  const data = await res.json().catch(() => ({}));
  if (!data.success) throw new Error(`${file.name}: ${data.message || 'upload failed'}`);
  return { url: mediaUrl(data.url), size: data.size };
};

const ResourcesTab = ({ token }) => {
  const KINDS = [
    { id:'PDF',   label:'Document (PDF)' },
    { id:'Video', label:'Video' },
    { id:'Photo', label:'Photos' },
    { id:'Link',  label:'Link' },
  ];
  const blank = { kind:'PDF', title:'', description:'', url:'', thumbnail:'', images:[], fileSize:null, published:true };
  const [items, setItems]       = useState([]);
  const [loading, setLoading]   = useState(true);
  const [form, setForm]         = useState(blank);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving]     = useState(false);
  const [uploading, setUploading] = useState(0);
  const [busy, setBusy]         = useState({});

  useEffect(() => {
    fetch(`${API}/resources?all=true`, { headers: ah(token) })
      .then(r=>r.json()).then(d=>{ if(d.success) setItems(d.data); }).finally(()=>setLoading(false));
  }, [token]);

  const closeForm = () => { setShowForm(false); setEditingId(null); setForm(blank); };
  const startEdit = (r) => {
    setForm({ kind:r.kind, title:r.title, description:r.description||'', url:r.url, thumbnail:r.thumbnail||'',
      images: r.images?.length ? r.images : (r.kind==='Photo' ? [r.url] : []), fileSize:r.fileSize ?? null, published:r.published });
    setEditingId(r._id); setShowForm(true); window.scrollTo({ top:0, behavior:'smooth' });
  };

  const withUpload = async (files, fn) => {
    const list = Array.from(files || []);
    setUploading(n => n + list.length);
    await Promise.all(list.map(async (file) => {
      try { await fn(file); } catch (err) { alert(err.message); } finally { setUploading(n => n - 1); }
    }));
  };
  const addPdf   = (files) => withUpload([files[0]].filter(Boolean), async (f) => {
    const { url, size } = await uploadFile(f, 'resources', token);
    setForm(x => ({ ...x, url, fileSize:size, title: x.title || f.name.replace(/\.pdf$/i,'').replace(/[-_]+/g,' ') }));
  });
  const addCover = (files) => withUpload([files[0]].filter(Boolean), async (f) => {
    const { url } = await uploadFile(f, 'resources', token);
    setForm(x => ({ ...x, thumbnail:url }));
  });
  const addPhotos = (files) => withUpload(Array.from(files).slice(0, 40 - form.images.length), async (f) => {
    const { url } = await uploadFile(f, 'resources', token);
    setForm(x => ({ ...x, images:[...x.images, url] }));
  });

  const ytId = (u='') => (String(u).match(/(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/i)||[])[1];

  const save = async (e) => {
    e.preventDefault();
    const payload = { kind:form.kind, title:form.title.trim(), description:form.description.trim(), published:form.published,
      url: form.kind==='Photo' ? form.images[0] : form.url.trim(),
      images: form.kind==='Photo' ? form.images : [],
      thumbnail: form.kind==='PDF' || form.kind==='Link' ? form.thumbnail : '',
      fileSize: form.kind==='PDF' ? form.fileSize : null };
    if (!payload.url) return alert(form.kind==='PDF' ? 'Please upload the PDF.' : form.kind==='Photo' ? 'Please add at least one photo.' : 'Please paste the link.');
    setSaving(true);
    const res  = await fetch(editingId ? `${API}/resources/${editingId}` : `${API}/resources`,
      { method: editingId ? 'PUT' : 'POST', headers: ah(token), body: JSON.stringify(payload) });
    const data = await res.json();
    if (data.success) {
      setItems(p => editingId ? p.map(x => x._id===editingId ? data.data : x) : [data.data, ...p]);
      closeForm();
    } else alert(data.message);
    setSaving(false);
  };

  const togglePublished = async (r) => {
    setBusy(b => ({ ...b, [r._id]:true }));
    const res  = await fetch(`${API}/resources/${r._id}`, { method:'PUT', headers: ah(token), body: JSON.stringify({ published: !r.published }) });
    const data = await res.json();
    if (data.success) setItems(p => p.map(x => x._id===r._id ? data.data : x)); else alert(data.message);
    setBusy(b => ({ ...b, [r._id]:false }));
  };
  const remove = async (r) => {
    if (!window.confirm(`Delete "${r.title}"? This cannot be undone.`)) return;
    setBusy(b => ({ ...b, [r._id]:true }));
    const res  = await fetch(`${API}/resources/${r._id}`, { method:'DELETE', headers: ah(token) });
    const data = await res.json();
    if (data.success) { setItems(p => p.filter(x => x._id!==r._id)); if (editingId===r._id) closeForm(); }
    else { alert(data.message); setBusy(b => ({ ...b, [r._id]:false })); }
  };

  const field = 'w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-secondary/40';
  const label = 'block text-xs font-semibold text-primary mb-1';
  const drop  = 'flex cursor-pointer items-center justify-center gap-2 rounded-lg border-2 border-dashed border-gray-300 px-4 py-5 text-sm font-semibold text-gray-500 transition-colors hover:border-secondary hover:text-secondary-dark';
  const thumbOf = (r) => r.thumbnail || (r.kind==='Photo' ? (r.images?.[0]||r.url) : r.kind==='Video' && ytId(r.url) ? `https://i.ytimg.com/vi/${ytId(r.url)}/default.jpg` : '');

  if (loading) return <Spinner />;
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-primary text-sm">Resources</h3>
        <button onClick={()=> showForm ? closeForm() : setShowForm(true)} className="btn btn-primary text-xs py-1.5 px-4">
          {showForm ? '− Close' : '+ Add Resource'}
        </button>
      </div>

      {showForm && (
        <div className="card p-5 mb-5">
          <form onSubmit={save} className="space-y-4">
            {editingId && <p className="text-sm font-bold text-primary">Editing: {items.find(x => x._id===editingId)?.title}</p>}
            <div className="flex flex-wrap gap-2">
              {KINDS.map(k => (
                <button key={k.id} type="button" onClick={()=>setForm(f=>({...f, kind:k.id}))}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold border transition-colors ${form.kind===k.id?'bg-primary text-white border-primary':'border-gray-200 text-gray-500 hover:border-primary hover:text-primary'}`}>
                  {k.label}
                </button>
              ))}
            </div>

            {form.kind === 'PDF' && (
              <div>
                <label className={label}>PDF document <span className="font-normal text-gray-400">· up to 25 MB</span></label>
                {form.url ? (
                  <div className="flex items-center gap-3 rounded-lg bg-cream px-4 py-3 text-sm">
                    <span className="rounded bg-red-600 px-1.5 py-0.5 text-[10px] font-bold text-white">PDF</span>
                    <a href={form.url} target="_blank" rel="noreferrer" className="flex-1 truncate font-semibold text-primary hover:underline">{form.url.split('/').pop()}</a>
                    <button type="button" onClick={()=>setForm(f=>({...f,url:'',fileSize:null}))} className="text-xs font-semibold text-red-600">Replace</button>
                  </div>
                ) : (
                  <label className={drop}>
                    {uploading ? 'Uploading…' : '+ Choose PDF'}
                    <input type="file" accept="application/pdf" className="sr-only" disabled={uploading>0} onChange={e=>{ addPdf(e.target.files); e.target.value=''; }} />
                  </label>
                )}
              </div>
            )}

            {(form.kind === 'Video' || form.kind === 'Link') && (
              <div>
                <label className={label}>{form.kind === 'Video' ? 'YouTube link' : 'Website address'}</label>
                <input type="url" required value={form.url} onChange={e=>setForm(f=>({...f,url:e.target.value}))}
                  placeholder={form.kind === 'Video' ? 'https://www.youtube.com/watch?v=…' : 'https://…'} className={field} />
                {form.kind === 'Video' && form.url && (ytId(form.url)
                  ? <img src={`https://i.ytimg.com/vi/${ytId(form.url)}/mqdefault.jpg`} alt="Video preview" className="mt-2 h-28 rounded-lg object-cover" />
                  : <p className="mt-1.5 text-xs text-amber-700">Not a YouTube link: visitors will be sent to this address to watch it.</p>)}
              </div>
            )}

            {form.kind === 'Photo' && (
              <div>
                <label className={label}>Photos <span className="font-normal text-gray-400">· the first photo is the cover · up to 40</span></label>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                  {form.images.map((src, i) => (
                    <div key={src} className="relative aspect-square overflow-hidden rounded-lg bg-gray-100">
                      <img src={src} alt="" className="h-full w-full object-cover" />
                      {i === 0
                        ? <span className="absolute left-1.5 top-1.5 rounded bg-secondary px-1.5 py-0.5 text-[10px] font-bold text-white">Cover</span>
                        : <button type="button" onClick={()=>setForm(f=>({...f,images:[f.images[i],...f.images.filter((_,j)=>j!==i)]}))} className="absolute left-1.5 top-1.5 rounded bg-white/90 px-1.5 py-0.5 text-[10px] font-semibold text-primary">Make cover</button>}
                      <button type="button" aria-label="Remove photo" onClick={()=>setForm(f=>({...f,images:f.images.filter((_,j)=>j!==i)}))}
                        className="absolute right-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-black/60 text-white hover:bg-red-600">×</button>
                    </div>
                  ))}
                  {Array.from({ length: uploading }).map((_, i) => (
                    <div key={`u${i}`} className="flex aspect-square items-center justify-center rounded-lg bg-gray-100">
                      <div className="h-5 w-5 animate-spin rounded-full border-2 border-primary border-t-transparent" />
                    </div>
                  ))}
                  {form.images.length + uploading < 40 && (
                    <label className="flex aspect-square cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 text-gray-500 transition-colors hover:border-secondary hover:text-secondary-dark">
                      <span className="text-2xl leading-none">+</span>
                      <span className="mt-1 text-[11px] font-semibold">Add photos</span>
                      <input type="file" accept="image/jpeg,image/png,image/webp,image/gif" multiple className="sr-only" onChange={e=>{ addPhotos(e.target.files); e.target.value=''; }} />
                    </label>
                  )}
                </div>
              </div>
            )}

            <div>
              <label className={label}>Title</label>
              <input required value={form.title} onChange={e=>setForm(f=>({...f,title:e.target.value}))} placeholder="e.g. Foundations of Discipleship — Study Guide" className={field} />
            </div>
            <div>
              <label className={label}>Short description <span className="font-normal text-gray-400">· optional</span></label>
              <textarea value={form.description} onChange={e=>setForm(f=>({...f,description:e.target.value}))} rows={3} maxLength={1000} className={`${field} resize-y`} />
            </div>

            {(form.kind === 'PDF' || form.kind === 'Link') && (
              <div>
                <label className={label}>Cover image <span className="font-normal text-gray-400">· optional{form.kind==='PDF' ? ', a book-style cover is used otherwise' : ''}</span></label>
                {form.thumbnail ? (
                  <div className="flex items-center gap-3">
                    <img src={form.thumbnail} alt="" className="h-16 w-24 rounded-lg object-cover" />
                    <button type="button" onClick={()=>setForm(f=>({...f,thumbnail:''}))} className="text-xs font-semibold text-red-600">Remove</button>
                  </div>
                ) : (
                  <label className={`${drop} py-3`}>
                    + Choose image
                    <input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={e=>{ addCover(e.target.files); e.target.value=''; }} />
                  </label>
                )}
              </div>
            )}

            <div className="flex items-center gap-2">
              <input type="checkbox" id="rpub" checked={form.published} onChange={e=>setForm(f=>({...f,published:e.target.checked}))} className="w-4 h-4 accent-secondary" />
              <label htmlFor="rpub" className="text-xs text-gray-600">Show on the website now</label>
            </div>

            <div className="flex items-center gap-3">
              <button type="submit" disabled={saving || uploading > 0} className="btn btn-primary text-sm py-2.5 px-6 disabled:opacity-50">
                {uploading > 0 ? 'Uploading…' : saving ? 'Saving…' : editingId ? 'Save changes' : 'Add resource'}
              </button>
              {editingId && <button type="button" onClick={closeForm} className="text-sm font-semibold text-gray-500 hover:text-primary">Cancel</button>}
            </div>
          </form>
        </div>
      )}

      {!items.length ? <Empty msg="No resources yet. Add a PDF, video, photos or a link." /> : (
        <div className="space-y-2">
          {items.map(r => (
            <div key={r._id} className="card p-3 sm:p-4 flex flex-wrap sm:flex-nowrap items-center gap-3 sm:gap-4">
              {thumbOf(r)
                ? <img src={mediaUrl(thumbOf(r))} alt="" className="w-14 h-14 rounded-lg object-cover shrink-0" />
                : <div className="w-14 h-14 rounded-lg bg-primary-dark shrink-0 flex items-center justify-center text-[10px] font-bold text-secondary-light">{r.kind}</div>}
              <div className="flex-grow min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-0.5">
                  <p className="text-sm font-semibold text-primary truncate">{r.title}</p>
                  {!r.published && <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-gray-100 text-gray-500">Hidden</span>}
                </div>
                <p className="text-xs text-gray-400">
                  {KINDS.find(k=>k.id===r.kind)?.label}
                  {r.kind==='Photo' && ` · ${r.images?.length || 1} photos`} · opened {r.downloads || 0}×
                </p>
              </div>
              <div className="flex w-full shrink-0 justify-end gap-1.5 sm:w-auto">
                <a href={mediaUrl(r.url)} target="_blank" rel="noreferrer" className="rounded-lg border border-gray-200 px-2.5 py-1.5 text-xs font-semibold text-primary hover:bg-cream">Open</a>
                <button type="button" disabled={busy[r._id]} onClick={()=>startEdit(r)} className="rounded-lg border border-gray-200 px-2.5 py-1.5 text-xs font-semibold text-primary hover:bg-cream disabled:opacity-50">Edit</button>
                <button type="button" disabled={busy[r._id]} onClick={()=>togglePublished(r)} className="rounded-lg border border-gray-200 px-2.5 py-1.5 text-xs font-semibold text-primary hover:bg-cream disabled:opacity-50">{r.published ? 'Hide' : 'Show'}</button>
                <button type="button" disabled={busy[r._id]} onClick={()=>remove(r)} className="rounded-lg border border-red-200 px-2.5 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50 disabled:opacity-50">Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

/* ══════════════════════════════════════════════════════════════════
   MESSAGES TAB
══════════════════════════════════════════════════════════════════ */
const MessagesTab = ({ token }) => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [expanded, setExpanded] = useState(null);

  useEffect(() => {
    fetch(`${API}/contact`, { headers: ah(token) })
      .then(r=>r.json()).then(d=>{ if(d.success) setMessages(d.data); }).finally(()=>setLoading(false));
  }, []);

  const markRead = async (id) => {
    const res  = await fetch(`${API}/contact/${id}/read`, { method:'PATCH', headers: ah(token) });
    const data = await res.json();
    if (data.success) setMessages(p=>p.map(m=>m._id===id ? {...m,status:'Read'} : m));
  };

  const setStatus = async (id, status) => {
    const res  = await fetch(`${API}/contact/${id}/status`, { method:'PATCH', headers: { ...ah(token), 'Content-Type':'application/json' }, body: JSON.stringify({ status }) });
    const data = await res.json();
    if (data.success) setMessages(p=>p.map(m=>m._id===id ? {...m,status} : m));
  };

  const del = async (id) => {
    if (!confirm('Delete this message?')) return;
    await fetch(`${API}/contact/${id}`, { method:'DELETE', headers: ah(token) });
    setMessages(p=>p.filter(m=>m._id!==id));
  };

  const unread = messages.filter(m=>m.status==='New').length;
  if (loading) return <Spinner />;
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-primary text-sm">Inbox</h3>
        <span className="text-xs text-gray-400">{messages.length} total{unread>0 && ` · `}{unread>0 && <span className="text-blue-600 font-bold">{unread} unread</span>}</span>
      </div>
      {!messages.length ? <Empty msg="No messages yet." /> : (
        <div className="space-y-3">
          {messages.map(m=>(
            <div key={m._id} className={`card overflow-hidden border-l-4 ${m.status==='New'?'border-l-blue-500':'border-l-transparent'}`}>
              <button onClick={()=>setExpanded(expanded===m._id?null:m._id)}
                className="w-full flex items-start justify-between p-4 text-left hover:bg-gray-50">
                <div className="flex-grow min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="font-bold text-sm text-primary">{m.fullName}</p>
                    <SBadge s={m.status} />
                  </div>
                  <p className="text-xs text-gray-400 mt-0.5">{m.email}{m.phone && ` · ${m.phone}`}</p>
                  <p className="text-xs text-secondary font-semibold mt-0.5">{m.subject}</p>
                  <p className="text-[11px] text-gray-300 mt-0.5">{new Date(m.createdAt).toLocaleDateString()}</p>
                </div>
                <svg className={`w-4 h-4 text-gray-400 shrink-0 mt-1 transition-transform ${expanded===m._id?'rotate-180':''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {expanded===m._id && (
                <div className="px-4 pb-4 border-t border-gray-100">
                  <p className="text-sm text-gray-700 leading-relaxed mt-3 whitespace-pre-wrap">{m.message}</p>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {m.status==='New' && (
                      <button onClick={()=>markRead(m._id)} className="btn bg-blue-600 text-white text-xs py-1.5 px-3 hover:bg-blue-700">Mark as Read</button>
                    )}
                    <a href={`mailto:${m.email}?subject=${encodeURIComponent(`Re: ${m.subject}`)}`} className="btn bg-accent text-primary text-xs py-1.5 px-3 hover:bg-accent-dark">Reply by Email</a>
                    {m.status!=='Responded' && (
                      <button onClick={()=>setStatus(m._id,'Responded')} className="btn bg-green-50 text-green-700 text-xs py-1.5 px-3 hover:bg-green-100">Mark Responded</button>
                    )}
                    <button onClick={()=>del(m._id)} className="btn bg-red-50 text-red-600 text-xs py-1.5 px-3 hover:bg-red-100">Delete</button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

/* ── Shared helpers ── */
const Spinner = () => (
  <div className="py-10 text-center"><div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" /></div>
);
const Empty = ({ msg }) => (
  <div className="card p-8 text-center text-gray-400 text-sm">{msg}</div>
);

/* ══════════════════════════════════════════════════════════════════
   MAIN DASHBOARD
══════════════════════════════════════════════════════════════════ */
const TABS = [
  { id:'Overview',      label:'Overview',      icon:'M4 5a1 1 0 011-1h4a1 1 0 011 1v5a1 1 0 01-1 1H5a1 1 0 01-1-1V5zm10 0a1 1 0 011-1h4a1 1 0 011 1v2a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 15a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1v-4zm10-3a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1h-4a1 1 0 01-1-1v-7z' },
  { id:'Registrations', label:'Registrations', icon:'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2' },
  { id:'Members',       label:'Members',       icon:'M17 20h5v-2a3 3 0 00-5.36-1.86M17 20H7m10 0v-2c0-.66-.13-1.28-.36-1.86M7 20H2v-2a3 3 0 015.36-1.86M7 20v-2c0-.66.13-1.28.36-1.86m0 0a5 5 0 019.28 0M15 7a3 3 0 11-6 0 3 3 0 016 0z' },
  { id:'News',          label:'News & Events', icon:'M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z' },
  { id:'Gallery',       label:'Gallery',       icon:'M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z' },
  { id:'Resources',     label:'Resources',     icon:'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253' },
  { id:'Messages',      label:'Messages',      icon:'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z' },
];

const GROUPS = [
  { title: 'Dashboard', ids: ['Overview'] },
  { title: 'People',  ids: ['Registrations', 'Members', 'Messages'] },
  { title: 'Content', ids: ['News', 'Gallery', 'Resources'] },
];

const BLURBS = {
  Overview:      'Here’s what’s happening across the ministry today.',
  Registrations: 'Review and approve programme applications.',
  Members:       'Everyone with an account: who joined and when they last signed in.',
  Messages:      'Messages sent through the contact form.',
  News:          'Publish news, events and announcements.',
  Gallery:       'Upload, arrange and remove photos shown on the website.',
  Resources:     'Share PDFs, videos, albums and links.',
};

const NavIcon = ({ d, className = 'h-[18px] w-[18px]' }) => (
  <svg className={className} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d={d} />
  </svg>
);

const AdminDashboard = () => {
  const { user, token } = useAuth();
  const [params, setParams] = useSearchParams();
  const tab = TABS.some((t) => t.id === params.get('tab')) ? params.get('tab') : 'Overview';
  const [menuOpen, setMenuOpen] = useState(false);
  const [unread, setUnread] = useState(0);
  const menuRef = useRef(null);

  const current = TABS.find((t) => t.id === tab);
  const select = (id) => {
    setParams(id === 'Overview' ? {} : { tab: id }, { replace: true });
    setMenuOpen(false);
    window.scrollTo({ top: 0 });
  };

  // Unread-message badge; refreshed whenever the section changes
  useEffect(() => {
    fetch(`${API}/contact`, { headers: ah(token) })
      .then((r) => r.json())
      .then((d) => { if (d.success) setUnread(d.data.filter((m) => m.status === 'New').length); })
      .catch(() => {});
  }, [tab, token]);

  useEffect(() => {
    const onDown = (e) => { if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false); };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, []);

  const today = new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

  const NavItem = ({ t }) => {
    const active = t.id === tab;
    return (
      <button type="button" onClick={() => select(t.id)} aria-current={active ? 'page' : undefined}
        className={`group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors ${
          active ? 'bg-primary text-white shadow-soft' : 'text-primary/75 hover:bg-cream hover:text-primary'
        }`}>
        <span className={active ? 'text-secondary-light' : 'text-primary/50 group-hover:text-primary'}><NavIcon d={t.icon} /></span>
        <span className="flex-1 text-left">{t.label}</span>
        {t.id === 'Messages' && unread > 0 && (
          <span className={`min-w-[1.4rem] rounded-full px-1.5 py-0.5 text-center text-[11px] font-bold ${active ? 'bg-secondary-light text-primary-dark' : 'bg-blue-600 text-white'}`}>{unread}</span>
        )}
      </button>
    );
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-cream lg:flex">

      {/* ── Sidebar (desktop) ── */}
      <aside className="sticky top-16 hidden h-[calc(100vh-4rem)] w-64 shrink-0 flex-col border-r border-gray-200 bg-white lg:flex">
        <nav className="flex-1 space-y-7 overflow-y-auto px-4 py-6" aria-label="Admin sections">
          {GROUPS.map((g) => (
            <div key={g.title}>
              <p className="mb-2 px-3 text-[11px] font-bold uppercase tracking-[0.16em] text-gray-400">{g.title}</p>
              <div className="space-y-1">
                {g.ids.map((id) => <NavItem key={id} t={TABS.find((t) => t.id === id)} />)}
              </div>
            </div>
          ))}
        </nav>
        <div className="border-t border-gray-100 px-5 py-4 text-xs text-gray-400">
          Melchizedeck Beams Ltd · Admin
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        {/* ── Section menu (mobile/tablet) ── */}
        <div className="sticky top-16 z-30 border-b border-gray-200 bg-white lg:hidden" ref={menuRef}>
          <div className="flex items-center gap-3 px-4 py-2.5">
            <button type="button" onClick={() => setMenuOpen((o) => !o)} aria-expanded={menuOpen} aria-controls="admin-menu"
              aria-label={menuOpen ? 'Close admin menu' : 'Open admin menu'}
              className="relative h-10 w-10 shrink-0 rounded-xl border border-gray-200 text-primary hover:bg-cream">
              <span className={`absolute left-2.5 right-2.5 h-0.5 rounded bg-current transition-all duration-300 ${menuOpen ? 'top-1/2 rotate-45' : 'top-[13px]'}`} />
              <span className={`absolute left-2.5 right-2.5 top-1/2 h-0.5 -translate-y-1/2 rounded bg-current transition-opacity ${menuOpen ? 'opacity-0' : ''}`} />
              <span className={`absolute left-2.5 right-2.5 h-0.5 rounded bg-current transition-all duration-300 ${menuOpen ? 'top-1/2 -rotate-45' : 'bottom-[13px]'}`} />
              {unread > 0 && !menuOpen && <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full bg-blue-600 ring-2 ring-white" aria-hidden="true" />}
            </button>
            <span className="flex min-w-0 items-center gap-2 text-primary">
              <span className="text-secondary-dark"><NavIcon d={current.icon} className="h-4 w-4" /></span>
              <span className="truncate text-[15px] font-semibold">{current.label}</span>
            </span>
          </div>
          {/* Compact dropdown, anchored under the menu button */}
          <div
            id="admin-menu"
            className={`absolute left-4 top-full z-40 mt-2 w-60 origin-top-left rounded-2xl bg-white p-1.5 shadow-lift ring-1 ring-primary/10 transition duration-200 ease-out ${
              menuOpen ? 'visible scale-100 opacity-100' : 'invisible scale-95 opacity-0'
            }`}
          >
            <span className="absolute -top-1.5 left-4 h-3 w-3 rotate-45 rounded-sm bg-white ring-1 ring-primary/10 [clip-path:polygon(0_0,100%_0,0_100%)]" aria-hidden="true" />
            <nav aria-label="Admin sections">
              {GROUPS.map((g, gi) => (
                <div key={g.title} className={gi ? 'mt-1 border-t border-gray-100 pt-1' : ''}>
                  {g.ids.map((id) => {
                    const t = TABS.find((x) => x.id === id);
                    const active = t.id === tab;
                    return (
                      <button key={id} type="button" onClick={() => select(id)} tabIndex={menuOpen ? 0 : -1} aria-current={active ? 'page' : undefined}
                        className={`relative flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-[13.5px] font-semibold transition-colors ${
                          active ? 'bg-primary text-white' : 'text-primary/80 hover:bg-cream hover:text-primary'
                        }`}>
                        {active && <span className="absolute left-0 top-1/2 h-4 w-[3px] -translate-y-1/2 rounded-r bg-secondary-light" aria-hidden="true" />}
                        <span className={active ? 'text-secondary-light' : 'text-primary/45'}><NavIcon d={t.icon} className="h-4 w-4" /></span>
                        <span className="flex-1 text-left">{t.label}</span>
                        {t.id === 'Messages' && unread > 0 && (
                          <span className={`min-w-[1.25rem] rounded-full px-1.5 text-center text-[11px] font-bold leading-5 ${active ? 'bg-secondary-light text-primary-dark' : 'bg-blue-600 text-white'}`}>{unread}</span>
                        )}
                      </button>
                    );
                  })}
                </div>
              ))}
            </nav>
          </div>
        </div>

        {/* ── Page heading ── */}
        <div className="px-4 pb-2 pt-6 sm:px-6 lg:px-10 lg:pt-8">
          <p className="text-xs font-medium text-gray-500">{today}</p>
          <h1 className="mt-1 text-2xl font-semibold md:text-[1.75rem]">{greeting(user?.name?.split(' ')[0])}</h1>
          <p className="mt-1 text-sm text-gray-500">{BLURBS[tab]}</p>
        </div>

        {/* ── Content ── */}
        <div className="px-4 py-6 sm:px-6 lg:px-10">
          <div className="mx-auto max-w-6xl">
            {tab==='Overview'      && <OverviewTab token={token} onNavigate={select} />}
            {tab==='Registrations' && <RegistrationsTab token={token} />}
            {tab==='Members'       && <MembersTab token={token} />}
            {tab==='News'          && <NewsTab token={token} />}
            {tab==='Gallery'       && <GalleryManager token={token} />}
            {tab==='Resources'     && <ResourcesTab token={token} />}
            {tab==='Messages'      && <MessagesTab token={token} />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
