import { motion } from 'framer-motion';
import { Smartphone, Tv, Zap, Shield, ArrowUpRight } from 'lucide-react';
import { getWhatsAppUrl } from '../data/config';

const QUICK_OPERATORS = [
  {
    name: 'Airtel',
    type: 'Prepaid / Postpaid / DTH',
    badge: 'A',
    color: 'from-rose-500 to-red-600',
    icon: Smartphone,
  },
  {
    name: 'Jio 5G',
    type: 'Prepaid / Fiber',
    badge: 'J',
    color: 'from-blue-500 to-indigo-600',
    icon: Smartphone,
  },
  {
    name: 'Vi',
    type: 'Prepaid / Postpaid',
    badge: 'Vi',
    color: 'from-amber-400 to-rose-500',
    icon: Smartphone,
  },
  {
    name: 'Sun Direct',
    type: 'DTH Recharge',
    badge: 'SD',
    color: 'from-orange-400 to-red-500',
    icon: Tv,
  },
  {
    name: 'Tata Play',
    type: 'DTH Recharge',
    badge: 'TP',
    color: 'from-fuchsia-500 to-violet-600',
    icon: Tv,
  },
  {
    name: 'TANGEDCO EB',
    type: 'Electricity Bill Pay',
    badge: 'EB',
    color: 'from-cyan-400 to-teal-500',
    icon: Zap,
  },
  {
    name: 'EMI & Bank',
    type: 'IMPS / Loan EMI',
    badge: '₹',
    color: 'from-lime-400 to-emerald-600',
    icon: Zap,
  },
  {
    name: 'Auto Insurance',
    type: 'Car & Bike Renewal',
    badge: 'IN',
    color: 'from-violet-500 to-cyan-500',
    icon: Shield,
  },
];

export default function RechargePanel() {
  return (
    <section id="recharge" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="font-orbitron text-xs font-semibold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
            Instant Digital Desk
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
            Recharge &amp; Bill-Pay Quick Links
          </h2>
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 sm:text-base">
            Tap any operator or utility below to start an instant recharge, EB bill payment, EMI,
            or vehicle insurance renewal via WhatsApp.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {QUICK_OPERATORS.map((op, i) => {
            const Icon = op.icon;
            return (
              <motion.a
                key={op.name}
                href={getWhatsAppUrl(`Hi ZEN² Mobiles, I want to do a ${op.name} (${op.type}).`)}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.3, delay: i * 0.04 }}
                whileHover={{ y: -4 }}
                className="glass-card gradient-border-card group flex flex-col justify-between rounded-2xl p-4 sm:p-5"
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${op.color} font-orbitron text-sm font-extrabold text-white shadow-md`}
                  >
                    {op.badge}
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-400" />
                </div>

                <div className="mt-4">
                  <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                    {op.name}
                  </h3>
                  <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                    <Icon className="h-3 w-3 text-cyan-500" />
                    {op.type}
                  </p>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
