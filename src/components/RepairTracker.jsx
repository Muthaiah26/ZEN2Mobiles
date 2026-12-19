import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Search, CheckCircle2, Clock, Wrench, Smartphone } from 'lucide-react';
import { REPAIR_STAGES, SAMPLE_REPAIRS } from '../data/repairs';

const STORAGE_KEY = 'zen2-last-repair-token';
const SAMPLE_TOKENS = Object.keys(SAMPLE_REPAIRS);

export default function RepairTracker() {
  const [input, setInput] = useState('ZEN-1042');
  const [activeToken, setActiveToken] = useState('ZEN-1042');

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && SAMPLE_REPAIRS[saved]) {
        setInput(saved);
        setActiveToken(saved);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const handleLookup = (tokenValue) => {
    const normalized = tokenValue.trim().toUpperCase();
    setActiveToken(normalized);
    try {
      if (SAMPLE_REPAIRS[normalized]) {
        localStorage.setItem(STORAGE_KEY, normalized);
      }
    } catch {
      // ignore
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleLookup(input);
  };

  const record = SAMPLE_REPAIRS[activeToken];

  return (
    <section id="tracker" className="py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="font-orbitron text-xs font-semibold uppercase tracking-widest text-lime-600 dark:text-lime-400">
            Live Status Demo
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
            Repair Status Tracker
          </h2>
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 sm:text-base">
            Enter your service token number to check real-time repair progress from check-in to
            pickup.
          </p>
        </div>

        <div className="glass-card gradient-border-card mt-10 rounded-3xl p-6 sm:p-8">
          {/* Search Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Enter Token (e.g. ZEN-1042)"
                aria-label="Repair token number"
                className="w-full rounded-xl border border-slate-300/80 bg-white/90 py-3 pl-10 pr-4 font-orbitron text-sm uppercase tracking-wider text-slate-900 focus:border-cyan-400 focus:outline-none dark:border-slate-700 dark:bg-slate-900/90 dark:text-white"
              />
            </div>
            <button
              type="submit"
              className="rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:brightness-110"
            >
              Track Device
            </button>
          </form>

          {/* Sample Token Pills */}
          <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
            <span className="text-slate-500 dark:text-slate-400">Try sample tokens:</span>
            {SAMPLE_TOKENS.map((tok) => (
              <button
                key={tok}
                type="button"
                onClick={() => {
                  setInput(tok);
                  handleLookup(tok);
                }}
                className={`rounded-lg border px-2.5 py-1 font-orbitron text-[11px] font-semibold transition ${
                  activeToken === tok
                    ? 'border-cyan-400 bg-cyan-500/15 text-cyan-700 dark:text-cyan-300'
                    : 'border-slate-300/70 text-slate-600 hover:border-cyan-400/50 dark:border-slate-700 dark:text-slate-300'
                }`}
              >
                {tok}
              </button>
            ))}
          </div>

          {/* Result */}
          {!record ? (
            <div className="mt-8 rounded-2xl border border-rose-500/30 bg-rose-500/10 p-6 text-center text-sm text-rose-700 dark:text-rose-300">
              No repair record found for <strong>{activeToken || 'that token'}</strong>. Please
              check your slip or try one of the sample tokens above.
            </div>
          ) : (
            <motion.div
              key={record.token}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="mt-8"
            >
              {/* Device Summary */}
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-slate-100/70 p-4 dark:border-slate-800 dark:bg-slate-900/70">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-600 dark:text-cyan-300">
                    <Smartphone className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-orbitron text-sm font-bold text-slate-900 dark:text-white">
                        {record.device}
                      </span>
                      <span className="rounded-md bg-violet-500/15 px-2 py-0.5 font-orbitron text-[10px] font-semibold text-violet-600 dark:text-violet-300">
                        {record.token}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      {record.issue} • Customer: {record.customer}
                    </p>
                  </div>
                </div>
                <div className="text-left sm:text-right">
                  <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-lime-700 dark:text-lime-400">
                    <Clock className="h-3.5 w-3.5" />
                    ETA: {record.eta}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Updated: {record.updatedAt}
                  </p>
                </div>
              </div>

              {/* Timeline */}
              <div className="mt-7 grid gap-4 sm:grid-cols-4">
                {REPAIR_STAGES.map((stage, idx) => {
                  const completed = idx <= record.stageIndex;
                  const current = idx === record.stageIndex;
                  return (
                    <div
                      key={stage.key}
                      className={`relative rounded-2xl border p-4 transition ${
                        completed
                          ? 'border-cyan-400/50 bg-cyan-500/10'
                          : 'border-slate-200/80 bg-slate-100/40 opacity-60 dark:border-slate-800 dark:bg-slate-900/40'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={`flex h-8 w-8 items-center justify-center rounded-full ${
                            completed
                              ? 'bg-gradient-to-br from-cyan-400 to-violet-500 text-white'
                              : 'bg-slate-300/60 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                          }`}
                        >
                          {current ? (
                            <Wrench className="h-4 w-4 animate-pulse" />
                          ) : (
                            <CheckCircle2 className="h-4 w-4" />
                          )}
                        </span>
                        <span className="font-orbitron text-[10px] font-semibold text-slate-400">
                          0{idx + 1}
                        </span>
                      </div>
                      <h3 className="mt-3 font-display text-sm font-bold text-slate-900 dark:text-white">
                        {stage.label}
                      </h3>
                      <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                        {stage.desc}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Technician Note */}
              <div className="mt-5 rounded-xl border border-slate-200/70 bg-white/50 px-4 py-3 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-300">
                <strong className="text-cyan-600 dark:text-cyan-400">Technician Note:</strong>{' '}
                {record.notes}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
