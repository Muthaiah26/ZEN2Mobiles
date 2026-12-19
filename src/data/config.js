/**
 * ZEN² Mobiles — Central Business Configuration
 * Edit this file to update phone numbers, WhatsApp, address, shop hours, and stats.
 */

export const BUSINESS = {
  name: 'ZEN2Mobiles',
  shortName: 'ZEN2',
  tagline: 'Sales, Services & Accessories',
  subtitle: 'Futuristic Mobile & Computer Service Centre',
  description:
    'Your one-stop mobile repair, accessories, Xerox, printout, money transfer, recharge, courier, ticket booking & bill payment hub in Anna Nagar West Extn, Chennai.',

  // Address & Map
  address: '#7, Shop No. 1, Padubudhunagar Main Road, Anna Nagar West Extn, Chennai - 600101',
  shortAddress: 'Anna Nagar West Extn, Chennai - 600101',
  mapEmbedUrl:
    'https://www.google.com/maps?q=Anna+Nagar+West+Extension,+Chennai,+Tamil+Nadu+600101&output=embed',
  mapDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Padubudhunagar+Main+Road+Anna+Nagar+West+Extn+Chennai+600101',

  // Contact — Replace with your actual phone & WhatsApp number
  // Format for whatsappNumber: country code + 10-digit number, no '+' or spaces (e.g. '919876543210')
  whatsappNumber: '917401516666',
  displayPhone: '+91 7401516666',
  email: 'zen2mobiles.chennai@gmail.com',

  // Shop Hours (24-hour format in IST / Asia/Kolkata for live Open/Closed badge)
  hours: {
    timezone: 'Asia/Kolkata',
    weekdays: { label: 'Mon – Sat', open: '09:30', close: '21:30', display: '9:30 AM – 9:30 PM' },
    sunday: { label: 'Sunday', open: '10:00', close: '20:00', display: '10:00 AM – 8:00 PM' },
  },

  // Hero Stats
  stats: [
    { value: 5000, suffix: '+', label: 'Happy Customers' },
    { value: 10, suffix: '+', label: 'Core Services' },
    { value: 7, suffix: ' Days', label: 'Open Every Week' },
  ],

  // Social Links (update with real URLs when ready)
  socials: {
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
    youtube: 'https://youtube.com',
  },
};

/**
 * Generates a WhatsApp deep link with a prefilled message.
 * @param {string} message
 * @returns {string}
 */
export function getWhatsAppUrl(message = 'Hi ZEN² Mobiles! I would like to enquire about your services.') {
  const cleanNumber = BUSINESS.whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

/**
 * Checks if the shop is currently open in IST (Asia/Kolkata).
 * @returns {{ isOpen: boolean, statusText: string, nextInfo: string }}
 */
export function getShopStatus(now = new Date()) {
  try {
    const istString = now.toLocaleString('en-US', { timeZone: BUSINESS.hours.timezone });
    const istDate = new Date(istString);
    const day = istDate.getDay(); // 0 = Sunday
    const currentMinutes = istDate.getHours() * 60 + istDate.getMinutes();

    const schedule = day === 0 ? BUSINESS.hours.sunday : BUSINESS.hours.weekdays;
    const [openH, openM] = schedule.open.split(':').map(Number);
    const [closeH, closeM] = schedule.close.split(':').map(Number);

    const openMinutes = openH * 60 + openM;
    const closeMinutes = closeH * 60 + closeM;
    const isOpen = currentMinutes >= openMinutes && currentMinutes < closeMinutes;

    return {
      isOpen,
      statusText: isOpen ? 'Open Now' : 'Closed Now',
      nextInfo: isOpen
        ? `Closes at ${day === 0 ? '8:00 PM' : '9:30 PM'}`
        : `Opens at ${day === 0 ? '10:00 AM' : '9:30 AM'}`,
    };
  } catch {
    return { isOpen: true, statusText: 'Open Daily', nextInfo: '9:30 AM – 9:30 PM' };
  }
}
