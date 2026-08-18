import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowDown, Phone, Mail, MessageCircle, ArrowUpRight } from "lucide-react";
import { Reveal, MaskedHeading, Overline } from "../components/Reveal";
import Marquee from "../components/Marquee";
import TradeMap from "../components/TradeMap";
import ValuesSection from "../components/ValuesSection";
import ContactForm from "../components/ContactForm";
import { company, contact, services, industries, whyUs, sustainability, journey } from "../lib/content";

export default function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const videoY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const videoScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.2]);

  return (
    <div id="top" className="bg-ink1">
      {/* ================= HERO ================= */}
      <section ref={heroRef} className="relative h-[100svh] min-h-[640px] overflow-hidden bg-navy">
        <motion.video
          style={{ y: videoY, scale: videoScale }}
          className="absolute inset-0 w-full h-full object-cover"
          src={company.video}
          poster="https://images.unsplash.com/photo-1552207802-77bcb0d13122?crop=entropy&cs=srgb&fm=jpg&q=85&w=1600"
          muted
          loop
          autoPlay
          playsInline
        />
        <div className="absolute inset-0 bg-navy/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/60 to-navy/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/70 via-navy/20 to-transparent" />
        <div className="relative z-[2] h-full mx-auto max-w-[1400px] px-5 md:px-10 flex flex-col justify-end pb-20 md:pb-28 [text-shadow:0_2px_24px_rgba(5,11,20,0.55)]">
          <Reveal delay={0.1}><Overline className="text-sky">Rudra Globe — Universal Trade Partner</Overline></Reveal>
          <h1 className="font-display text-white font-extrabold tracking-tighter leading-[0.92] text-6xl sm:text-8xl lg:text-[8.5rem] mt-5">
            <MaskedHeading immediate lines={["GLOBAL TRADE."]} delay={0.2} />
            <MaskedHeading immediate lines={["SIMPLIFIED."]} delay={0.34} className="text-sky" />
          </h1>
          <Reveal delay={0.7} className="mt-7 max-w-xl">
            <p className="text-white/90 text-base md:text-lg leading-relaxed">
              Freight forwarding, customs clearance and export-import consultancy — helping businesses move
              confidently across borders.
            </p>
          </Reveal>
          <Reveal delay={0.85} className="mt-9 flex flex-wrap gap-4">
            <Link data-testid="hero-quote-btn" to="/request-a-quote" className="inline-flex items-center gap-2 bg-white text-navy px-7 py-4 rounded-full font-medium hover:bg-sky transition-colors group">
              Request a Quote <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <a data-testid="hero-services-btn" href="#services" className="inline-flex items-center gap-2 border border-white/30 text-white px-7 py-4 rounded-full font-medium hover:bg-white/10 transition-colors">
              Explore Services
            </a>
          </Reveal>
        </div>
        <div className="absolute bottom-6 right-5 md:right-10 z-[2] flex items-center gap-3 text-white/60">
          <span className="text-[10px] tracking-[0.3em] uppercase">Scroll to explore</span>
          <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.6, repeat: Infinity }}><ArrowDown size={16} /></motion.div>
        </div>
      </section>

      {/* ================= MARQUEE ================= */}
      <div className="bg-ink1 border-y border-white/15 py-8 text-mist">
        <Marquee items={["FREIGHT FORWARDING", "CUSTOMS CLEARANCE", "AGRO-COMMODITIES", "CONSULTANCY", "MULTIMODAL TRANSPORT"]} />
      </div>

      {/* ================= COMPANY INTRO (01) ================= */}
      <section id="about" className="relative bg-ink1 py-24 md:py-36 overflow-hidden">
        <div className="mx-auto max-w-[1400px] px-5 md:px-10 grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6">
            <Overline className="text-sky">01 — The Company</Overline>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.02] mt-5">
              <MaskedHeading lines={["ONE PARTNER.", "FROM ORIGIN", "TO DESTINATION."]} />
            </h2>
            <Reveal delay={0.2}>
              <p className="text-fog text-lg leading-relaxed mt-8 max-w-xl">
                Rudra Globe connects businesses to international markets — planning routes, preparing documentation
                and coordinating movement across air, sea and land, so trade feels less like logistics and more
                like momentum.
              </p>
              <div className="mt-8 flex items-center gap-4">
                <motion.div
                  className="h-px bg-sky/50"
                  initial={{ width: 0 }}
                  whileInView={{ width: 64 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
                />
                <p className="text-fog text-sm">Based in Pune &amp; Latur, Maharashtra, India.</p>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="pointer-events-none absolute -top-10 -right-2 md:-right-6 font-display font-extrabold text-[120px] md:text-[180px] leading-none text-white/[0.04] select-none">01</div>
            <motion.div
              className="relative rounded-2xl overflow-hidden border border-white/10"
              initial={{ clipPath: "inset(0 0 100% 0)", opacity: 0.4 }}
              whileInView={{ clipPath: "inset(0 0 0% 0)", opacity: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.img
                src="https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?crop=entropy&cs=srgb&fm=jpg&q=85&w=1400"
                alt="Port terminal with stacked shipping containers"
                className="w-full h-[340px] md:h-[440px] object-cover"
                initial={{ scale: 1.12 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 text-xs tracking-[0.2em] uppercase text-white/80">Freight · Customs · Consultancy</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================= CORE SERVICES (02) ================= */}
      <section id="services" className="relative bg-ink2 py-24 md:py-32 border-y border-white/15">
        <div className="mx-auto max-w-[1400px] px-5 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <Overline className="text-sky">02 — What we do</Overline>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight mt-4">Three core services.</h2>
            </div>
            <p className="text-fog max-w-sm">Editorial precision across every stage of the trade lifecycle.</p>
          </div>

          <div className="space-y-5">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={i * 0.06}>
                <Link
                  to={`/services/${s.slug}`}
                  data-testid={`service-card-${s.slug}`}
                  className="group grid md:grid-cols-12 gap-6 items-center rounded-2xl border border-white/15 overflow-hidden hover:border-white/15 transition-colors bg-ink1"
                >
                  <div className="md:col-span-4 relative h-56 md:h-64 overflow-hidden">
                    <img src={s.image} alt={s.title} className="w-full h-full object-cover scale-105 group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-navy/20" />
                  </div>
                  <div className="md:col-span-7 py-6 md:py-8 px-6 md:px-2">
                    <div className="flex items-center gap-4">
                      <span className="font-mono-x text-sky text-sm">{s.num}</span>
                      <span className="text-fog text-xs tracking-[0.2em] uppercase">{s.kicker}</span>
                    </div>
                    <h3 className="font-display text-3xl md:text-4xl font-medium tracking-tight mt-3">{s.title}</h3>
                    <p className="text-fog mt-3 max-w-xl leading-relaxed">{s.summary}</p>
                  </div>
                  <div className="md:col-span-1 pb-6 md:pb-0 px-6 md:px-0 flex md:justify-center">
                    <span className="w-12 h-12 rounded-full border border-white/15 flex items-center justify-center text-mist group-hover:bg-navy group-hover:text-white transition-colors">
                      <ArrowRight size={18} className="group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= GLOBAL TRADE MAP ================= */}
      <section id="global-trade" className="relative bg-navy text-white grain overflow-hidden py-24 md:py-36">
        <div className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 w-[70%] h-[70%] rounded-full opacity-60" style={{ background: "radial-gradient(circle, rgba(141,181,229,0.10) 0%, rgba(11,27,61,0) 70%)" }} />
        <div className="relative z-[2] mx-auto max-w-[1400px] px-5 md:px-10 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-4">
            <Overline className="text-sky">Global trade</Overline>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight mt-4 leading-[1.02]">
              <MaskedHeading lines={["MOVING", "BUSINESS", "ACROSS", "BORDERS."]} />
            </h2>
            <p className="text-white/70 mt-6 max-w-sm leading-relaxed">
              From a single point in India, we coordinate movement outward — a visual representation of trade
              in motion, not a claim of markets served.
            </p>
            <div className="mt-8 flex flex-wrap gap-5 text-xs text-white/60">
              <span className="inline-flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-white" /> India origin</span>
              <span className="inline-flex items-center gap-2"><span className="w-5 h-px bg-sky" /> Trade route</span>
              <span className="inline-flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-[#CFE3F7]" /> World region</span>
            </div>
          </div>
          <div className="lg:col-span-8">
            <div className="relative rounded-2xl border border-white/10 bg-white/[0.02] p-3 md:p-5">
              <TradeMap />
            </div>
          </div>
        </div>
      </section>

      {/* ================= ABOUT / FOUNDER (03) ================= */}
      <section className="relative bg-ink1 py-24 md:py-36">
        <div className="mx-auto max-w-[1400px] px-5 md:px-10">
          <Overline className="text-sky">03 — About Rudra Globe</Overline>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight mt-5 max-w-3xl leading-[1.02]">
            <MaskedHeading lines={["BUILT TO MAKE", "GLOBAL TRADE EASIER."]} />
          </h2>

          <div className="mt-16 grid lg:grid-cols-12 gap-10">
            <Reveal className="lg:col-span-5">
              <div className="relative rounded-2xl bg-navy text-white p-10 h-full grain overflow-hidden">
                <div className="relative z-[2]">
                  <div className="font-display text-7xl font-extrabold text-sky/30">SR</div>
                  <h3 className="font-display text-2xl font-medium mt-6">{company.founder}</h3>
                  <p className="text-sky text-sm tracking-wide">{company.founderRole}</p>
                  <p className="text-white/60 mt-5 leading-relaxed text-sm">
                    Rudra Globe was founded by {company.founder} with a focused exporter–importer network, growing
                    into a broader trade and logistics partner working across industrial and agriculture-related
                    products.
                  </p>
                </div>
              </div>
            </Reveal>
            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
              <Reveal delay={0.1} className="rounded-2xl border border-white/15 bg-ink2 p-8">
                <div className="text-xs tracking-[0.2em] uppercase text-sky mb-3">Mission</div>
                <p className="text-fog leading-relaxed">
                  To make international trade simpler and more reliable for every business we serve — with accurate
                  documentation, dependable coordination and honest guidance.
                </p>
              </Reveal>
              <Reveal delay={0.18} className="rounded-2xl border border-white/15 bg-ink2 p-8">
                <div className="text-xs tracking-[0.2em] uppercase text-sky mb-3">Vision</div>
                <p className="text-fog leading-relaxed">
                  To be a trusted universal trade partner, moving business across borders with clarity, integrity
                  and care at every step.
                </p>
              </Reveal>
              <Reveal delay={0.24} className="sm:col-span-2 rounded-2xl border border-white/15 bg-ink2 p-8">
                <div className="text-xs tracking-[0.2em] uppercase text-sky mb-3">The Journey</div>
                <p className="text-fog leading-relaxed">
                  Founded on a focused exporter/importer network, Rudra Globe developed into a broader trade and
                  logistics partner — today working across agriculture, industrial goods, food and consumer sectors.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ================= INDUSTRIES ================= */}
      <section id="industries" className="relative bg-ink2 py-24 md:py-32 border-y border-white/15">
        <div className="mx-auto max-w-[1400px] px-5 md:px-10">
          <Overline className="text-sky">04 — Industries</Overline>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight mt-4 mb-14">Sectors we serve.</h2>
          <div className="grid md:grid-cols-2 gap-5">
            {industries.map((ind, i) => (
              <Reveal key={ind.slug} delay={i * 0.06}>
                <Link
                  to={`/industries/${ind.slug}`}
                  data-testid={`industry-card-${ind.slug}`}
                  className="group relative block rounded-2xl overflow-hidden h-[300px]"
                >
                  <img src={ind.image} alt={ind.title} className="absolute inset-0 w-full h-full object-cover scale-105 group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/40 to-navy/10" />
                  <div className="absolute inset-0 p-8 flex flex-col justify-end text-white">
                    <span className="font-mono-x text-sky text-sm">{ind.num}</span>
                    <h3 className="font-display text-2xl md:text-3xl font-medium mt-2">{ind.title}</h3>
                    <p className="text-white/70 text-sm mt-2 max-w-md">{ind.short}</p>
                    <span className="inline-flex items-center gap-1 text-sky text-sm mt-4 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all">
                      Explore industry <ArrowUpRight size={15} />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= WHY RUDRA GLOBE ================= */}
      <section className="relative bg-ink1 py-24 md:py-32">
        <div className="mx-auto max-w-[1400px] px-5 md:px-10">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4">
              <Overline className="text-sky">05 — Why Rudra Globe</Overline>
              <h2 className="font-display text-4xl sm:text-5xl font-medium tracking-tight mt-4">Why our logistics excel.</h2>
            </div>
            <div className="lg:col-span-8">
              {whyUs.map((w, i) => (
                <Reveal key={w} delay={i * 0.05}>
                  <div className="flex items-center gap-6 py-6 border-b border-white/15 group">
                    <span className="font-mono-x text-sm text-sky">0{i + 1}</span>
                    <span className="font-display text-2xl md:text-3xl font-medium tracking-tight text-mist group-hover:translate-x-1 transition-transform">{w}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= VALUES ================= */}
      <ValuesSection />

      {/* ================= SUSTAINABILITY ================= */}
      <section id="sustainability" className="relative bg-ink1 py-24 md:py-32">
        <div className="mx-auto max-w-[1400px] px-5 md:px-10">
          <Overline className="text-sky">06 — Sustainability</Overline>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight mt-4 max-w-2xl leading-[1.02]">
            <MaskedHeading lines={["TRADE THAT MOVES", "FORWARD RESPONSIBLY."]} />
          </h2>
          <div className="mt-14 grid md:grid-cols-3 gap-5">
            {sustainability.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.08}>
                <div className="rounded-2xl border border-white/15 bg-ink2 p-8 h-full hover:-translate-y-1 transition-transform">
                  <div className="font-mono-x text-sky text-sm">0{i + 1}</div>
                  <h3 className="font-display text-2xl font-medium mt-4">{s.title}</h3>
                  <p className="text-fog mt-3 leading-relaxed">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= BIG CTA ================= */}
      <section className="relative bg-navy text-white overflow-hidden">
        <img src="https://images.pexels.com/photos/36112907/pexels-photo-36112907.jpeg?auto=compress&cs=tinysrgb&w=1600" alt="" className="absolute inset-0 w-full h-full object-cover opacity-25" />
        <div className="relative z-[2] mx-auto max-w-[1400px] px-5 md:px-10 py-28 md:py-40 text-center">
          <h2 className="font-display text-5xl sm:text-6xl lg:text-8xl font-extrabold tracking-tighter leading-[0.95]">
            <MaskedHeading lines={["READY TO MOVE", "YOUR BUSINESS", "ACROSS BORDERS?"]} />
          </h2>
          <Reveal delay={0.4}><p className="text-white/70 mt-8 max-w-lg mx-auto">Let's discuss your next trade or logistics requirement.</p></Reveal>
          <Reveal delay={0.5} className="mt-10 flex flex-wrap gap-4 justify-center">
            <Link data-testid="cta-quote-btn" to="/request-a-quote" className="inline-flex items-center gap-2 bg-white text-navy px-8 py-4 rounded-full font-medium hover:bg-sky transition-colors group">
              Request a Quote <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <a data-testid="cta-talk-btn" href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 border border-white/30 px-8 py-4 rounded-full font-medium hover:bg-white/10 transition-colors">
              Talk to Rudra Globe
            </a>
          </Reveal>
        </div>
      </section>

      {/* ================= CONTACT ================= */}
      <section id="contact" className="relative bg-ink2 py-24 md:py-32 border-t border-white/15">
        <div className="mx-auto max-w-[1400px] px-5 md:px-10 grid lg:grid-cols-12 gap-14">
          <div className="lg:col-span-5">
            <Overline className="text-sky">07 — Contact</Overline>
            <h2 className="font-display text-4xl sm:text-5xl font-medium tracking-tight mt-4 leading-[1.05]">
              <MaskedHeading lines={["LET'S MOVE YOUR", "NEXT SHIPMENT", "FORWARD."]} />
            </h2>
            <div className="mt-10 space-y-4">
              <a href={`tel:${contact.phone.replace(/\s/g, "")}`} data-testid="contact-phone-link" className="flex items-center gap-4 text-mist hover:text-sky transition-colors"><Phone size={18} /> {contact.phone}</a>
              <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener noreferrer" data-testid="contact-whatsapp-link" className="flex items-center gap-4 text-mist hover:text-sky transition-colors"><MessageCircle size={18} /> {contact.whatsappDisplay} (WhatsApp)</a>
              <a href={`mailto:${contact.email}`} data-testid="contact-email-link" className="flex items-center gap-4 text-mist hover:text-sky transition-colors"><Mail size={18} /> {contact.email}</a>
            </div>
            <div className="mt-10 grid sm:grid-cols-2 gap-6">
              {contact.offices.map((o) => (
                <div key={o.city}>
                  <div className="font-display text-lg font-medium">{o.city}</div>
                  <p className="text-fog text-sm mt-2 leading-relaxed">{o.lines.join(" ")}</p>
                  <a href={o.map} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sky text-sm mt-2 hover:underline">View location <ArrowUpRight size={13} /></a>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
