import React from "react";
import { MapPin, Phone, Mail, Clock, ArrowUp, Flame } from "lucide-react";

interface FooterProps {
  onOpenReservation: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenReservation }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-white/10 bg-[#09090b] pt-16 pb-12 px-6 sm:px-8 relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto space-y-12 relative z-10">
        
        {/* 4 Column Information Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-xs">
          
          {/* Brand Identity */}
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-stone-900 border border-emerald-500/50 flex items-center justify-center text-emerald-400">
                <Flame className="w-4 h-4 fill-emerald-400" />
              </div>
              <span className="font-serif font-bold text-lg text-white tracking-wide">
                CRUST & CO.
              </span>
            </div>
            <p className="text-stone-400 leading-relaxed">
              Fast-casual gourmet pizza & smash burger kitchen. 15 curated signature staples made with high-grade ingredients and genuine fire.
            </p>
            <div className="text-emerald-400 font-serif italic text-sm">
              "Honest Food. Real Dough."
            </div>
          </div>

          {/* Location & Pickup */}
          <div className="space-y-2.5">
            <div className="flex items-center gap-2 text-emerald-400 font-bold uppercase tracking-wider text-[11px]">
              <MapPin className="w-3.5 h-3.5" />
              <span>Location & Counter</span>
            </div>
            <p className="text-stone-300 leading-relaxed">
              410 Lexington Avenue<br />
              Downtown Arts District<br />
              <span className="text-stone-400">Curbside Pickup & Dine-in Available</span>
            </p>
          </div>

          {/* Kitchen Hours */}
          <div className="space-y-2.5">
            <div className="flex items-center gap-2 text-emerald-400 font-bold uppercase tracking-wider text-[11px]">
              <Clock className="w-3.5 h-3.5" />
              <span>Kitchen Hours</span>
            </div>
            <p className="text-stone-300 leading-relaxed">
              Mon – Sun: 11:30 AM – 11:00 PM<br />
              Late Night Slices: Fri & Sat until 1:00 AM<br />
              <span className="text-emerald-400 font-medium">Stone Oven Fired All Day</span>
            </p>
          </div>

          {/* Contact & Booking */}
          <div className="space-y-2.5">
            <div className="flex items-center gap-2 text-emerald-400 font-bold uppercase tracking-wider text-[11px]">
              <Phone className="w-3.5 h-3.5" />
              <span>Contact & Orders</span>
            </div>
            <p className="text-stone-300 leading-relaxed">
              Phone: +1 (555) 438-9201<br />
              Email: hello@crustandco.com<br />
            </p>
            <button
              onClick={onOpenReservation}
              className="text-xs text-emerald-400 underline hover:text-emerald-300 font-semibold cursor-pointer"
            >
              Book a table online →
            </button>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <div>
            © {new Date().getFullYear()} CRUST & CO. Kitchen & Bar. All rights reserved.
          </div>
          
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-stone-400 hover:text-emerald-400 transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
