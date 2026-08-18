import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { submitContact } from "../lib/api";
import { services } from "../lib/content";

const field =
  "w-full bg-transparent border-b border-navy/15 py-3 text-mist placeholder-haze focus:border-navy focus:outline-none transition-colors";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", company: "", email: "", phone: "", service: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setStatus("error");
      return;
    }
    setStatus("loading");
    try {
      await submitContact(form);
      setStatus("success");
    } catch (err) {
      setStatus("error");
    }
  };

  return (
    <div data-testid="contact-form-wrap" className="bg-surface rounded-2xl border border-navy/15 p-7 md:p-10 shadow-[0_20px_60px_rgba(0,0,0,0.25)]">
      <AnimatePresence mode="wait">
        {status === "success" ? (
          <motion.div
            key="success"
            data-testid="contact-success"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="py-10 text-center"
          >
            <div className="w-14 h-14 rounded-full bg-navy text-white flex items-center justify-center mx-auto"><Check size={26} /></div>
            <h3 className="font-display text-3xl font-medium mt-6">Message received.</h3>
            <p className="text-fog mt-3">We'll get back to you shortly.</p>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={submit} className="grid sm:grid-cols-2 gap-6" data-testid="contact-form">
            <div>
              <label className="text-xs tracking-wide text-fog">Name *</label>
              <input data-testid="contact-name" className={field} value={form.name} onChange={set("name")} placeholder="Your name" required />
            </div>
            <div>
              <label className="text-xs tracking-wide text-fog">Company</label>
              <input data-testid="contact-company" className={field} value={form.company} onChange={set("company")} placeholder="Company name" />
            </div>
            <div>
              <label className="text-xs tracking-wide text-fog">Email *</label>
              <input data-testid="contact-email" type="email" className={field} value={form.email} onChange={set("email")} placeholder="you@company.com" required />
            </div>
            <div>
              <label className="text-xs tracking-wide text-fog">Phone</label>
              <input data-testid="contact-phone" className={field} value={form.phone} onChange={set("phone")} placeholder="+91 ..." />
            </div>
            <div className="sm:col-span-2">
              <label className="text-xs tracking-wide text-fog">Service</label>
              <select data-testid="contact-service" className={`${field} [&>option]:bg-navy [&>option]:text-white`} value={form.service} onChange={set("service")}>
                <option value="">Select a service</option>
                {services.map((s) => <option key={s.slug} value={s.title}>{s.title}</option>)}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="text-xs tracking-wide text-fog">Message *</label>
              <textarea data-testid="contact-message" rows={3} className={`${field} resize-none`} value={form.message} onChange={set("message")} placeholder="Tell us about your requirement" required />
            </div>
            {status === "error" && (
              <p className="sm:col-span-2 text-destructive text-sm">Please complete the required fields and try again.</p>
            )}
            <div className="sm:col-span-2">
              <button
                data-testid="contact-submit"
                type="submit"
                disabled={status === "loading"}
                className="inline-flex items-center gap-2 bg-navy text-white px-8 py-4 rounded-full hover:bg-rblue transition-colors group disabled:opacity-60"
              >
                {status === "loading" ? "Sending…" : "Send Message"}
                <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
