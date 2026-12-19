import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

const TICKER_ITEMS = [
  '5G Smartphones & Accessories',
  'Display & Touch Replacement',
  'PAN Card Apply & Correction',
  'Aadhaar Download & PVC Print',
  'PF Claim & EPFO UAN',
  'Xerox (Colour / B&W) & Lamination',
  'ST Courier Booking',
  'IRCTC Train & Bus Tickets',
  'All Bank Money Transfer',
  'EB Bill, EMI & Vehicle Insurance',
];

export default function ServiceMarquee() {
  return (
    <div
      aria-label="Service highlights"
      className="relative overflow-hidden border-y border-cyan-400/20 bg-slate-900/5 py-3.5 backdrop-blur-md dark:bg-slate-900/50"
    >
      <motion.div
        className="flex w-max items-center gap-8 whitespace-nowrap"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
      >
        {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-3">
            <Sparkles className="h-3.5 w-3.5 text-cyan-500 dark:text-cyan-400" />
            <span className="font-orbitron text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-200">
              {item}
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
