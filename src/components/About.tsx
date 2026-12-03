import Reveal from './Reveal';
import { STATS } from '@/data/projects';

export default function About() {
  return (
    <section id="about" className="section-pad">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">
        <Reveal>
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/8089172/pexels-photo-8089172.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750"
              alt="Bright modern living room in a Varahi home"
              loading="lazy"
              className="aspect-[4/3] w-full rounded-2xl object-cover shadow-xl shadow-stone-900/10"
            />
            <img
              src="https://images.pexels.com/photos/8414418/pexels-photo-8414418.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750"
              alt="Resort-style swimming pool at a Varahi community"
              loading="lazy"
              className="absolute -bottom-8 -right-4 hidden w-2/5 rounded-2xl border-4 border-stone-50 object-cover shadow-xl sm:block"
            />
            <div className="absolute -left-3 -top-3 rounded-2xl bg-brand-600 px-5 py-4 text-white shadow-lg">
              <div className="font-display text-2xl font-bold">20+</div>
              <div className="text-xs font-medium opacity-90">Years of trust</div>
            </div>
          </div>
        </Reveal>

        <Reveal className="sm:pl-4">
          <span className="text-xs font-bold tracking-widest text-brand-600 uppercase">
            About Varahi
          </span>
          <h2 className="mt-2 font-display text-3xl font-semibold text-ink-900 sm:text-4xl">
            Building Chennai, one honest home at a time
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-stone-600 sm:text-base">
            Founded in 2005, Varahi Developers has grown from a single
            neighbourhood project into one of Chennai&apos;s most trusted
            builders — with 45+ delivered communities spanning apartments,
            villas and plotted developments.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-stone-600 sm:text-base">
            We remain a family-run company on purpose. Every project is built as
            if our own family will live in it: verified legal titles, honest
            price sheets, quality that our engineers personally sign off, and
            handovers on the date we promise.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-4">
            {STATS.map((s) => (
              <div
                key={s.label}
                className="rounded-xl border border-stone-100 bg-white p-4 shadow-sm"
              >
                <div className="font-display text-xl font-semibold text-brand-700 sm:text-2xl">
                  {s.value}
                </div>
                <div className="mt-0.5 text-xs font-medium text-stone-500 sm:text-sm">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
