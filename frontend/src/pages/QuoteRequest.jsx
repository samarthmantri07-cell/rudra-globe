import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft, Check } from "lucide-react";
import { submitQuote } from "../lib/api";
import { services } from "../lib/content";

const field =
  "w-full bg-transparent border-b border-navy/15 py-3 text-mist placeholder-haze focus:border-navy focus:outline-none transition-colors";
const labelC = "text-xs tracking-wide text-fog";

export default function QuoteRequest() {
  const [form, setForm] = useState({
    fullName: "", companyName: "", email: "", phone: "", service: services[0].title,
    origin: "", destination: "", shipmentType: "", cargoType: "", weight: "", volume: "", message: "",
  });
  const [status, setStatus] = useState("idle");
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (!form.fullName || !form.email || !form.phone) { setStatus("error"); return; }
    setStatus("loading");
    try { await submitQuote(form); setStatus("success"); window.scrollTo({ top: 0, behavior: "smooth" }); }
    catch (err) { setStatus("error"); }
  };

  return (
    <div className="bg-ink1 min-h-screen pt-[68px]">
      <section className="bg-navy text-white grain relative overflow-hidden">
        <div className="relative z-[2] mx-auto max-w-[1100px] px-5 md:px-10 py-20 md:py-28">
          <Link to="/" className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm mb-8 transition-colors"><ArrowLeft size={15} /> Back to home</Link>
          <div className="text-xs tracking-[0.28em] uppercase text-sky">Request a Quote</div>
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tighter mt-4">Tell us what<br />you're moving.</h1>
          <p className="text-white/60 mt-6 max-w-lg">Share your requirement and our team will get back with a tailored proposal.</p>
        </div>
      </section>

      <section className="mx-auto max-w-[1100px] px-5 md:px-10 py-16 md:py-24">
        <AnimatePresence mode="wait">
          {status === "success" ? (
            <motion.div key="ok" data-testid="quote-success" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-ink2 rounded-2xl border border-navy/15 p-12 text-center max-w-xl mx-auto">
              <div className="w-16 h-16 rounded-full bg-navy text-white flex items-center justify-center mx-auto"><Check size={30} /></div>
              <h2 className="font-display text-4xl font-medium mt-6">Request received.</h2>
              <p className="text-fog mt-3">We'll get back to you shortly with next steps.</p>
              <Link to="/" className="inline-flex items-center gap-2 mt-8 bg-navy text-white px-7 py-3.5 rounded-full hover:bg-rblue transition-colors">Return home <ArrowRight size={16} /></Link>
            </motion.div>
          ) : (
            <motion.form key="form" onSubmit={submit} data-testid="quote-form" className="bg-ink2 rounded-2xl border border-navy/15 p-7 md:p-12 shadow-[0_20px_60px_rgba(11,27,61,0.05)]">
              <div className="text-xs tracking-[0.2em] uppercase text-sky mb-6">Contact</div>
              <div className="grid sm:grid-cols-2 gap-6">
                <div><label className={labelC}>Full Name *</label><input data-testid="quote-fullName" className={field} value={form.fullName} onChange={set("fullName")} required /></div>
                <div><label className={labelC}>Company</label><input data-testid="quote-company" className={field} value={form.companyName} onChange={set("companyName")} /></div>
                <div><label className={labelC}>Email *</label><input data-testid="quote-email" type="email" className={field} value={form.email} onChange={set("email")} required /></div>
                <div><label className={labelC}>Phone *</label><input data-testid="quote-phone" className={field} value={form.phone} onChange={set("phone")} required /></div>
              </div>

              <div className="text-xs tracking-[0.2em] uppercase text-sky mt-12 mb-6">Service</div>
              <div className="flex flex-wrap gap-3">
                {services.map((s) => (
                  <button type="button" key={s.slug} data-testid={`quote-service-${s.slug}`} onClick={() => setForm({ ...form, service: s.title })}
                    className={`px-5 py-2.5 rounded-full text-sm border transition-colors ${form.service === s.title ? "bg-navy text-white border-navy" : "border-navy/20 text-fog hover:border-white/40"}`}>
                    {s.title}
                  </button>
                ))}
              </div>

              <div className="text-xs tracking-[0.2em] uppercase text-sky mt-12 mb-6">Shipment</div>
              <div className="grid sm:grid-cols-2 gap-6">
                <div><label className={labelC}>Origin</label><input data-testid="quote-origin" className={field} value={form.origin} onChange={set("origin")} /></div>
                <div><label className={labelC}>Destination</label><input data-testid="quote-destination" className={field} value={form.destination} onChange={set("destination")} /></div>
                <div><label className={labelC}>Shipment Type</label><input className={field} value={form.shipmentType} onChange={set("shipmentType")} placeholder="FCL / LCL / Air" /></div>
                <div><label className={labelC}>Cargo Type</label><input className={field} value={form.cargoType} onChange={set("cargoType")} /></div>
                <div><label className={labelC}>Approx. Weight</label><input className={field} value={form.weight} onChange={set("weight")} /></div>
                <div><label className={labelC}>Approx. Volume</label><input className={field} value={form.volume} onChange={set("volume")} /></div>
              </div>

              <div className="text-xs tracking-[0.2em] uppercase text-sky mt-12 mb-6">Message</div>
              <textarea data-testid="quote-message" rows={3} className={`${field} resize-none`} value={form.message} onChange={set("message")} placeholder="Additional requirements" />

              {status === "error" && <p className="text-destructive text-sm mt-6">Please complete the required fields (Name, Email, Phone).</p>}

              <button data-testid="quote-submit" type="submit" disabled={status === "loading"} className="mt-10 inline-flex items-center gap-2 bg-navy text-white px-9 py-4 rounded-full font-medium hover:bg-rblue transition-colors group disabled:opacity-60">
                {status === "loading" ? "Submitting…" : "Request a Quote"}
                <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.form>
          )}
        </AnimatePresence>
      </section>
    </div>
  );
}
