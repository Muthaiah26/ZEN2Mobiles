import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Smartphone,
  Wrench,
  Wifi,
  Landmark,
  Printer,
  PenTool,
  Package,
  TrainFront,
  ShieldCheck,
  IdCard,
  Briefcase,
  Globe,
  Search,
  MessageCircle,
  X,
} from 'lucide-react';
import { SERVICES, SERVICE_CATEGORIES } from '../data/services';
import { getWhatsAppUrl } from '../data/config';
import SpotlightCard from './SpotlightCard';

const ICON_MAP = {
  Smartphone,
  Wrench,
  Wifi,
  Landmark,
  Printer,
  PenTool,
  Package,
  TrainFront,
  ShieldCheck,
  IdCard,
  Briefcase,
  Globe,
};

const ACCENT_STYLES = {
  cyan: 'from-cyan-400/20 to-sky-500/20 text-cyan-600 dark:text-cyan-300 border-cyan-400/30',
  violet: 'from-violet-500/20 to-fuchsia-500/20 text-violet-600 dark:text-violet-300 border-violet-400/30',
  lime: 'from-lime-400/20 to-emerald-500/20 text-lime-700 dark:text-lime-300 border-lime-400/30',
};

export default function ServicesGrid() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [query, setQuery] = useState('');

  const filteredServices = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SERVICES.filter((item) => {
      const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.shortDesc.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [activeCategory, query]);

  return (
    <section id="services" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="font-orbitron text-xs font-semibold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
            All-In-One Digital Hub
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
            Our Core Services
          </h2>
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 sm:text-base">
            From chip-level mobile repairs to Xerox, ST Courier, money transfers, and ticket
            bookings — filter or search below and enquire in one tap.
          </p>
        </div>

        {/* Filter Tabs & Search */}
        <div className="mt-10 flex flex-col items-stretch justify-between gap-4 lg:flex-row lg:items-center">
          <div
            role="tablist"
            aria-label="Service categories"
            className="flex flex-wrap gap-2"
          >
            {SERVICE_CATEGORIES.map((cat) => {
              const selected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`rounded-xl px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                    selected
                      ? 'bg-gradient-to-r from-cyan-500 to-violet-600 text-white shadow-[0_0_18px_rgba(34,211,238,0.35)]'
                      : 'glass-card text-slate-700 hover:border-cyan-400/50 dark:text-slate-300'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-80">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search repair, xerox, courier, EB..."
              aria-label="Search services"
              className="glass-card w-full rounded-xl py-2.5 pl-10 pr-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-cyan-400 focus:outline-none dark:text-white"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Grid */}
        {filteredServices.length === 0 ? (
          <div className="glass-card mt-10 rounded-3xl p-10 text-center">
            <p className="text-base font-medium text-slate-700 dark:text-slate-200">
              No services matched &ldquo;{query}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('all');
                setQuery('');
              }}
              className="mt-4 rounded-xl bg-cyan-500/15 px-4 py-2 text-sm font-semibold text-cyan-600 hover:bg-cyan-500/25 dark:text-cyan-300"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredServices.map((service, idx) => {
              const Icon = ICON_MAP[service.icon] || Smartphone;
              const accentClass = ACCENT_STYLES[service.accent] || ACCENT_STYLES.cyan;

              return (
                <motion.article
                  key={service.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.25) }}
                >
                  <SpotlightCard className="flex h-full flex-col justify-between rounded-3xl p-5 transition-shadow hover:shadow-[0_14px_40px_rgba(34,211,238,0.16)]">
                    <div>
                      {service.image && (
                        <div className="relative mb-4 overflow-hidden rounded-2xl">
                          <img
                            src={service.image}
                            alt={service.title}
                            loading="lazy"
                            className="h-36 w-full object-cover transition-transform duration-500 hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1F]/65 via-transparent to-transparent" />
                          <div
                            className={`absolute bottom-2.5 left-2.5 inline-flex h-10 w-10 items-center justify-center rounded-xl border bg-slate-900/80 backdrop-blur-md ${accentClass}`}
                          >
                            <Icon className="h-5 w-5" />
                          </div>
                        </div>
                      )}

                      <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {service.shortDesc}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {service.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-lg border border-slate-200/80 bg-slate-100/70 px-2.5 py-0.5 text-[11px] font-medium text-slate-600 dark:border-slate-700/70 dark:bg-slate-800/60 dark:text-slate-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 pt-2">
                      <a
                        href={getWhatsAppUrl(service.whatsappMsg)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-cyan-500/35 bg-cyan-500/10 px-4 py-2.5 text-sm font-semibold text-cyan-700 transition hover:bg-gradient-to-r hover:from-cyan-500 hover:to-violet-600 hover:text-white dark:text-cyan-300"
                      >
                        <MessageCircle className="h-4 w-4" />
                        Enquire on WhatsApp
                      </a>
                    </div>
                  </SpotlightCard>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
