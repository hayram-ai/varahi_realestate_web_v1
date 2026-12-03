import { ShieldCheck, BadgeCheck, Leaf, HandHeart } from 'lucide-react';
import { WHY_US } from '@/data/projects';

const ICONS = [BadgeCheck, ShieldCheck, Leaf, HandHeart];

export default function WhyUs() {
  return (
    <section id="why" className="section-pad relative overflow-hidden bg-ink-950">
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-brand-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold tracking-widest text-brand-400 uppercase">
            Why Varahi
          </span>
          <h2 className="mt-2 font-display text-3xl font-semibold text-white sm:text-4xl">
            Two decades. One promise.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-stone-400 sm:text-base">
            We build fewer projects, better. Every home we hand over carries the
            same four commitments.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_US.map((item, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-white/10 bg-white/5 p-6 transition duration-300 hover:-translate-y-1 hover:border-brand-500/40 hover:bg-white/10"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-500/15 text-brand-400">
                  <Icon size={22} />
                </div>
                <h3 className="mt-4 text-base font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-400">
                  {item.text}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
