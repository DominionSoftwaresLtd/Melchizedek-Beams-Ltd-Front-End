import { useState, useEffect, useCallback } from 'react';
import Reveal from '../common/Reveal';

const testimonials = [
  {
    id: '1',
    name: 'Sarah Mutua',
    programme: 'Virtuous Women Programme',
    quote: 'This programme transformed my understanding of my identity in Christ. I learned to walk in confidence as a daughter of the King.',
  },
  {
    id: '2',
    name: 'James Omondi',
    programme: 'Leadership Cohort',
    quote: 'The Leadership Cohort challenged me to step up as a spiritual leader in my home. The accountability relationships formed have been invaluable.',
  },
  {
    id: '3',
    name: 'Ruth Wambui',
    programme: 'Foundations of Faith',
    quote: "My prayer life went to a completely new level. I learned to pray with authority and have seen real breakthrough in areas I'd interceded for years.",
  },
];

const Arrow = ({ d }) => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={d} />
  </svg>
);

const Testimonials = () => {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused]   = useState(false);
  const count = testimonials.length;

  const go = useCallback((dir) => setCurrent((c) => (c + dir + count) % count), [count]);

  useEffect(() => {
    if (paused) return undefined;
    const id = setInterval(() => go(1), 7000);
    return () => clearInterval(id);
  }, [paused, go]);

  const t = testimonials[current];

  return (
    <section className="section bg-cream">
      <div className="container-custom">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="eyebrow justify-center mb-4">Testimonies</p>
          <h2 className="section-title">Lives transformed</h2>
        </div>

        <Reveal
          className="mx-auto max-w-3xl rounded-2xl bg-white p-8 md:p-12 shadow-lift"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div aria-live="polite" className="min-h-[15rem] md:min-h-[12rem]">
            <blockquote key={t.id} className="animate-fade-up">
              <p className="font-display text-5xl leading-none text-secondary-light" aria-hidden="true">&ldquo;</p>
              <p className="mt-2 text-lg md:text-xl italic leading-relaxed text-gray-700">{t.quote}</p>
              <footer className="mt-8 flex items-center gap-4 border-t border-gray-100 pt-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-sm font-semibold text-white">
                  {t.name.split(' ').map((n) => n[0]).join('')}
                </span>
                <span>
                  <span className="block font-semibold text-primary">{t.name}</span>
                  <span className="block text-sm text-gray-500">{t.programme}</span>
                </span>
              </footer>
            </blockquote>
          </div>

          <div className="mt-8 flex items-center justify-between gap-5">
            <div className="flex gap-2">
              {testimonials.map((item, i) => (
                <button key={item.id} type="button" onClick={() => setCurrent(i)} aria-label={`Show testimonial ${i + 1}`} aria-current={i === current}
                  className={`h-2 rounded-full transition-all duration-300 ${i === current ? 'w-8 bg-secondary-light' : 'w-2 bg-gray-300 hover:bg-gray-400'}`} />
              ))}
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={() => go(-1)} aria-label="Previous testimonial"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 text-primary transition-colors hover:bg-primary hover:text-white">
                <Arrow d="M15 19l-7-7 7-7" />
              </button>
              <button type="button" onClick={() => go(1)} aria-label="Next testimonial"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 text-primary transition-colors hover:bg-primary hover:text-white">
                <Arrow d="M9 5l7 7-7 7" />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Testimonials;
