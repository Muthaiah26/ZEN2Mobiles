import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calculator, Minus, Plus, MessageCircle } from 'lucide-react';
import { ESTIMATOR_ITEMS } from '../data/prices';
import { getWhatsAppUrl } from '../data/config';

export default function PriceEstimator() {
  const [selectedId, setSelectedId] = useState(ESTIMATOR_ITEMS[0].id);
  const [quantity, setQuantity] = useState(10);

  const selectedItem =
    ESTIMATOR_ITEMS.find((item) => item.id === selectedId) || ESTIMATOR_ITEMS[0];
  const safeQty = Math.max(1, Number.isFinite(quantity) ? quantity : 1);
  const total = selectedItem.price * safeQty;

  const whatsappMessage = `Hi ZEN² Mobiles, I'd like to get ${safeQty} ${selectedItem.unit}(s) of "${selectedItem.name}" (Est. ₹${total}).`;

  return (
    <section id="estimator" className="py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="glass-card gradient-border-card rounded-3xl p-6 sm:p-10"
        >
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            {/* Left Controls */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-3 py-1 text-xs font-semibold text-violet-600 dark:text-violet-300">
                <Calculator className="h-3.5 w-3.5" />
                Instant Print &amp; Doc Calculator
              </div>

              <h2 className="mt-3 font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
                Interactive Price Estimator
              </h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                Select Xerox, printout, lamination, PVC card, or scanning and enter your quantity to
                preview an instant estimate.
              </p>

              {/* Service Selector */}
              <div className="mt-6">
                <label
                  htmlFor="estimator-service"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
                >
                  Choose Service
                </label>
                <select
                  id="estimator-service"
                  value={selectedId}
                  onChange={(e) => setSelectedId(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-slate-300/80 bg-white/90 px-4 py-3 text-sm font-medium text-slate-900 focus:border-cyan-400 focus:outline-none dark:border-slate-700 dark:bg-slate-900/90 dark:text-white"
                >
                  {ESTIMATOR_ITEMS.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name} — ₹{item.price}/{item.unit}
                    </option>
                  ))}
                </select>
                <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                  {selectedItem.note}
                </p>
              </div>

              {/* Quantity */}
              <div className="mt-5">
                <label
                  htmlFor="estimator-qty"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
                >
                  Quantity ({selectedItem.unit}s)
                </label>
                <div className="mt-2 flex items-center gap-3">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-300/80 bg-white/80 text-slate-700 transition hover:border-cyan-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <input
                    id="estimator-qty"
                    type="number"
                    min={1}
                    max={5000}
                    value={quantity}
                    onChange={(e) => {
                      const val = parseInt(e.target.value, 10);
                      setQuantity(Number.isNaN(val) ? 1 : Math.max(1, Math.min(5000, val)));
                    }}
                    className="w-28 rounded-xl border border-slate-300/80 bg-white/90 px-4 py-2.5 text-center font-orbitron text-base font-bold text-slate-900 focus:border-cyan-400 focus:outline-none dark:border-slate-700 dark:bg-slate-900/90 dark:text-white"
                  />
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQuantity((q) => Math.min(5000, q + 1))}
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-300/80 bg-white/80 text-slate-700 transition hover:border-cyan-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Right Total Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-cyan-400/30 bg-slate-900 p-6 text-white shadow-[0_0_32px_rgba(34,211,238,0.16)] dark:bg-[#060A16]">
                <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
                  Estimated Total
                </p>
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="font-orbitron text-4xl font-extrabold text-white sm:text-5xl">
                    ₹{total.toLocaleString('en-IN')}
                  </span>
                  <span className="text-xs text-slate-400">
                    ({safeQty} × ₹{selectedItem.price})
                  </span>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-slate-400">
                  Bulk discounts available at the counter for 100+ Xerox or project binding orders.
                </p>
                <a
                  href={getWhatsAppUrl(whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:brightness-110"
                >
                  <MessageCircle className="h-4 w-4" />
                  Send Order on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
