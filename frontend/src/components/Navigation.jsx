import { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowRight } from "lucide-react";
import { company } from "../lib/content";

const links = [
  { label: "About", to: "/#about" },
  { label: "Services", to: "/#services" },
  { label: "Industries", to: "/#industries" },
  { label: "Sustainability", to: "/#sustainability" },
  { label: "Contact", to: "/#contact" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goTo = (to) => {
    setOpen(false);
    if (to.startsWith("/#")) {
      const id = to.slice(2);
      if (location.pathname !== "/") {
        navigate("/", { state: { scrollTo: id } });
      } else {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      navigate(to);
    }
  };

  const dark = true;

  return (
    <>
      <motion.header
        data-testid="main-nav"
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        className={`fixed top-0 inset-x-0 z-50 transition-[background,border,box-shadow] duration-500 ${
          scrolled
            ? "bg-ink1/85 backdrop-blur-xl border-b border-navy/15 shadow-[0_4px_30px_rgba(11,27,61,0.05)]"
            : "bg-ink1/70 backdrop-blur-md border-b border-navy/10"
        }`}
      >
        <nav className="mx-auto max-w-[1400px] px-5 md:px-10 h-[68px] flex items-center justify-between">
          <button
            data-testid="nav-logo"
            onClick={() => goTo("/#top")}
            className="flex items-center gap-3"
          >
            <img src={company.logo} alt="Rudra Globe" className="w-9 h-9 rounded-full object-cover bg-ink2" />
            <span className={`font-display font-bold tracking-tight text-lg ${dark ? "text-mist" : "text-white"}`}>
              RUDRA GLOBE
            </span>
          </button>

          <div className="hidden lg:flex items-center gap-9">
            {links.map((l) => (
              <button
                key={l.label}
                data-testid={`nav-${l.label.toLowerCase()}`}
                onClick={() => goTo(l.to)}
                className={`text-sm tracking-wide transition-colors ${
                  dark ? "text-fog hover:text-mist" : "text-white/80 hover:text-white"
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/request-a-quote"
              data-testid="nav-quote-btn"
              className="hidden sm:inline-flex items-center gap-2 bg-navy text-white text-sm px-5 py-2.5 rounded-full hover:bg-rblue transition-colors group"
            >
              Request a Quote
              <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
            </Link>
            <button
              data-testid="mobile-menu-btn"
              onClick={() => setOpen(true)}
              className={`lg:hidden ${dark ? "text-mist" : "text-white"}`}
              aria-label="Open menu"
            >
              <Menu size={24} />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            data-testid="mobile-menu"
            className="fixed inset-0 z-[60] bg-navy text-white flex flex-col"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="h-[68px] px-5 flex items-center justify-between border-b border-white/10">
              <span className="font-display font-bold tracking-tight text-lg">RUDRA GLOBE</span>
              <button data-testid="mobile-menu-close" onClick={() => setOpen(false)} aria-label="Close menu">
                <X size={26} />
              </button>
            </div>
            <div className="flex-1 flex flex-col justify-center px-8 gap-2">
              {links.map((l, i) => (
                <motion.button
                  key={l.label}
                  onClick={() => goTo(l.to)}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.06 }}
                  className="font-display text-4xl font-medium text-left py-2 border-b border-white/10"
                >
                  {l.label}
                </motion.button>
              ))}
              <Link
                to="/request-a-quote"
                onClick={() => setOpen(false)}
                className="mt-8 inline-flex items-center justify-center gap-2 bg-sky text-mist font-medium px-6 py-4 rounded-full"
              >
                Request a Quote <ArrowRight size={17} />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
