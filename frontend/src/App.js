import { useEffect, useState, useRef } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Lenis from "lenis";
import IntroSequence from "@/components/IntroSequence";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import Home from "@/pages/Home";
import QuoteRequest from "@/pages/QuoteRequest";
import ServiceDetail from "@/pages/ServiceDetail";
import IndustryDetail from "@/pages/IndustryDetail";
import { Privacy, Terms } from "@/pages/Legal";
import NotFound from "@/pages/NotFound";

function ScrollManager() {
  const location = useLocation();
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.slice(1);
      setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 300);
    } else if (location.state?.scrollTo) {
      setTimeout(() => document.getElementById(location.state.scrollTo)?.scrollIntoView({ behavior: "smooth" }), 300);
    } else {
      window.scrollTo({ top: 0 });
    }
  }, [location]);
  return null;
}

function Layout() {
  return (
    <>
      <ScrollManager />
      <Navigation />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/request-a-quote" element={<QuoteRequest />} />
        <Route path="/services/:slug" element={<ServiceDetail />} />
        <Route path="/industries/:slug" element={<IndustryDetail />} />
        <Route path="/privacy-policy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
      <WhatsAppButton />
    </>
  );
}

function App() {
  const [introDone, setIntroDone] = useState(false);
  const lenisRef = useRef(null);

  const reduced = typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    if (reduced) return;
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    lenisRef.current = lenis;
    let raf;
    const loop = (t) => { lenis.raf(t); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); lenis.destroy(); };
  }, [reduced]);

  const [showIntro] = useState(() => {
    try {
      if (new URLSearchParams(window.location.search).has("nointro")) return false;
      return !localStorage.getItem("rg_intro_seen");
    } catch (e) { return true; }
  });

  useEffect(() => {
    if (!showIntro) setIntroDone(true);
    if (showIntro && !introDone) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [showIntro, introDone]);

  return (
    <div className="App">
      <BrowserRouter>
        {showIntro && !introDone && <IntroSequence onFinish={() => setIntroDone(true)} />}
        <Layout />
      </BrowserRouter>
    </div>
  );
}

export default App;
