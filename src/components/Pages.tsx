import { useEffect, useState, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, BedDouble, Check, ChevronLeft, ChevronRight, MapPin, Phone, Ruler, Star } from 'lucide-react';
import { Link } from '@/components/Router';
import { PROJECTS, type Project } from '@/data/projects';

export function PageHeading({
  eyebrow,
  title,
  linkTo,
  linkLabel,
}: {
  eyebrow: string;
  title: string;
  linkTo?: string;
  linkLabel?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-ink-950 px-4 py-16 text-center sm:px-6 sm:py-20">
      <div className="pointer-events-none absolute -left-20 -top-32 h-72 w-72 rounded-full bg-brand-500/20 blur-3xl" />
      <div className="relative mx-auto max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-300">{eyebrow}</p>
        <h1 className="mt-4 font-display text-3xl font-semibold leading-tight text-white sm:text-5xl">
          {title}
        </h1>
        {linkTo && linkLabel && (
          <Link to={linkTo} className="btn-primary mt-7">
            {linkLabel}
            <ArrowRight size={16} />
          </Link>
        )}
      </div>
    </section>
  );
}

export function HomePage() {
  const [propertyType, setPropertyType] = useState<'All homes' | Project['type']>('All homes');
  const featured = (propertyType === 'All homes'
    ? PROJECTS
    : PROJECTS.filter((project) => project.type === propertyType)
  ).slice(0, 3);

  return (
    <>
      <HomeHero />
      <section className="home-trust-strip">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-y-7 px-6 py-10 sm:grid-cols-4 sm:py-12">
          {[
            { value: '20+', label: 'Years building trust' },
            { value: '45+', label: 'Communities delivered' },
            { value: '6M+', label: 'Square feet built' },
            { value: '12K+', label: 'Families at home' },
          ].map(({ value, label }, index) => (
            <div key={label} className="home-stat" style={{ animationDelay: `${index * 100}ms` }}>
              <span>{value}</span>
              <p>{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="featured-homes" className="home-properties-section">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
          <div className="home-section-heading">
            <div>
              <span className="home-eyebrow">Find your place</span>
              <h2 className="home-section-title">A little more you.</h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-stone-500 sm:text-lg">
                Thoughtfully made spaces for all the life that happens inside them.
              </p>
            </div>
            <Link to="/properties" className="home-text-link">
              Explore all homes <ArrowRight size={17} />
            </Link>
          </div>

          <div className="home-filter-row" aria-label="Filter homes by type">
            {(['All homes', 'Apartments', 'Villas', 'Plotted'] as const).map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setPropertyType(type)}
                aria-pressed={propertyType === type}
                className={`home-filter ${propertyType === type ? 'home-filter-active' : ''}`}
              >
                {type}
              </button>
            ))}
            <span className="ml-auto hidden text-sm text-stone-400 sm:inline">
              {featured.length} {featured.length === 1 ? 'community' : 'communities'}
            </span>
          </div>

          <div className="home-property-grid">
            {featured.map((project) => <PropertyCard key={project.id} project={project} />)}
          </div>

          <div className="mt-10 flex justify-center sm:mt-14">
            <Link to="/properties" className="home-secondary-button">
              View every community <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <section className="home-conversation">
        <div className="home-conversation-image" />
        <div className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
          <div className="max-w-2xl">
            <span className="home-eyebrow text-white/65">The next chapter starts here</span>
            <h2 className="mt-5 text-4xl font-semibold leading-[1.05] tracking-[-0.045em] text-white sm:text-6xl">
              Make room for <span className="text-white/60">what matters.</span>
            </h2>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-white/70 sm:text-lg">
              A good home starts with a good conversation. Tell us what you’re looking for—we’ll help you find it.
            </p>
            <Link to="/contact" className="home-light-button mt-9">
              Let’s find your home <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

function HomeHero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [propertyType, setPropertyType] = useState<'All' | Project['type']>('All');
  const slides = propertyType === 'All'
    ? PROJECTS.slice(0, 4)
    : PROJECTS.filter((project) => project.type === propertyType);
  const active = slides[activeIndex];

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(
      () => setActiveIndex((index) => (index + 1) % slides.length),
      5500,
    );
    return () => window.clearInterval(timer);
  }, [slides.length, propertyType]);

  const changeType = (type: 'All' | Project['type']) => {
    setPropertyType(type);
    setActiveIndex(0);
  };
  const moveSlide = (step: number) => {
    setActiveIndex((index) => (index + step + slides.length) % slides.length);
  };

  return (
    <section className="home-hero">
      <div className="home-hero-glow" />
      <div className="mx-auto grid min-h-[calc(100svh-4rem)] max-w-[1440px] items-center gap-12 px-5 pb-12 pt-12 sm:px-8 sm:pb-16 sm:pt-16 lg:grid-cols-[0.88fr_1.12fr] lg:gap-16 lg:px-14">
        <div className="home-hero-copy">
          <span className="home-eyebrow"><span className="home-eyebrow-dot" /> Chennai, made more livable</span>
          <h1 className="home-hero-title">
            Find your <span>kind of</span> home.
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-stone-500 sm:text-lg">
            Thoughtful homes. Beautifully considered. Find a place in Chennai that feels like it was made for you.
          </p>

          <div className="mt-8">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-stone-400">I’m looking for</p>
            <div className="flex flex-wrap gap-2" aria-label="Choose a property type">
              {(['All', 'Apartments', 'Villas', 'Plotted'] as const).map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => changeType(type)}
                  aria-pressed={propertyType === type}
                  className={`home-filter ${propertyType === type ? 'home-filter-active' : ''}`}
                >
                  {type === 'All' ? 'Anything' : type}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link to={`/properties/${active.id}`} className="home-primary-button">
              Meet {active.name} <ArrowRight size={17} />
            </Link>
            <Link to="/properties" className="home-text-link">
              Browse all <ArrowRight size={16} />
            </Link>
          </div>

          <div className="mt-10 flex items-center gap-3 text-sm text-stone-400">
            <div className="flex -space-x-2">
              {PROJECTS.slice(0, 3).map((project) => (
                <img key={project.id} src={project.image} alt="" className="h-8 w-8 rounded-full border-2 border-[#f8f8f6] object-cover" />
              ))}
            </div>
            <span>Real homes. Thoughtfully made in Chennai.</span>
          </div>
        </div>

        <div className="home-hero-visual">
          <div className="home-hero-image-wrap">
            <img
              key={active.id}
              src={active.image}
              alt={`${active.name}, ${active.location}`}
              className="home-hero-image"
            />
            <div className="home-image-shade" />
            <div className="home-image-topline">
              <span className="home-live-dot" />
              <span>{active.status}</span>
              <span className="ml-auto">{active.type}</span>
            </div>
            <Link to={`/properties/${active.id}`} className="home-image-caption">
              <div>
                <span className="text-sm text-white/75">{active.location}</span>
                <h2>{active.name}</h2>
                <span className="mt-2 inline-flex items-center gap-1.5 text-sm text-white/80">
                  From {active.price} <ArrowRight size={15} />
                </span>
              </div>
              <span className="home-image-open"><ArrowRight size={19} /></span>
            </Link>
          </div>

          <div className="home-gallery-controls">
            <div className="flex items-center gap-2">
              {slides.map((slide, index) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Show ${slide.name}`}
                  aria-pressed={activeIndex === index}
                  className={`home-gallery-dot ${activeIndex === index ? 'home-gallery-dot-active' : ''}`}
                />
              ))}
              <span className="ml-2 text-xs tabular-nums text-stone-400">
                {String(activeIndex + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
              </span>
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={() => moveSlide(-1)} aria-label="Previous home" className="home-gallery-arrow"><ChevronLeft size={18} /></button>
              <button type="button" onClick={() => moveSlide(1)} aria-label="Next home" className="home-gallery-arrow"><ChevronRight size={18} /></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function PropertyCard({ project }: { project: Project }) {
  return (
    <article className="home-property-card group">
      <Link to={`/properties/${project.id}`} className="block">
        <div className="home-property-image-wrap">
          <img src={project.image} alt={`${project.name}, ${project.location}`} loading="lazy" className="home-property-image" />
          <span className="home-property-status">{project.status}</span>
          <span className="home-property-arrow"><ArrowRight size={18} /></span>
        </div>
        <div className="home-property-content">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="flex items-center gap-1.5 text-sm text-stone-400"><MapPin size={14} />{project.location}</p>
              <h3 className="mt-2 text-xl font-semibold tracking-[-0.03em] text-ink-950">{project.name}</h3>
            </div>
            <span className="home-property-type">{project.type}</span>
          </div>
          <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-stone-500">{project.description}</p>
          <div className="mt-5 flex items-center justify-between border-t border-stone-100 pt-4">
            <span className="text-sm font-semibold text-ink-900">{project.price}</span>
            <span className="text-xs text-stone-400">{project.config}</span>
          </div>
        </div>
      </Link>
    </article>
  );
}

export function PropertyDetail({ projectId }: { projectId: string }) {
  const project = PROJECTS.find(({ id }) => id === projectId);
  const [imageIndex, setImageIndex] = useState(0);

  if (!project) {
    return (
      <div className="px-4 pb-20 pt-16 text-center">
        <PageHeading eyebrow="Property not found" title="We couldn't find that property." linkTo="/properties" linkLabel="Browse all properties" />
      </div>
    );
  }

  const images = project.gallery.length ? project.gallery : [project.image];
  const moveGallery = (step: number) => setImageIndex((index) => (index + step + images.length) % images.length);
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${project.location}, Chennai`)}`;

  return (
    <>
      <section className="bg-white px-4 pb-12 pt-8 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-6xl">
          <Link to="/properties" className="inline-flex items-center gap-2 text-sm font-semibold text-ink-600 transition hover:text-brand-700">
            <ArrowLeft size={16} /> All properties
          </Link>
          <div className="mt-6 grid items-start gap-8 lg:grid-cols-[1.35fr_0.65fr]">
            <div className="min-w-0">
              <div className="relative overflow-hidden rounded-2xl bg-ink-100">
                <img key={images[imageIndex]} src={images[imageIndex]} alt={`${project.name} — view ${imageIndex + 1}`} className="aspect-[16/10] w-full object-cover" />
                <button type="button" onClick={() => moveGallery(-1)} aria-label="Previous property image" className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink-900 shadow hover:bg-white"><ChevronLeft size={21} /></button>
                <button type="button" onClick={() => moveGallery(1)} aria-label="Next property image" className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink-900 shadow hover:bg-white"><ChevronRight size={21} /></button>
                <span className="absolute bottom-3 right-3 rounded-full bg-ink-950/75 px-3 py-1 text-xs font-medium text-white">{imageIndex + 1} / {images.length}</span>
              </div>
              <div className="mt-3 grid grid-cols-4 gap-2 sm:gap-3">
                {images.map((image, index) => (
                  <button key={image} type="button" onClick={() => setImageIndex(index)} aria-label={`View image ${index + 1}`} aria-pressed={imageIndex === index} className={`overflow-hidden rounded-lg border-2 transition ${imageIndex === index ? 'border-brand-600' : 'border-transparent opacity-70 hover:opacity-100'}`}>
                    <img src={image} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            <aside className="rounded-2xl border border-ink-100 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-800">{project.type}</span>
                <span className="rounded-full bg-ink-50 px-3 py-1 text-xs font-semibold text-ink-700">{project.status}</span>
              </div>
              <h1 className="mt-4 font-display text-3xl font-semibold text-ink-950 sm:text-4xl">{project.name}</h1>
              <a href={mapUrl} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-start gap-2 text-sm text-ink-600 hover:text-brand-700">
                <MapPin size={17} className="mt-0.5 shrink-0 text-brand-600" />{project.location}<span className="text-xs text-stone-400">· Open map</span>
              </a>
              <p className="mt-5 text-2xl font-bold text-brand-800">{project.price}</p>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <InfoCard icon={<BedDouble size={17} />} label="Configuration" value={project.config} />
                <InfoCard icon={<Ruler size={17} />} label="Area" value={project.area} />
              </div>
              <div className="mt-5 rounded-xl bg-ink-50 p-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-ink-800">
                  <Star size={16} className="text-amber-500" />
                  Rating and reviews
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-stone-600">
                  {project.reviews.length
                    ? `${project.reviews.length} homeowner ${project.reviews.length === 1 ? 'story' : 'stories'} shared`
                    : 'No homeowner reviews published for this property yet.'}
                </p>
                <p className="mt-1 text-xs text-stone-500">Ratings will appear when verified reviews are available.</p>
              </div>
              <Link to={`/contact?property=${project.id}`} className="btn-primary mt-5 w-full">
                Enquire about this property <ArrowRight size={16} />
              </Link>
              <a href="tel:98848433334" className="mt-3 flex items-center justify-center gap-2 rounded-full border border-ink-200 px-5 py-3 text-sm font-semibold text-ink-800 transition hover:border-brand-500 hover:bg-brand-50">
                <Phone size={16} /> Call our team
              </a>
            </aside>
          </div>
        </div>
      </section>

      <section className="section-pad bg-ink-50">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_0.8fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-brand-700">About this property</p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-ink-950">A closer look at {project.name}</h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-700 sm:text-base">{project.description}</p>
            <h3 className="mt-8 font-display text-xl font-semibold text-ink-950">Property highlights</h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {project.highlights.map((item) => <li key={item} className="flex items-start gap-2.5 text-sm text-ink-700"><Check size={17} className="mt-0.5 shrink-0 text-brand-700" />{item}</li>)}
            </ul>
            <h3 className="mt-8 font-display text-xl font-semibold text-ink-950">Amenities and features</h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {project.amenities.map((item) => <li key={item} className="flex items-start gap-2.5 text-sm text-ink-700"><Check size={17} className="mt-0.5 shrink-0 text-brand-700" />{item}</li>)}
            </ul>
          </div>
          <div className="space-y-5">
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <h3 className="font-display text-xl font-semibold text-ink-950">Around the neighbourhood</h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">Explore everyday essentials and local connections near {project.location}.</p>
              <ul className="mt-5 space-y-3">
                {project.nearby.map((item) => <li key={item} className="flex items-center gap-2 text-sm text-ink-700"><MapPin size={16} className="text-brand-600" />{item}</li>)}
              </ul>
              <a href={mapUrl} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:text-brand-900">Explore the area <ArrowRight size={15} /></a>
            </div>
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <h3 className="font-display text-xl font-semibold text-ink-950">Resident feedback</h3>
              {project.reviews.length ? project.reviews.map((review) => (
                <blockquote key={review.name} className="mt-4 rounded-xl bg-ink-50 p-4">
                  <p className="text-sm leading-relaxed text-ink-700">&ldquo;{review.quote}&rdquo;</p>
                  <footer className="mt-3 text-xs font-semibold text-ink-800">{review.name} <span className="font-normal text-stone-500">· {review.role}</span></footer>
                </blockquote>
              )) : (
                <div className="mt-3">
                  <div className="flex gap-1 text-amber-500" aria-label="Ratings not yet available">
                    {Array.from({ length: 5 }, (_, index) => <Star key={index} size={17} />)}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-stone-600">Reviews and ratings will be added when genuine homeowner feedback becomes available.</p>
                </div>
              )}
              <Link to="/reviews" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:text-brand-900">More homeowner stories <ArrowRight size={15} /></Link>
            </div>
          </div>
        </div>
      </section>
      <section className="section-pad bg-white text-center">
        <div className="mx-auto max-w-2xl">
          <h2 className="font-display text-3xl font-semibold text-ink-950">Want to know more about {project.name}?</h2>
          <p className="mt-3 text-sm leading-relaxed text-stone-600 sm:text-base">Contact our team for current availability, detailed pricing and a property visit.</p>
          <Link to={`/contact?property=${project.id}`} className="btn-primary mt-6">Ask about this property <ArrowRight size={16} /></Link>
        </div>
      </section>
    </>
  );
}

function InfoCard({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-xl bg-ink-50 p-3">
      <span className="flex items-center gap-2 text-brand-700">{icon}<span className="text-xs font-medium text-stone-500">{label}</span></span>
      <p className="mt-2 text-sm font-semibold text-ink-900">{value}</p>
    </div>
  );
}
