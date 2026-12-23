import { useState, useEffect, useRef, useCallback } from 'react';
import { API, mediaUrl } from '../../lib/api';

const MAX_MB = 10;
const TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

const Arrow = ({ dir }) => (
  <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d={dir === 'left' ? 'M15 19l-7-7 7-7' : 'M9 5l7 7-7 7'} />
  </svg>
);

/**
 * Admin gallery: upload images, drag (or use arrows) to arrange, delete.
 * The order here is exactly the order on the public Gallery page.
 */
const GalleryManager = ({ token }) => {
  const [items, setItems]       = useState([]);
  const [loading, setLoading]   = useState(true);
  const [uploads, setUploads]   = useState([]); // { id, name, preview, error? }
  const [saveState, setSaveState] = useState('idle'); // idle | saving | saved | error
  const [dragId, setDragId]     = useState(null);
  const [overId, setOverId]     = useState(null);
  const [confirmId, setConfirmId] = useState(null);
  const [dropping, setDropping] = useState(false);
  const [notice, setNotice]     = useState('');
  const fileRef  = useRef(null);
  const saveTimer = useRef(null);

  useEffect(() => {
    fetch(`${API}/gallery`)
      .then((r) => r.json())
      .then((d) => { if (d.success) setItems(d.data); })
      .finally(() => setLoading(false));
  }, []);

  // Save the arrangement shortly after the last move
  const queueSave = useCallback((list) => {
    clearTimeout(saveTimer.current);
    setSaveState('saving');
    saveTimer.current = setTimeout(async () => {
      try {
        const res = await fetch(`${API}/gallery/order`, {
          method: 'PUT',
          headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
          body: JSON.stringify({ ids: list.map((i) => i._id) }),
        });
        const data = await res.json();
        setSaveState(data.success ? 'saved' : 'error');
      } catch {
        setSaveState('error');
      }
    }, 600);
  }, [token]);

  useEffect(() => () => clearTimeout(saveTimer.current), []);

  const move = (from, to) => {
    if (to < 0 || to >= items.length || from === to) return;
    const next = [...items];
    const [it] = next.splice(from, 1);
    next.splice(to, 0, it);
    setItems(next);
    queueSave(next);
  };

  // ── Upload ──
  const addFiles = async (fileList) => {
    const files = [...fileList];
    const bad = files.filter((f) => !TYPES.includes(f.type) || f.size > MAX_MB * 1048576);
    const good = files.filter((f) => !bad.includes(f));
    setNotice(bad.length ? `${bad.length} file${bad.length > 1 ? 's were' : ' was'} skipped: only JPG, PNG, WebP or GIF images under ${MAX_MB} MB.` : '');

    const pending = good.map((f) => ({ id: `${Date.now()}-${Math.random()}`, name: f.name, preview: URL.createObjectURL(f), file: f }));
    setUploads((u) => [...pending, ...u]);

    for (const p of pending) {
      try {
        const fd = new FormData();
        fd.append('image', p.file);
        const up = await fetch(`${API}/upload?type=gallery`, { method: 'POST', headers: { Authorization: `Bearer ${token}` }, body: fd }).then((r) => r.json());
        if (!up.success) throw new Error(up.message || 'Upload failed');
        const saved = await fetch(`${API}/gallery`, {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
          body: JSON.stringify({ imageUrl: up.url }),
        }).then((r) => r.json());
        if (!saved.success) throw new Error(saved.message || 'Could not add to gallery');
        setItems((list) => [saved.data, ...list]);
        setUploads((u) => u.filter((x) => x.id !== p.id));
        URL.revokeObjectURL(p.preview);
      } catch (err) {
        setUploads((u) => u.map((x) => (x.id === p.id ? { ...x, error: err.message } : x)));
      }
    }
  };

  const remove = async (id) => {
    const res = await fetch(`${API}/gallery/${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } });
    const data = await res.json().catch(() => ({}));
    if (data.success) setItems((list) => list.filter((i) => i._id !== id));
    else setNotice(data.message || 'Could not delete that image.');
    setConfirmId(null);
  };

  const onDropZone = (e) => {
    e.preventDefault();
    setDropping(false);
    if (e.dataTransfer.files?.length) addFiles(e.dataTransfer.files);
  };

  return (
    <div className="space-y-6">
      {/* Heading row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-primary">Gallery</h3>
          <p className="text-sm text-gray-500">
            {items.length} photo{items.length === 1 ? '' : 's'} · drag to rearrange, the order here is the order on the website.
          </p>
        </div>
        <span className={`text-xs font-semibold ${saveState === 'error' ? 'text-red-600' : 'text-gray-400'}`} aria-live="polite">
          {saveState === 'saving' && 'Saving order…'}
          {saveState === 'saved' && '✓ Order saved'}
          {saveState === 'error' && 'Order not saved, try again'}
        </span>
      </div>

      {/* Upload zone */}
      <div
        onDragOver={(e) => { if (e.dataTransfer.types.includes('Files')) { e.preventDefault(); setDropping(true); } }}
        onDragLeave={() => setDropping(false)}
        onDrop={onDropZone}
        className={`flex flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed px-6 py-9 text-center transition-colors ${
          dropping ? 'border-secondary bg-secondary-50' : 'border-gray-300 bg-white'
        }`}
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-secondary-light">
          <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.59-4.59a2 2 0 012.82 0L16 16m-2-2l1.59-1.59a2 2 0 012.82 0L20 14M14 8h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
        </span>
        <div>
          <p className="font-semibold text-primary">Drop photos here to upload</p>
          <p className="mt-0.5 text-sm text-gray-500">JPG, PNG, WebP or GIF · up to {MAX_MB} MB each · several at once</p>
        </div>
        <button type="button" onClick={() => fileRef.current?.click()} className="btn btn-secondary px-5 py-2.5 text-sm">Choose photos</button>
        <input ref={fileRef} type="file" accept={TYPES.join(',')} multiple className="hidden"
          onChange={(e) => { addFiles(e.target.files); e.target.value = ''; }} />
      </div>

      {notice && (
        <div role="alert" className="flex items-start justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          {notice}
          <button type="button" onClick={() => setNotice('')} className="font-semibold">Dismiss</button>
        </div>
      )}

      {/* Grid */}
      {loading ? (
        <div className="py-16 text-center"><div className="mx-auto h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent" /></div>
      ) : !items.length && !uploads.length ? (
        <div className="card p-10 text-center text-sm text-gray-500">No photos yet. Upload the first one above.</div>
      ) : (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {uploads.map((u) => (
            <li key={u.id} className="relative aspect-[4/3] overflow-hidden rounded-xl bg-gray-100 ring-1 ring-gray-200">
              <img src={u.preview} alt="" className={`h-full w-full object-cover ${u.error ? 'opacity-40' : 'opacity-60'}`} />
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-3 text-center">
                {u.error ? (
                  <>
                    <p className="rounded-md bg-white/90 px-2 py-1 text-[11px] font-semibold text-red-600">{u.error}</p>
                    <button type="button" onClick={() => setUploads((x) => x.filter((y) => y.id !== u.id))} className="rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-primary shadow">Dismiss</button>
                  </>
                ) : (
                  <>
                    <span className="h-6 w-6 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden="true" />
                    <p className="text-[11px] font-semibold text-white drop-shadow">Uploading…</p>
                  </>
                )}
              </div>
            </li>
          ))}

          {items.map((img, i) => (
            <li
              key={img._id}
              draggable={confirmId !== img._id}
              onDragStart={(e) => { setDragId(img._id); e.dataTransfer.effectAllowed = 'move'; }}
              onDragEnter={() => dragId && setOverId(img._id)}
              onDragOver={(e) => { if (dragId) e.preventDefault(); }}
              onDrop={(e) => {
                e.preventDefault();
                if (!dragId) return;
                move(items.findIndex((x) => x._id === dragId), i);
                setDragId(null); setOverId(null);
              }}
              onDragEnd={() => { setDragId(null); setOverId(null); }}
              className={`group relative aspect-[4/3] cursor-grab overflow-hidden rounded-xl bg-gray-100 ring-1 transition-all active:cursor-grabbing ${
                dragId === img._id ? 'scale-95 opacity-40 ring-gray-200' : overId === img._id && dragId ? 'ring-2 ring-secondary ring-offset-2' : 'ring-gray-200 hover:shadow-lift'
              }`}
            >
              <img src={mediaUrl(img.imageUrl)} alt={img.title || `Gallery photo ${i + 1}`} loading="lazy" draggable="false"
                className="h-full w-full select-none object-cover" />

              {/* Position */}
              <span className="absolute left-2 top-2 rounded-md bg-black/55 px-1.5 py-0.5 text-[11px] font-bold text-white backdrop-blur-sm">{i + 1}</span>

              {confirmId === img._id ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-primary-dark/85 p-3 text-center backdrop-blur-[2px]">
                  <p className="text-xs font-semibold text-white">Delete this photo from the gallery?</p>
                  <div className="flex gap-2">
                    <button type="button" onClick={() => remove(img._id)} className="rounded-full bg-red-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-red-700">Delete</button>
                    <button type="button" onClick={() => setConfirmId(null)} className="rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-white/25">Cancel</button>
                  </div>
                </div>
              ) : (
                <>
                  {/* Delete */}
                  <button type="button" onClick={() => setConfirmId(img._id)} aria-label={`Delete photo ${i + 1}`}
                    className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-red-600 shadow transition-opacity hover:bg-red-600 hover:text-white sm:opacity-0 sm:group-hover:opacity-100 sm:focus:opacity-100">
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.87 12.14A2 2 0 0116.13 21H7.87a2 2 0 01-2-1.86L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                  </button>

                  {/* Move (always visible on touch screens, on hover with a mouse) */}
                  <div className="absolute inset-x-2 bottom-2 flex justify-between transition-opacity sm:opacity-0 sm:group-hover:opacity-100 sm:focus-within:opacity-100">
                    <button type="button" onClick={() => move(i, i - 1)} disabled={i === 0} aria-label={`Move photo ${i + 1} earlier`}
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-primary shadow hover:bg-white disabled:opacity-0"><Arrow dir="left" /></button>
                    <button type="button" onClick={() => move(i, i + 1)} disabled={i === items.length - 1} aria-label={`Move photo ${i + 1} later`}
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-primary shadow hover:bg-white disabled:opacity-0"><Arrow dir="right" /></button>
                  </div>
                </>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default GalleryManager;
