import { ArrowUp, Instagram, Facebook, Youtube, MessageCircle } from 'lucide-react';
import { BUSINESS, getWhatsAppUrl } from '../data/config';

const QUICK_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#services', label: 'Services' },
  { href: '#estimator', label: 'Price Estimator' },
  { href: '#tracker', label: 'Repair Tracker' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Contact' },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-200/80 bg-white/60 backdrop-blur-lg dark:border-slate-800/80 dark:bg-[#070B17]/80">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Brand */}
          <div>
            <span className="font-orbitron text-lg font-bold text-slate-900 dark:text-white">
              {BUSINESS.name}
            </span>
            <p className="mt-1 text-xs font-medium text-cyan-600 dark:text-cyan-400">
              {BUSINESS.tagline}
            </p>
            <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {BUSINESS.address}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
              Quick Links
            </h3>
            <ul className="mt-3 grid grid-cols-2 gap-2 text-xs text-slate-600 dark:text-slate-400">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition hover:text-cyan-500">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & Back to top */}
          <div className="flex flex-col justify-between gap-4 md:items-end">
            <div className="flex items-center gap-2.5">
              <a
                href={BUSINESS.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-300/80 text-slate-600 transition hover:border-cyan-400 hover:text-cyan-500 dark:border-slate-700 dark:text-slate-300"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={BUSINESS.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-300/80 text-slate-600 transition hover:border-cyan-400 hover:text-cyan-500 dark:border-slate-700 dark:text-slate-300"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href={BUSINESS.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-300/80 text-slate-600 transition hover:border-cyan-400 hover:text-cyan-500 dark:border-slate-700 dark:text-slate-300"
              >
                <Youtube className="h-4 w-4" />
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-300/80 text-slate-600 transition hover:border-lime-400 hover:text-lime-500 dark:border-slate-700 dark:text-slate-300"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex w-fit items-center gap-1.5 rounded-xl border border-slate-300/80 px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:border-cyan-400 hover:text-cyan-500 dark:border-slate-700 dark:text-slate-200"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              Back to top
            </button>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-200/70 pt-6 text-center text-xs text-slate-500 dark:border-slate-800/80 dark:text-slate-400">
          © {new Date().getFullYear()} {BUSINESS.name}. All rights reserved. • Anna Nagar West
          Extn, Chennai.
        </div>
      </div>
    </footer>
  );
}
