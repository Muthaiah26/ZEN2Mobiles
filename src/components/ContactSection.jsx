import { useState } from 'react';
import { MapPin, Phone, Clock, MessageCircle, Mail, ExternalLink } from 'lucide-react';
import { BUSINESS, getShopStatus, getWhatsAppUrl } from '../data/config';
import { SERVICES } from '../data/services';

export default function ContactSection() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    service: SERVICES[0].title,
    message: '',
  });
  const [submittedNotice, setSubmittedNotice] = useState('');

  const shopStatus = getShopStatus();

  const buildPayloadText = () =>
    `Hello ZEN² Mobiles,\nName: ${form.name || 'Customer'}\nPhone: ${form.phone || 'Not provided'}\nService: ${form.service}\nMessage: ${form.message || 'Please share more details.'}`;

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();
    const url = getWhatsAppUrl(buildPayloadText());
    window.open(url, '_blank', 'noopener,noreferrer');
    setSubmittedNotice('Opening WhatsApp with your prefilled enquiry...');
  };

  const handleMailto = () => {
    const subject = `Service Enquiry: ${form.service} — ${form.name || 'Customer'}`;
    const mailUrl = `mailto:${BUSINESS.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(buildPayloadText())}`;
    window.location.href = mailUrl;
    setSubmittedNotice('Opening your email client with the prefilled enquiry...');
  };

  return (
    <section id="contact" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="font-orbitron text-xs font-semibold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
            Visit Or Message Us
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
            Get In Touch
          </h2>
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 sm:text-base">
            Send your enquiry directly to our WhatsApp or Email, or drop by our shop on
            Padubudhunagar Main Road, Anna Nagar West Extn.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Contact Form */}
          <form
            onSubmit={handleWhatsAppSubmit}
            className="glass-card gradient-border-card rounded-3xl p-6 sm:p-8 lg:col-span-6"
          >
            <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              Quick Service Enquiry
            </h3>

            <div className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Karthik"
                  className="mt-1.5 w-full rounded-xl border border-slate-300/80 bg-white/90 px-4 py-3 text-sm text-slate-900 focus:border-cyan-400 focus:outline-none dark:border-slate-700 dark:bg-slate-900/90 dark:text-white"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-phone"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
                >
                  Phone / WhatsApp Number
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="e.g. 98765 43210"
                  className="mt-1.5 w-full rounded-xl border border-slate-300/80 bg-white/90 px-4 py-3 text-sm text-slate-900 focus:border-cyan-400 focus:outline-none dark:border-slate-700 dark:bg-slate-900/90 dark:text-white"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-service"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
                >
                  Select Service
                </label>
                <select
                  id="contact-service"
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                  className="mt-1.5 w-full rounded-xl border border-slate-300/80 bg-white/90 px-4 py-3 text-sm text-slate-900 focus:border-cyan-400 focus:outline-none dark:border-slate-700 dark:bg-slate-900/90 dark:text-white"
                >
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={3}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell us your phone model, print requirement, or query..."
                  className="mt-1.5 w-full rounded-xl border border-slate-300/80 bg-white/90 px-4 py-3 text-sm text-slate-900 focus:border-cyan-400 focus:outline-none dark:border-slate-700 dark:bg-slate-900/90 dark:text-white"
                />
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                type="submit"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:brightness-110"
              >
                <MessageCircle className="h-4 w-4" />
                Send via WhatsApp
              </button>
              <button
                type="button"
                onClick={handleMailto}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300/80 bg-white/80 px-5 py-3 text-sm font-semibold text-slate-800 transition hover:border-cyan-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                <Mail className="h-4 w-4" />
                Email
              </button>
            </div>

            {submittedNotice && (
              <p role="status" className="mt-3 text-xs font-medium text-cyan-600 dark:text-cyan-400">
                {submittedNotice}
              </p>
            )}
          </form>

          {/* Store Info & Embedded Map */}
          <div className="flex flex-col gap-5 lg:col-span-6">
            <div className="glass-card rounded-3xl p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  Store Details &amp; Hours
                </h3>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${
                    shopStatus.isOpen
                      ? 'border-lime-500/30 bg-lime-500/10 text-lime-700 dark:text-lime-300'
                      : 'border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300'
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      shopStatus.isOpen ? 'bg-lime-400 animate-pulse' : 'bg-rose-400'
                    }`}
                  />
                  {shopStatus.statusText} • {shopStatus.nextInfo}
                </span>
              </div>

              <div className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan-500" />
                  <span>{BUSINESS.address}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-violet-500" />
                  <a
                    href={`tel:${BUSINESS.displayPhone.replace(/\s+/g, '')}`}
                    className="font-medium hover:text-cyan-500"
                  >
                    {BUSINESS.displayPhone}
                  </a>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-lime-500" />
                  <div>
                    <p>
                      <strong>{BUSINESS.hours.weekdays.label}:</strong>{' '}
                      {BUSINESS.hours.weekdays.display}
                    </p>
                    <p>
                      <strong>{BUSINESS.hours.sunday.label}:</strong>{' '}
                      {BUSINESS.hours.sunday.display}
                    </p>
                  </div>
                </div>
              </div>

              <a
                href={BUSINESS.mapDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-600 hover:underline dark:text-cyan-400"
              >
                Open in Google Maps
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="glass-card overflow-hidden rounded-3xl">
              <iframe
                title="ZEN² Mobiles Anna Nagar West Extn Location Map"
                src={BUSINESS.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-64 w-full border-0 sm:h-72"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
