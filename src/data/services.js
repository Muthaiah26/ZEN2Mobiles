/**
 * ZEN² Mobiles — Services Catalog
 * Add, edit, or reorder services here.
 */

export const SERVICE_CATEGORIES = [
  { id: 'all', label: 'All Services' },
  { id: 'mobile', label: 'Mobile Sales & Repair' },
  { id: 'online', label: 'Online & e-Sevai' },
  { id: 'print', label: 'Print & Courier' },
  { id: 'payments', label: 'Payments & Travel' },
];

export const SERVICES = [
  {
    id: 'mobile-sales',
    category: 'mobile',
    title: 'Mobile Sales & Accessories',
    image: './images/mobile-sales.jpg',
    shortDesc:
      'Brand-new 5G smartphones, certified pre-owned phones, tempered glass, fast chargers, power banks, TWS earbuds, and cases.',
    icon: 'Smartphone',
    accent: 'cyan',
    tags: ['New 5G Phones', 'Pre-Owned', 'EMI Available', 'Accessories'],
    whatsappMsg: 'Hi ZEN² Mobiles, I want to enquire about buying a mobile phone / accessories.',
  },
  {
    id: 'mobile-repair',
    category: 'mobile',
    title: 'All Mobile Service & Repairs',
    image: './images/mobile-repair.jpg',
    shortDesc:
      'Expert display & touch replacement, battery swap, charging port fix, water-damage recovery, speaker & software unlocking.',
    icon: 'Wrench',
    accent: 'violet',
    tags: ['Display & Touch', 'Battery', 'Chip-Level'],
    whatsappMsg: 'Hi ZEN² Mobiles, I need a mobile repair / display replacement quote.',
  },
  {
    id: 'pan-aadhaar',
    category: 'online',
    title: 'PAN Card & Aadhaar Services',
    image: './images/online-services.jpg',
    shortDesc:
      'New PAN apply, PAN correction, e-PAN print, Aadhaar download, address update, PVC Aadhaar card print & PAN-Aadhaar link.',
    icon: 'IdCard',
    accent: 'cyan',
    tags: ['New PAN', 'Correction', 'Aadhaar PVC', 'Link'],
    whatsappMsg: 'Hi ZEN² Mobiles, I need help with PAN Card / Aadhaar online service.',
  },
  {
    id: 'pf-claim',
    category: 'online',
    title: 'PF Claim & EPFO Online Services',
    image: './images/online-services.jpg',
    shortDesc:
      'PF withdrawal (Form 31/19/10C), UAN activation, password reset, KYC bank/PAN linking, e-Nomination & passbook check.',
    icon: 'Briefcase',
    accent: 'lime',
    tags: ['PF Withdrawal', 'UAN Active', 'KYC Update'],
    whatsappMsg: 'Hi ZEN² Mobiles, I need assistance with PF Claim / EPFO service.',
  },
  {
    id: 'govt-online',
    category: 'online',
    title: 'Passport, Voter ID & e-Sevai',
    image: './images/online-services.jpg',
    shortDesc:
      'Passport appointment, Voter ID apply/correction, Ration Smart Card, Income/Community certificates, job & exam online forms.',
    icon: 'Globe',
    accent: 'violet',
    tags: ['Passport', 'Voter ID', 'e-Sevai', 'Job Forms'],
    whatsappMsg: 'Hi ZEN² Mobiles, I want to apply for an online computer / e-Sevai service.',
  },
  {
    id: 'xerox-print',
    category: 'print',
    title: 'Xerox, Print, Scan & Lamination',
    image: './images/print-xerox.jpg',
    shortDesc:
      'Crisp Colour & B/W Xerox, high-speed document printouts, PDF scanning, thermal lamination, and durable PVC plastic cards.',
    icon: 'Printer',
    accent: 'violet',
    tags: ['Colour/B&W', 'Lamination', 'PVC Card'],
    whatsappMsg: 'Hi ZEN² Mobiles, I need Xerox / printout / lamination / PVC card services.',
  },
  {
    id: 'stationery',
    category: 'print',
    title: 'Stationery Essentials',
    image: './images/print-xerox.jpg',
    shortDesc:
      'Notebooks, pens, A4 sheets, stick files, folders, markers, adhesives, and everyday school & office supplies.',
    icon: 'PenTool',
    accent: 'lime',
    tags: ['Office', 'School', 'Files & Pens'],
    whatsappMsg: 'Hi ZEN² Mobiles, I want to check availability of stationery items.',
  },
  {
    id: 'st-courier',
    category: 'print',
    title: 'ST Courier Services',
    image: './images/payments-travel.jpg',
    shortDesc:
      'Reliable domestic parcel & document booking via ST Courier with tracking slip and safe packaging support.',
    icon: 'Package',
    accent: 'cyan',
    tags: ['Parcels', 'Documents', 'Tracking'],
    whatsappMsg: 'Hi ZEN² Mobiles, I want to send a parcel via ST Courier.',
  },
  {
    id: 'recharge-dth',
    category: 'payments',
    title: 'Mobile & DTH Recharge',
    image: './images/payments-travel.jpg',
    shortDesc:
      'Instant prepaid & postpaid recharges and DTH renewals for Airtel, Jio, Vi, BSNL, Sun Direct, Tata Play, and Dish TV.',
    icon: 'Wifi',
    accent: 'lime',
    tags: ['Airtel', 'Jio', 'Vi', 'Sun Direct'],
    whatsappMsg: 'Hi ZEN² Mobiles, I need to do a mobile / DTH recharge.',
  },
  {
    id: 'money-transfer',
    category: 'payments',
    title: 'All Bank Money Transfer',
    image: './images/payments-travel.jpg',
    shortDesc:
      'Fast, secure domestic money transfers to any bank account across India via IMPS & NEFT with instant receipt.',
    icon: 'Landmark',
    accent: 'cyan',
    tags: ['IMPS', 'NEFT', 'Instant Receipt'],
    whatsappMsg: 'Hi ZEN² Mobiles, I would like to enquire about bank money transfer.',
  },
  {
    id: 'ticket-booking',
    category: 'payments',
    title: 'Train & Bus Ticket Booking',
    image: './images/payments-travel.jpg',
    shortDesc:
      'Hassle-free IRCTC train reservations, Tatkal assistance, and AC/Sleeper intercity bus bookings with printed tickets.',
    icon: 'TrainFront',
    accent: 'violet',
    tags: ['IRCTC Train', 'Sleeper/AC Bus'],
    whatsappMsg: 'Hi ZEN² Mobiles, I need help booking a train / bus ticket.',
  },
  {
    id: 'bills-insurance',
    category: 'payments',
    title: 'EB Bill, EMI & Vehicle Insurance',
    image: './images/payments-travel.jpg',
    shortDesc:
      'Pay TANGEDCO EB bills, loan EMIs, and renew car or two-wheeler insurance policies instantly with official receipts.',
    icon: 'ShieldCheck',
    accent: 'lime',
    tags: ['EB Bill', 'EMI', 'Car/Bike Insurance'],
    whatsappMsg: 'Hi ZEN² Mobiles, I want to pay an EB bill / EMI / renew vehicle insurance.',
  },
];
