import { useState, useEffect } from 'react';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const COMMUNITY_FILES = new Set([
  'bible-study-workshop.jpg',
  'church-planting-leadership.jpg',
  'community-outreach-certificate.jpg',
  'discipleship-graduation-certificate.jpg',
  'discipleship-study-tables.jpg',
  'fellowship-church-community.jpg',
  'leadership-conference-delegates.jpg',
  'leadership-training-delegates.jpg',
  'marketplace-conference-session.jpg',
  'ministry-leaders-dialogue.jpg',
  'ministry-leadership-group.jpg',
  'outreach-mentorship-field.jpg',
  'pastoral-mentorship-counsel.jpg',
  'prayer-anointing-commissioning.jpg',
  'pulpit-teaching-session.jpg',
  'word-ministry-podium.jpg',
  'word-study-fellowship-teaching.jpg',
  'youth-nurture-outreach.jpg',
]);

const FALLBACK_GALLERY = Array.from(COMMUNITY_FILES).map((file, idx) => ({
  _id: `fallback-${idx}`,
  title: file.replace(/\.jpg$/i, '').replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
  imageUrl: `/images/community/${file}`,
  caption: 'Moments of fellowship, discipleship, and community transformation.',
}));

const resolveImageUrl = (url = '') => {
  if (url.startsWith('/uploads/gallery/')) {
    const file = url.replace('/uploads/gallery/', '');
    if (COMMUNITY_FILES.has(file)) {
      return `/images/community/${file}`;
    }
  }
  return url;
};

const Gallery = () => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    fetch(`${API}/gallery`)
      .then((r) => r.json())
      .then((d) => {
        if (d.success && Array.isArray(d.data) && d.data.length > 0) {
          setImages(
            d.data.map((item) => ({
              ...item,
              imageUrl: resolveImageUrl(item.imageUrl),
            }))
          );
        } else {
          setImages(FALLBACK_GALLERY);
        }
      })
      .catch(() => setImages(FALLBACK_GALLERY))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF9F5]">

      {/* Compact Hero with Background Photo */}
      <section className="relative bg-primary py-6 md:py-8 text-white overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/community/fellowship-church-community.jpg')" }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0F383E]/90 via-[#0F383E]/80 to-[#0F383E]/90"
          aria-hidden="true"
        />
        <div className="container-custom relative z-10 text-center max-w-2xl mx-auto">
          <h1 className="text-white text-2xl sm:text-3xl md:text-4xl font-bold mb-1.5">Moments of Ministry</h1>
          <p className="text-white/80 text-xs sm:text-sm">
            Snapshots from our discipleship journey — programmes, conferences, fellowships, and community life.
          </p>
        </div>
      </section>

      {/* Responsive Photo Grid: 2 cols mobile -> 3 sm -> 4 lg -> 5 xl */}
      <section className="py-8 md:py-10">
        <div className="container-custom px-4">
          {loading ? (
            <div className="py-20 text-center">
              <div className="w-7 h-7 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
            </div>
          ) : images.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-400 text-sm">No images yet.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
              {images.map((img) => (
                <button
                  type="button"
                  key={img._id}
                  className="aspect-[4/3] w-full rounded-xl overflow-hidden cursor-pointer group relative bg-white border border-gray-200/80 shadow-sm hover:shadow-md transition-all text-left"
                  onClick={() => setLightbox(img)}
                >
                  <img
                    src={img.imageUrl}
                    alt={img.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.currentTarget.closest('button').style.display = 'none';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-2.5 sm:p-3">
                    <p className="text-white text-[11px] sm:text-xs font-semibold line-clamp-2">{img.title}</p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 bg-black/90 z-[200] flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            onClick={() => setLightbox(null)}
            className="absolute top-4 right-4 text-white/70 hover:text-white p-2"
            aria-label="Close preview"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <div onClick={(e) => e.stopPropagation()} className="max-w-3xl w-full">
            <img src={lightbox.imageUrl} alt={lightbox.title} className="w-full rounded-xl max-h-[80vh] object-contain" />
            <p className="text-white text-sm text-center mt-3 font-semibold">{lightbox.title}</p>
            {lightbox.caption && <p className="text-white/60 text-xs text-center mt-1">{lightbox.caption}</p>}
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;
