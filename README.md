# ZEN² Mobiles — Frontend Website

A modern, responsive, frontend-only single-page website for **ZEN² Mobiles** (Sales, Services & Accessories) in Anna Nagar West Extn, Chennai.

## Tech Stack
- **Vite + React 19**
- **Tailwind CSS v4**
- **Framer Motion** (respects `prefers-reduced-motion`)
- **Lucide Icons** + Google Fonts (`Space Grotesk`, `Orbitron`, `Inter`)

## Getting Started

```bash
npm install
npm run dev
```

Build static files for Netlify, Vercel, or GitHub Pages:

```bash
npm run build
```

The production static bundle is generated in `dist/`.

## How to Edit Content

All business details, prices, services, and mock data live in `src/data/`:

1. **Phone / WhatsApp Number, Address, Email & Shop Hours**
   - Edit `src/data/config.js`
   - Update `BUSINESS.whatsappNumber` (country code + 10-digit number, no `+` or spaces, e.g. `'919876543210'`) and `BUSINESS.displayPhone`.
   - Update `BUSINESS.hours` if timings change (used for the live Open/Closed badge in IST).

2. **Price Estimator Rates**
   - Edit `src/data/prices.js`
   - Modify `price`, `name`, `unit`, or add new items inside `ESTIMATOR_ITEMS`.

3. **Services Grid**
   - Edit `src/data/services.js`
   - Add, remove, or reorder entries in `SERVICES`, or adjust `SERVICE_CATEGORIES`.

4. **Repair Tracker Sample Data**
   - Edit `src/data/repairs.js`
   - Update `SAMPLE_REPAIRS` tokens (`ZEN-1042`, etc.) and their `stageIndex` (`0` = Received, `1` = Diagnosing, `2` = Repairing, `3` = Ready).

5. **Testimonials & FAQs**
   - Edit `src/data/testimonials.js` and `src/data/faqs.js`.
