import { useState } from 'react';
import { Menu, X, Phone, Moon, Sun } from 'lucide-react';
import { NAV_LINKS, PHONE } from '@/data/projects';
import { Link } from '@/components/Router';
import { useTheme } from '@/lib/use-theme';

export default function Header() {
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const themeLabel = theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme';
  const ThemeIcon = theme === 'light' ? Moon : Sun;

  return (
    <header className="site-header fixed inset-x-0 top-0 z-50 border-b border-stone-200/70 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10">
        <Link to="/" className="flex items-center" onClick={() => setOpen(false)}>
          <span className="flex h-12 items-center">
            <img
              src={`${import.meta.env.BASE_URL}varahi-logo.png`}
              alt="Varahi Housing & Properties"
              className="h-12 w-auto object-contain"
            />
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className="text-[13px] font-medium tracking-[-0.01em] text-ink-700 transition hover:text-brand-700"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`tel:${PHONE.replace(/\s/g, '')}`}
            className="flex items-center gap-2 text-[13px] font-medium text-ink-700 transition hover:text-brand-700"
          >
            <Phone size={15} />
            {PHONE}
          </a>
          <Link
            to="/contact"
            className="rounded-full bg-ink-950 px-5 py-2.5 text-[13px] font-semibold text-white transition hover:bg-brand-800 active:scale-95"
          >
            Enquire Now
          </Link>
          <button
            type="button"
            onClick={toggleTheme}
            className="theme-toggle"
            aria-label={themeLabel}
            title={themeLabel}
          >
            <ThemeIcon size={17} />
          </button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            className="theme-toggle"
            aria-label={themeLabel}
            title={themeLabel}
          >
            <ThemeIcon size={17} />
          </button>
          <button
            className="rounded-lg p-2 text-ink-800 transition hover:bg-ink-50"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <div
        className={`site-mobile-menu overflow-hidden border-t border-ink-100 bg-white transition-all duration-300 lg:hidden ${
          open ? 'max-h-96' : 'max-h-0'
        }`}
      >
        <nav className="flex flex-col px-4 py-3">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-3 text-sm font-medium text-ink-700 transition hover:bg-ink-50 hover:text-brand-700"
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/contact"
            onClick={() => setOpen(false)}
            className="btn-primary mt-2 w-full"
          >
            Enquire Now
          </Link>
        </nav>
      </div>
    </header>
  );
}
