import { MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '../data/config';

export default function FloatingWhatsApp() {
  return (
    <a
      href={getWhatsAppUrl('Hi ZEN² Mobiles! I have a quick enquiry.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-cyan-500 text-white shadow-[0_8px_30px_rgba(16,185,129,0.5)] transition-transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-cyan-400"
    >
      <MessageCircle className="h-6 w-6" />
    </a>
  );
}
