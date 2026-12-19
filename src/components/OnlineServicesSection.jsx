import { motion } from 'framer-motion';
import { FileCheck2, CheckCircle2, FileText, MessageCircle } from 'lucide-react';
import { ONLINE_SERVICES } from '../data/onlineServices';
import { getWhatsAppUrl } from '../data/config';
import SpotlightCard from './SpotlightCard';

export default function OnlineServicesSection() {
  return (
    <section id="online-services" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 font-orbitron text-xs font-semibold uppercase tracking-widest text-violet-600 dark:text-violet-400">
            <FileCheck2 className="h-3.5 w-3.5" />
            Computer &amp; Citizen Portal Desk
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
            Online Computer &amp; e-Sevai Services
          </h2>
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 sm:text-base">
            Fast, error-free online applications for PAN Card, Aadhaar, PF Claim &amp; EPFO,
            Passport, Voter ID, TN e-Sevai certificates, and exam/job forms.
          </p>
        </div>

        {/* Visual Computer Desk Banner */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="glass-card gradient-border-card mt-8 grid items-center gap-6 overflow-hidden rounded-3xl p-4 sm:grid-cols-12 sm:p-6"
        >
          <div className="overflow-hidden rounded-2xl sm:col-span-5">
            <img
              src="./images/online-services.jpg"
              alt="ZEN² Mobiles online computer and e-Sevai service desk"
              loading="lazy"
              className="h-48 w-full object-cover transition-transform duration-500 hover:scale-105 sm:h-56"
            />
          </div>
          <div className="sm:col-span-7">
            <span className="rounded-full bg-violet-500/15 px-3 py-1 text-xs font-semibold text-violet-700 dark:text-violet-300">
              Friendly Step-by-Step Assistance
            </span>
            <h3 className="mt-3 font-display text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
              Just Bring Your Documents — We Handle Everything Online
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              No need to struggle with confusing portals. Walk in with your Aadhaar or UAN details
              and we will apply, verify, scan, and print your acknowledgement slip right away.
            </p>
          </div>
        </motion.div>

        {/* Grid */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ONLINE_SERVICES.map((svc, idx) => (
            <motion.div
              key={svc.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
            >
              <SpotlightCard className="flex h-full flex-col justify-between rounded-3xl p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center rounded-xl bg-gradient-to-r ${svc.color} px-3 py-1 font-orbitron text-[10px] font-bold uppercase tracking-wider text-white shadow-sm`}
                    >
                      {svc.badge}
                    </span>
                    <FileText className="h-4 w-4 text-slate-400" />
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold text-slate-900 dark:text-white">
                    {svc.title}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-cyan-600 dark:text-cyan-400">
                    {svc.subtitle}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {svc.items.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-lime-500" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 rounded-xl border border-slate-200/70 bg-slate-100/70 px-3 py-2 text-[11px] text-slate-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300">
                    <strong className="text-slate-900 dark:text-white">Docs Needed:</strong>{' '}
                    {svc.docs}
                  </div>
                </div>

                <a
                  href={getWhatsAppUrl(svc.whatsappMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md transition hover:brightness-110"
                >
                  <MessageCircle className="h-4 w-4" />
                  Apply / Enquire Now
                </a>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
