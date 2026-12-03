import { useState } from 'react';
import { PROJECTS } from '@/data/projects';
import { PropertyCard } from '@/components/Pages';

const FILTERS = ['All', 'Apartments', 'Villas', 'Plotted'] as const;

export default function Projects() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('All');

  const visible =
    filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.type === filter);

  return (
    <section className="section-pad bg-stone-50">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <span className="text-xs font-bold tracking-widest text-brand-600 uppercase">
              Our properties
            </span>
            <h2 className="mt-2 font-display text-3xl font-semibold text-ink-900 sm:text-4xl">
              Find the address you deserve
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-stone-500 sm:text-base">
              From waterfront villas on ECR to smart apartments on OMR — every
              Varahi community is RERA-registered and built to our exacting
              standard.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition active:scale-95 ${
                  filter === f
                    ? 'bg-ink-900 text-white shadow-md'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p) => (
            <PropertyCard key={p.id} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
