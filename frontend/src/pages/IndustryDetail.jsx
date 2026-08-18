import { useParams, Link, Navigate } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Reveal, MaskedHeading, Overline } from "../components/Reveal";
import { industries, services } from "../lib/content";

export default function IndustryDetail() {
  const { slug } = useParams();
  const ind = industries.find((x) => x.slug === slug);
  if (!ind) return <Navigate to="/404" replace />;

  return (
    <div className="bg-ink1 pt-[68px]">
      <section className="relative h-[70vh] min-h-[460px] overflow-hidden bg-navy">
        <img src={ind.image} alt={ind.title} className="absolute inset-0 w-full h-full object-cover opacity-45 scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/50 to-navy/30" />
        <div className="relative z-[2] h-full mx-auto max-w-[1400px] px-5 md:px-10 flex flex-col justify-end pb-16 text-white">
          <Link to="/#industries" className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm mb-8 transition-colors"><ArrowLeft size={15} /> All industries</Link>
          <span className="font-mono-x text-sky">{ind.num}</span>
          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tighter mt-3 max-w-4xl">
            <MaskedHeading immediate lines={[ind.title]} />
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-[1100px] px-5 md:px-10 py-20 md:py-28">
        <Overline className="text-sky">Overview</Overline>
        <Reveal><p className="font-display text-2xl md:text-3xl font-medium tracking-tight mt-5 leading-[1.2] text-mist">{ind.short}</p></Reveal>

        <div className="mt-16 grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6">
            <Overline className="text-sky">Products we handle</Overline>
            <div className="mt-6 flex flex-wrap gap-3">
              {ind.products.map((p) => (
                <span key={p} className="px-4 py-2 rounded-full border border-white/15 bg-white text-navy/80 text-sm">{p}</span>
              ))}
            </div>
          </div>
          <Reveal className="lg:col-span-6">
            <div className="rounded-2xl bg-navy text-white p-8 grain overflow-hidden h-full">
              <div className="relative z-[2]">
                <Overline className="text-sky">Logistics considerations</Overline>
                <p className="text-white/75 mt-5 leading-relaxed">{ind.logistics}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-ink2 border-y border-white/15 py-20 md:py-28">
        <div className="mx-auto max-w-[1100px] px-5 md:px-10">
          <Overline className="text-sky">Relevant services</Overline>
          <h2 className="font-display text-3xl md:text-5xl font-medium tracking-tight mt-4 mb-12">How we support this sector.</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={i * 0.06}>
                <Link to={`/services/${s.slug}`} className="group block rounded-xl border border-white/15 bg-ink1 p-7 h-full hover:-translate-y-1 transition-transform">
                  <div className="font-mono-x text-sky text-sm">{s.num}</div>
                  <div className="font-display text-xl font-medium mt-3 text-mist">{s.title}</div>
                  <span className="inline-flex items-center gap-1 text-sky text-sm mt-4">Learn more <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" /></span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy text-white py-24 text-center">
        <div className="mx-auto max-w-[900px] px-5">
          <h2 className="font-display text-4xl md:text-6xl font-extrabold tracking-tighter">Shipping in this sector?</h2>
          <Link to="/request-a-quote" className="inline-flex items-center gap-2 bg-white text-navy px-8 py-4 rounded-full font-medium mt-10 hover:bg-sky transition-colors group">
            Request a Quote <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </div>
  );
}
