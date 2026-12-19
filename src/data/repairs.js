/**
 * ZEN² Mobiles — Sample Repair Tracker Data (Frontend Mock)
 * Add or update sample repair tokens here.
 */

export const REPAIR_STAGES = [
  { key: 'received', label: 'Received', desc: 'Device logged at ZEN² desk' },
  { key: 'diagnosing', label: 'Diagnosing', desc: 'Hardware & circuit check' },
  { key: 'repairing', label: 'Repairing', desc: 'Component replacement & QA' },
  { key: 'ready', label: 'Ready', desc: 'Tested & ready for pickup' },
];

export const SAMPLE_REPAIRS = {
  'ZEN-1042': {
    token: 'ZEN-1042',
    customer: 'Karthik R.',
    device: 'iPhone 13 (Midnight)',
    issue: 'OLED Display & Touch Replacement',
    stageIndex: 2, // 0: Received, 1: Diagnosing, 2: Repairing, 3: Ready
    updatedAt: 'Today, 2:30 PM',
    eta: 'Today, 6:00 PM',
    notes: 'Original-grade OLED panel fitted; running touch calibration & TrueTone check.',
  },
  'ZEN-1043': {
    token: 'ZEN-1043',
    customer: 'Priya S.',
    device: 'Samsung Galaxy A54 5G',
    issue: 'Charging Port & Fast-Charge IC',
    stageIndex: 3,
    updatedAt: 'Today, 1:15 PM',
    eta: 'Ready for Pickup',
    notes: 'Type-C sub-board replaced. 25W Super Fast Charging verified.',
  },
  'ZEN-1044': {
    token: 'ZEN-1044',
    customer: 'Aravind M.',
    device: 'Redmi Note 12 Pro',
    issue: 'Liquid Spill Diagnostics',
    stageIndex: 1,
    updatedAt: 'Today, 3:10 PM',
    eta: 'Tomorrow, 11:00 AM',
    notes: 'Ultrasonic motherboard cleaning in progress; checking display flex.',
  },
  'ZEN-1045': {
    token: 'ZEN-1045',
    customer: 'Divya K.',
    device: 'Vivo V27 Pro',
    issue: 'Battery Replacement',
    stageIndex: 0,
    updatedAt: 'Today, 3:40 PM',
    eta: 'Today, 7:30 PM',
    notes: 'Device checked in at Anna Nagar West Extn counter.',
  },
};
