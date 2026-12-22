import { useLocation } from 'react-router-dom';
import { WHATSAPP_URL } from '../../lib/contact';
import WhatsAppIcon from './WhatsAppIcon';

/** Floating "chat on WhatsApp" button, bottom-right on every public page. */
const HIDDEN_ON = ['/admin', '/dashboard', '/signin', '/forgot-password'];

const WhatsAppButton = () => {
  const { pathname } = useLocation();
  if (HIDDEN_ON.some((p) => pathname.startsWith(p))) return null;
  return (
  <a
    href={WHATSAPP_URL}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Chat with us on WhatsApp"
    className="group fixed bottom-5 right-5 z-30 flex items-center gap-2 rounded-full bg-[#25D366] p-3.5 text-white shadow-[0_10px_30px_-8px_rgba(37,211,102,0.6)] transition-all duration-300 hover:bg-[#1EBE5A] md:bottom-7 md:right-7"
  >
    <WhatsAppIcon className="h-7 w-7" />
    <span className="hidden max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold transition-all duration-300 group-hover:max-w-[10rem] group-hover:pr-1 md:inline">
      Chat with us
    </span>
  </a>
  );
};

export default WhatsAppButton;
