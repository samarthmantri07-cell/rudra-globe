import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-navy text-white grain relative overflow-hidden flex items-center justify-center px-6">
      <div className="relative z-[2] text-center">
        <div className="font-mono-x text-sky text-sm tracking-[0.3em]">404</div>
        <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tighter mt-6 max-w-3xl">
          THIS SHIPMENT TOOK<br />A WRONG TURN.
        </h1>
        <p className="text-white/60 mt-6">The page you're looking for couldn't be found.</p>
        <Link to="/" className="inline-flex items-center gap-2 bg-white text-navy px-8 py-4 rounded-full font-medium mt-10 hover:bg-sky transition-colors group">
          Return Home <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
}
