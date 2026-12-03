import { Phone, Mail, MapPin } from 'lucide-react';
import { CONTACT_EMAILS, NAV_LINKS, PHONE, PROJECTS } from '@/data/projects';
import { Link } from '@/components/Router';

export default function Footer() {
  return (
    <footer className="bg-ink-950 text-stone-400">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-10">
        <div>
          <Link to="/" className="inline-flex items-center rounded-lg bg-white px-2">
            <span className="flex h-12 items-center">
              <img
                src={`${import.meta.env.BASE_URL}varahi-logo.png`}
                alt="Varahi Housing & Properties"
                className="h-12 w-auto object-contain"
              />
            </span>
          </Link>
          <p className="mt-4 text-sm leading-relaxed">
            Premium apartments, villas and plotted communities across Chennai —
            built on two decades of trust and delivered on time.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-bold tracking-wider text-white uppercase">
            Quick links
          </h4>
          <ul className="mt-4 space-y-2.5">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <Link to={l.href} className="text-sm transition hover:text-brand-300">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold tracking-wider text-white uppercase">
            Our projects
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            {PROJECTS.map((project) => (
              <li key={project.id}>
                <Link to={`/properties/${project.id}`} className="transition hover:text-brand-300">
                  {project.name} — {project.location.split(',')[0]}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold tracking-wider text-white uppercase">
            Reach us
          </h4>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-start gap-2.5">
              <MapPin size={16} className="mt-0.5 shrink-0 text-brand-400" />
              Varahi Towers, GST Road, Chennai 600032
            </li>
            <li className="flex items-center gap-2.5">
              <Phone size={16} className="shrink-0 text-brand-400" />
              <a
                href={`tel:${PHONE.replace(/\s/g, '')}`}
                className="transition hover:text-brand-300"
              >
                {PHONE}
              </a>
            </li>
            {CONTACT_EMAILS.map(({ label, email }) => (
              <li key={email} className="flex items-center gap-2.5">
                <Mail size={16} className="shrink-0 text-brand-400" />
                <a href={`mailto:${email}`} className="transition hover:text-brand-300">
                  <span className="mr-1.5 text-stone-500">{label}:</span>
                  {email}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs sm:flex-row sm:px-6 lg:px-10">
          <span>© {new Date().getFullYear()} Varahi Developers. All rights reserved.</span>
          <span>RERA registered · TN/29/Building/2025</span>
        </div>
      </div>
    </footer>
  );
}
