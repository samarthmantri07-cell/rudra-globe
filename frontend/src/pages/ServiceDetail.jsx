import { useParams, Link, Navigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { Reveal, MaskedHeading, Overline } from "../components/Reveal";
import { services, journey } from "../lib/content";

export default function ServiceDetail() {
  const { slug } = useParams();
  const s = services.find((x) => x.slug === slug);
  if (!s) return <Navigate to="/404" replace />;

  return (
    <div className="bg-ink1 pt-[68px]">
      <section className="relative h-[70vh] min-h-[460px] overflow-hidden bg-navy">
        <img src={s.image} alt={s.title} className="absolute inset-0 w-full h-full object-cover opacity-45 scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/50 to-navy/30" />
        <div className="relative z-[2] h-full mx-auto max-w-[1400px] px-5 md:px-10 flex flex-col justify-end pb-16 text-white">
          <Link to="/#services" className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm mb-8 transition-colors"><ArrowLeft size={15} /> All services</Link>
          <span className="font-mono-x text-sky">{s.num}</span>
          <h1 className="font-display text-5xl sm:text-6xl lg:text-8xl font-extrabold tracking-tighter mt-3">
            <MaskedHeading immediate lines={s.title.split(" & ").length > 1 ? s.title.split(" & ").map((p, i) => (i === 0 ? p + " &" : p)) : [s.title]} />
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-[1100px] px-5 md:px-10 py-20 md:py-28">
        <Overline className="text-sky">Overview</Overline>
        <Reveal><p className="font-display text-2xl md:text-4xl font-medium tracking-tight mt-5 leading-[1.15] text-mist">{s.overview}</p></Reveal>

        <div className="mt-20 grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7">
            <Overline className="text-sky">Capabilities</Overline>
            <div className="mt-6 grid sm:grid-cols-2 gap-x-8 gap-y-1">
              {s.capabilities.map((c, i) => (
                <Reveal key={c} delay={i * 0.03}>
                  <div className="flex items-center gap-3 py-3 border-b border-white/15">
                    <Check size={16} className="text-sky shrink-0" />
                    <span className="text-fog">{c}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
          <Reveal className="lg:col-span-5">
            <div className="rounded-2xl bg-navy text-white p-8 h-full grain overflow-hidden">
              <div className="relative z-[2]">
                <Overline className="text-sky">What this means for your business</Overline>
                <p className="text-white/75 mt-5 leading-relaxed">{s.meaning}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-ink2 border-y border-white/15 py-20 md:py-28">
        <div className="mx-auto max-w-[1100px] px-5 md:px-10">
          <Overline className="text-sky">A typical trade journey</Overline>
          <h2 className="font-display text-3xl md:text-5xl font-medium tracking-tight mt-4 mb-12">How this service works.</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {journey.map((step, i) => (
              <Reveal key={step} delay={i * 0.06}>
                <div className="rounded-xl border border-white/15 bg-ink1 p-6 h-full">
                  <div className="font-mono-x text-sky text-sm">0{i + 1}</div>
                  <div className="font-display text-xl font-medium mt-3 text-mist">{step}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy text-white py-24 text-center">
        <div className="mx-auto max-w-[900px] px-5">
          <h2 className="font-display text-4xl md:text-6xl font-extrabold tracking-tighter">Ready to move forward?</h2>
          <Link to="/request-a-quote" className="inline-flex items-center gap-2 bg-white text-navy px-8 py-4 rounded-full font-medium mt-10 hover:bg-sky transition-colors group">
            Request a Quote <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </div>
  );
}
