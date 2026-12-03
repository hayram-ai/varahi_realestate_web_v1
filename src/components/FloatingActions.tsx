import { ArrowUp, Mail, MessageCircle } from 'lucide-react';
import { PHONE } from '@/data/projects';
import { Link } from '@/components/Router';

export default function FloatingActions() {
  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col gap-3 sm:right-6 sm:bottom-6">
      <a
        href={`https://wa.me/${PHONE.replace(/\D/g, '')}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Enquire on WhatsApp"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-600 text-white shadow-lg shadow-emerald-900/30 transition hover:bg-emerald-700 hover:scale-105 active:scale-95"
      >
        <MessageCircle size={22} />
      </a>
      <Link
        to="/contact"
        aria-label="Contact Varahi"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-accent-600 text-white shadow-lg shadow-accent-900/30 transition hover:scale-105 hover:bg-accent-700 active:scale-95"
      >
        <Mail size={20} />
      </Link>
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-ink-900 text-white shadow-lg shadow-black/25 transition hover:bg-ink-800 hover:scale-105 active:scale-95"
      >
        <ArrowUp size={20} />
      </button>
    </div>
  );
}
