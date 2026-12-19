import { useState } from 'react';
import { motion } from 'framer-motion';
import { Smartphone, Check, MessageCircle, Sparkles } from 'lucide-react';
import { MOBILE_CATALOG, MOBILE_CATEGORIES } from '../data/mobiles';
import { getWhatsAppUrl } from '../data/config';
import SpotlightCard from './SpotlightCard';

export default function MobileSalesSection() {
  const [activeTab, setActiveTab] = useState('all');

  const items =
    activeTab === 'all'
      ? MOBILE_CATALOG
      : MOBILE_CATALOG.filter((m) => m.category === activeTab);

  return (
    <section id="mobile-sales" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 font-orbitron text-xs font-semibold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
              <Sparkles className="h-3.5 w-3.5" />
              Mobile Sales &amp; Accessories
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
              Smartphones, Pre-Owned &amp; Gear
            </h2>
            <p className="mt-2 max-w-xl text-sm text-slate-600 dark:text-slate-300 sm:text-base">
              Brand-new 5G smartphones, 32-point tested pre-owned devices, and original fast
              chargers, cases &amp; audio — with easy EMI and exchange offers.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Mobile sales categories">
            {MOBILE_CATEGORIES.map((cat) => {
              const active = activeTab === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(cat.id)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                    active
                      ? 'bg-gradient-to-r from-cyan-500 to-violet-600 text-white shadow-[0_0_18px_rgba(34,211,238,0.35)]'
                      : 'glass-card text-slate-700 hover:border-cyan-400/50 dark:text-slate-300'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Visual Banner */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="glass-card gradient-border-card mt-8 grid items-center gap-6 overflow-hidden rounded-3xl p-4 sm:grid-cols-12 sm:p-6"
        >
          <div className="overflow-hidden rounded-2xl sm:col-span-5">
            <img
              src="./images/mobile-sales.jpg"
              alt="Latest 5G smartphones and accessories showcase"
              loading="lazy"
              className="h-48 w-full object-cover transition-transform duration-500 hover:scale-105 sm:h-56"
            />
          </div>
          <div className="sm:col-span-7">
            <span className="rounded-full bg-cyan-500/15 px-3 py-1 text-xs font-semibold text-cyan-700 dark:text-cyan-300">
              In-Store Deals • Anna Nagar West Extn
            </span>
            <h3 className="mt-3 font-display text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
              Upgrade to a New 5G Phone Today — Zero Hassle!
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Exchange your old phone for instant value, choose easy monthly EMI options, and get
              free tempered glass &amp; setup assistance at our counter.
            </p>
          </div>
        </motion.div>

        {/* Cards */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
            >
              <SpotlightCard className="flex h-full flex-col justify-between rounded-3xl p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${item.accent} text-white shadow-md`}
                    >
                      <Smartphone className="h-5 w-5" />
                    </div>
                    <span className="rounded-full border border-lime-400/35 bg-lime-400/10 px-3 py-1 font-orbitron text-[10px] font-bold uppercase tracking-wider text-lime-700 dark:text-lime-300">
                      {item.badge}
                    </span>
                  </div>

                  <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                    {item.brand}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-white">
                    {item.name}
                  </h3>
                  <p className="mt-2 font-orbitron text-base font-bold text-violet-600 dark:text-violet-300">
                    {item.priceText}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {item.specs.map((spec) => (
                      <li
                        key={spec}
                        className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300"
                      >
                        <Check className="h-3.5 w-3.5 shrink-0 text-cyan-500" />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={getWhatsAppUrl(item.whatsappMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-cyan-500/35 bg-cyan-500/10 px-4 py-2.5 text-sm font-semibold text-cyan-700 transition hover:bg-gradient-to-r hover:from-cyan-500 hover:to-violet-600 hover:text-white dark:text-cyan-300"
                >
                  <MessageCircle className="h-4 w-4" />
                  Check Stock &amp; Price
                </a>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
