import { motion } from 'framer-motion';
import { Zap, ShieldCheck, Layers, MessageCircle } from 'lucide-react';

const FEATURES = [
  {
    icon: Zap,
    title: 'Express Turnaround',
    desc: 'Most display, battery, and charging port repairs are completed within 1 to 3 hours — zero unnecessary delays.',
    accent: 'text-cyan-500 bg-cyan-500/10 border-cyan-400/30',
  },
  {
    icon: ShieldCheck,
    title: 'Transparent Pricing & Warranty',
    desc: 'Clear upfront quotes before any repair starts, with genuine-grade spares and service warranty.',
    accent: 'text-violet-500 bg-violet-500/10 border-violet-400/30',
  },
  {
    icon: Layers,
    title: '10-in-1 Digital Centre',
    desc: 'Mobile care, Xerox, PVC cards, ST Courier, train/bus tickets, money transfer, and EB bills under one roof.',
    accent: 'text-lime-500 bg-lime-500/10 border-lime-400/30',
  },
  {
    icon: MessageCircle,
    title: 'WhatsApp Print & Pick',
    desc: 'Send documents on WhatsApp from home and pick up crisp prints or laminated cards without waiting in line.',
    accent: 'text-cyan-500 bg-cyan-500/10 border-cyan-400/30',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="font-orbitron text-xs font-semibold uppercase tracking-widest text-violet-600 dark:text-violet-400">
            The ZEN² Advantage
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
            Why Chennai Trusts Us
          </h2>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feat, i) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: i * 0.06 }}
                className="glass-card gradient-border-card rounded-3xl p-6"
              >
                <div
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl border ${feat.accent}`}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-slate-900 dark:text-white">
                  {feat.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {feat.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
