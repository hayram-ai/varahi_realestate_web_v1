import { useState, useEffect, useRef } from 'react';
import { Quote } from 'lucide-react';
import { TESTIMONIALS } from '@/data/projects';

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    timer.current = setInterval(
      () => setIndex((i) => (i + 1) % TESTIMONIALS.length),
      6000,
    );
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, []);

  const reset = (i: number) => {
    setIndex(i);
    if (timer.current) {
      clearInterval(timer.current);
      timer.current = setInterval(
        () => setIndex((n) => (n + 1) % TESTIMONIALS.length),
        6000,
      );
    }
  };

  const t = TESTIMONIALS[index];

  return (
    <section
      id="testimonials"
      className="section-pad bg-gradient-to-b from-stone-100 to-stone-50"
    >
      <div className="mx-auto max-w-3xl text-center">
        <span className="text-xs font-bold tracking-widest text-brand-600 uppercase">
          Testimonials
        </span>
        <h2 className="mt-2 font-display text-3xl font-semibold text-ink-900 sm:text-4xl">
          Families who found home
        </h2>

        <div className="mt-10 rounded-2xl bg-white p-7 shadow-lg shadow-stone-900/5 sm:p-10">
          <Quote size={32} className="mx-auto text-brand-500" />
          <p
            key={index}
            className="animate-fade-up mt-5 text-base leading-relaxed text-stone-700 sm:text-lg"
          >
            &ldquo;{t.quote}&rdquo;
          </p>
          <div className="mt-6">
            <div className="text-sm font-bold text-ink-900">{t.name}</div>
            <div className="mt-0.5 text-sm text-stone-500">{t.role}</div>
          </div>
        </div>

        <div className="mt-6 flex justify-center gap-2">
          {TESTIMONIALS.map((item, i) => (
            <button
              key={item.name}
              onClick={() => reset(i)}
              aria-label={`Show testimonial ${i + 1}`}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                i === index
                  ? 'w-8 bg-brand-600'
                  : 'w-2.5 bg-stone-300 hover:bg-stone-400'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
