import { Link } from "react-router-dom";
import { Instagram, Linkedin, Phone, Mail, MessageCircle, ArrowUpRight } from "lucide-react";
import { company, contact, services, industries } from "../lib/content";

export default function Footer() {
  return (
    <footer data-testid="site-footer" className="relative bg-navy text-white grain overflow-hidden">
      <div className="relative z-[2] mx-auto max-w-[1400px] px-5 md:px-10 pt-20 md:pt-28 pb-10">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <img src={company.logo} alt="Rudra Globe" className="w-11 h-11 rounded-full bg-white object-cover" />
              <div>
                <div className="font-display font-bold text-xl tracking-tight">RUDRA GLOBE</div>
                <div className="text-sky text-[11px] tracking-[0.28em] uppercase">Universal Trade Partner</div>
              </div>
            </div>
            <p className="mt-6 text-white/60 max-w-sm leading-relaxed text-sm">
              Freight forwarding, customs clearance and export-import consultancy — helping businesses move
              confidently across borders.
            </p>
            <div className="mt-6 flex gap-3">
              <a data-testid="footer-instagram" href={contact.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center hover:bg-white hover:text-navy transition-colors">
                <Instagram size={17} />
              </a>
              <a data-testid="footer-linkedin" href={contact.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center hover:bg-white hover:text-navy transition-colors">
                <Linkedin size={17} />
              </a>
            </div>
          </div>

          <div className="lg:col-span-3 grid grid-cols-2 gap-8">
            <div>
              <div className="text-[11px] tracking-[0.24em] uppercase text-white/55 mb-4">Services</div>
              <ul className="space-y-2.5 text-sm">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link to={`/services/${s.slug}`} className="text-white/70 hover:text-sky transition-colors">{s.title}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="text-[11px] tracking-[0.24em] uppercase text-white/55 mb-4">Industries</div>
              <ul className="space-y-2.5 text-sm">
                {industries.map((s) => (
                  <li key={s.slug}>
                    <Link to={`/industries/${s.slug}`} className="text-white/70 hover:text-sky transition-colors">{s.title.split(" & ")[0]}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="text-[11px] tracking-[0.24em] uppercase text-white/55 mb-4">Get in touch</div>
            <div className="space-y-3 text-sm">
              <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="flex items-center gap-3 text-white/70 hover:text-sky transition-colors"><Phone size={15} /> {contact.phone}</a>
              <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-white/70 hover:text-sky transition-colors"><MessageCircle size={15} /> {contact.whatsappDisplay}</a>
              <a href={`mailto:${contact.email}`} className="flex items-center gap-3 text-white/70 hover:text-sky transition-colors"><Mail size={15} /> {contact.email}</a>
            </div>
            <div className="mt-6 grid sm:grid-cols-2 gap-5">
              {contact.offices.map((o) => (
                <div key={o.city}>
                  <div className="text-white text-sm font-medium mb-1">{o.city}</div>
                  <p className="text-white/65 text-xs leading-relaxed">{o.lines.join(" ")}</p>
                  <a href={o.map} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sky text-xs mt-1.5 hover:underline">View location <ArrowUpRight size={12} /></a>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/55">
          <div>© {new Date().getFullYear()} Rudra Globe. All rights reserved.</div>
          <div className="flex gap-6">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms &amp; Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
