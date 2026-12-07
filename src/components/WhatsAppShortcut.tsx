import { MessageCircle } from 'lucide-react';

const waUrl = 'https://wa.me/6281234567890?text=' +
  encodeURIComponent('Halo Admin ACD Collection, saya ingin menanyakan daftar harga grosir inner muslim.');

export function WhatsAppShortcut() {
  return (
    <a href={waUrl} target="_blank" rel="noopener noreferrer" className="action action-blue min-w-11 px-0">
      <MessageCircle aria-hidden="true" size={20} strokeWidth={1.75} />
      <span className="sr-only">Chat WhatsApp</span>
    </a>
  );
}
