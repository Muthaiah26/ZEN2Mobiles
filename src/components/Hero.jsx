import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  MessageCircle,
  ArrowDownRight,
  MapPin,
  Terminal,
  Cpu,
  Smartphone,
  FileCheck2,
  Sparkles,
} from 'lucide-react';
import { BUSINESS, getWhatsAppUrl } from '../data/config';
import MagneticButton from './MagneticButton';

const TYPING_WORDS = ['Buy.', 'Repair.', 'Apply.', 'Print.', 'Pay.'];

function AnimatedCounter({ target, suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCount(target);
      return;
    }

    const duration = 1200;
    const start = performance.now();
    let rafId;

    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {count.toLocaleString('en-IN')}
      {suffix}
    </span>
  );
}

export default function Hero() {
  const [wordIdx, setWordIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const currentWord = TYPING_WORDS[wordIdx];
    let timeout;

    if (!deleting && charIdx < currentWord.length) {
      timeout = setTimeout(() => setCharIdx((c) => c + 1), 90);
    } else if (!deleting && charIdx === currentWord.length) {
      timeout = setTimeout(() => setDeleting(true), 1200);
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(() => setCharIdx((c) => c - 1), 45);
    } else if (deleting && charIdx === 0) {
      setDeleting(false);
      setWordIdx((w) => (w + 1) % TYPING_WORDS.length);
    }

    return () => clearTimeout(timeout);
  }, [charIdx, deleting, wordIdx]);

  const typedText = TYPING_WORDS[wordIdx].slice(0, charIdx);

  return (
    <section id="home" className="relative overflow-hidden pb-14 pt-10 sm:pb-20 sm:pt-16 lg:pt-20">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Copy */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          {/* Terminal Pill */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-400/35 bg-cyan-500/10 px-3.5 py-1.5 text-xs font-semibold text-cyan-700 backdrop-blur-md dark:text-cyan-300"
          >
            <Terminal className="h-3.5 w-3.5 text-lime-500 dark:text-lime-400" />
            <span>Mobiles • Repairs • PAN / Aadhaar / PF • e-Sevai</span>
          </motion.div>

          <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
            <span className="block">{BUSINESS.name}</span>
            <span className="mt-2 flex min-h-[1.22em] items-center gap-2 bg-gradient-to-r from-cyan-400 via-violet-400 to-lime-400 bg-clip-text font-orbitron text-transparent">
              <span>{typedText}</span>
              <span
                aria-hidden="true"
                className="inline-block h-[0.95em] w-[3px] animate-pulse bg-cyan-400"
              />
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
            Chennai&apos;s futuristic neighbourhood hub for <strong>5G Mobile Sales</strong>,{' '}
            <strong>Express Display Repairs</strong>, and <strong>Online Computer Services</strong>{' '}
            (PAN, Aadhaar, PF Claim, e-Sevai, Xerox, Courier &amp; Ticket Booking).
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <MagneticButton
              as="a"
              href={getWhatsAppUrl('Hi ZEN² Mobiles! I would like to enquire about your services.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-2xl bg-gradient-to-r from-cyan-500 via-sky-500 to-violet-600 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_28px_rgba(34,211,238,0.45)] transition hover:shadow-[0_0_40px_rgba(34,211,238,0.75)] sm:text-base"
            >
              <MessageCircle className="h-5 w-5" />
              Chat on WhatsApp
            </MagneticButton>

            <MagneticButton
              as="a"
              href="#mobile-sales"
              className="glass-card inline-flex items-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-semibold text-slate-800 transition hover:border-cyan-400/60 hover:text-cyan-600 dark:text-slate-100 dark:hover:text-cyan-300 sm:text-base"
            >
              Shop Mobiles
              <ArrowDownRight className="h-4 w-4" />
            </MagneticButton>

            <MagneticButton
              as="a"
              href="#online-services"
              className="glass-card inline-flex items-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-semibold text-violet-700 transition hover:border-violet-400/60 dark:text-violet-300 sm:text-base"
            >
              PAN / PF / e-Sevai
            </MagneticButton>
          </div>

          {/* Address quick line */}
          <a
            href={BUSINESS.mapDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-start gap-2 text-xs text-slate-500 transition hover:text-cyan-600 dark:text-slate-400 dark:hover:text-cyan-300 sm:text-sm"
          >
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan-500" />
            <span>{BUSINESS.address}</span>
          </a>

          {/* Animated Counters */}
          <div className="mt-9 grid grid-cols-3 gap-3 sm:gap-5">
            {BUSINESS.stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.25 + i * 0.08 }}
                className="glass-card gradient-border-card rounded-2xl p-3.5 sm:p-4"
              >
                <div className="font-orbitron text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <div className="mt-1 text-[11px] font-medium text-slate-500 dark:text-slate-400 sm:text-xs">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right Visual Showcase with Real Photos & Floating Cards */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.15 }}
          className="relative flex items-center justify-center lg:col-span-5"
        >
          <div className="relative w-full max-w-[460px]">
            {/* Rotating Orbital Ring */}
            <motion.div
              aria-hidden="true"
              animate={{ rotate: 360 }}
              transition={{ duration: 26, repeat: Infinity, ease: 'linear' }}
              className="pointer-events-none absolute -inset-7 rounded-full border border-dashed border-cyan-400/25"
            />
            <motion.div
              aria-hidden="true"
              animate={{ rotate: -360 }}
              transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
              className="pointer-events-none absolute -inset-12 hidden rounded-full border border-dotted border-violet-400/20 sm:block"
            />

            {/* Ambient Glow */}
            <div
              aria-hidden="true"
              className="absolute -inset-6 rounded-full bg-gradient-to-tr from-cyan-500/30 via-violet-500/25 to-lime-400/20 blur-3xl"
            />

            {/* Main Visual Card */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
              className="glass-card gradient-border-card relative overflow-hidden rounded-3xl p-3 sm:p-4"
            >
              <div className="relative overflow-hidden rounded-2xl">
                <img
                  src="./images/mobile-sales.jpg"
                  alt="5G Smartphones, wireless earbuds, and fast chargers at ZEN² Mobiles"
                  className="h-60 w-full object-cover sm:h-72"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1F]/90 via-[#0A0F1F]/25 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
                  <div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-lime-400/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-lime-300 backdrop-blur-md">
                      <Sparkles className="h-3 w-3" />
                      Open 7 Days
                    </span>
                    <p className="mt-1 font-display text-base font-bold text-white">
                      Mobiles, Repairs &amp; Online Desk
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                <div className="rounded-xl bg-slate-900/85 p-2 text-white">
                  <p className="text-[10px] text-slate-300">5G Mobiles</p>
                  <p className="font-orbitron text-xs font-bold text-cyan-300">0% EMI</p>
                </div>
                <div className="rounded-xl bg-slate-900/85 p-2 text-white">
                  <p className="text-[10px] text-slate-300">PAN / PF</p>
                  <p className="font-orbitron text-xs font-bold text-violet-300">e-Sevai</p>
                </div>
                <div className="rounded-xl bg-slate-900/85 p-2 text-white">
                  <p className="text-[10px] text-slate-300">Repairs</p>
                  <p className="font-orbitron text-xs font-bold text-lime-300">1–3 Hrs</p>
                </div>
              </div>
            </motion.div>

            {/* Floating Repair Photo Chip */}
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
              className="glass-card gradient-border-card -bottom-6 -right-2 mt-4 flex w-64 items-center gap-3 rounded-2xl p-2.5 shadow-2xl sm:absolute sm:mt-0"
            >
              <img
                src="./images/mobile-repair.jpg"
                alt="Mobile screen and touch repair"
                loading="lazy"
                className="h-12 w-12 shrink-0 rounded-xl object-cover"
              />
              <div>
                <p className="text-xs font-bold text-slate-900 dark:text-white">
                  Display &amp; Touch Fix
                </p>
                <p className="text-[11px] text-lime-600 dark:text-lime-400">
                  Same-Day Service
                </p>
              </div>
            </motion.div>

            {/* Floating Online Services Chip */}
            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="glass-card -left-4 -top-4 hidden items-center gap-2 rounded-full px-3.5 py-2 shadow-lg sm:absolute sm:inline-flex"
            >
              <FileCheck2 className="h-3.5 w-3.5 text-violet-400" />
              <span className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                PAN • Aadhaar • PF Claim
              </span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
