import { MessageCircle } from "lucide-react";
import { contact } from "../lib/content";

export default function WhatsAppButton() {
  const href = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(
    "Hello Rudra Globe, I'd like to discuss a trade / logistics requirement."
  )}`;
  return (
    <a
      data-testid="whatsapp-float-btn"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Rudra Globe on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 flex items-center"
    >
      <span className="pointer-events-none mr-3 hidden md:block opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-300 bg-navy text-white text-xs px-3 py-2 rounded-lg shadow-lg whitespace-nowrap">
        Chat on WhatsApp
      </span>
      <span className="relative w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-[0_10px_30px_rgba(37,211,102,0.4)] hover:scale-105 transition-transform">
        <MessageCircle size={26} fill="white" strokeWidth={0} />
        <span className="absolute inline-flex h-14 w-14 rounded-full bg-[#25D366] opacity-40 animate-ping" />
      </span>
    </a>
  );
}
