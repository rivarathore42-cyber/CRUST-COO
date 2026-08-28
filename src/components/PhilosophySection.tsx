import React from "react";
import { Sparkles, Flame, ShieldCheck, Clock, Award, Leaf } from "lucide-react";

interface PhilosophySectionProps {
  onOpenReservation: () => void;
}

export const PhilosophySection: React.FC<PhilosophySectionProps> = ({
  onOpenReservation,
}) => {
  return (
    <section id="features" className="py-20 px-6 sm:px-8 max-w-7xl mx-auto space-y-16">
      
      {/* Narrative Header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        
        <div className="lg:col-span-6 space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-stone-900 border border-emerald-500/30 text-emerald-400 text-xs font-semibold tracking-wider uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span>THE CRUST & CO. STANDARD</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-serif font-light text-white leading-tight">
            High Heat, Real Dough & <br />
            <span className="font-serif italic text-emerald-400">Zero Compromises.</span>
          </h2>

          <p className="text-stone-300 text-sm leading-relaxed">
            At <strong className="text-white font-medium">CRUST & CO.</strong>, we don't believe in endless menus with frozen compromises. We focus obsessively on mastering 15 distinct staples — perfecting the leopard char of 480°C woodfired sourdough, the lacy crisp edges of fresh prime beef smash patties, and ice-cold handcrafted drinks.
          </p>

          {/* 3 Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 text-xs">
            <div className="p-4 rounded-xl bg-stone-900/80 border border-white/10 space-y-1">
              <div className="text-emerald-400 font-bold text-lg font-serif">72 Hours</div>
              <div className="text-stone-300 font-medium">Cold Fermentation</div>
              <p className="text-stone-400 text-[11px]">Light, airy crust that is gentle on digestion.</p>
            </div>

            <div className="p-4 rounded-xl bg-stone-900/80 border border-white/10 space-y-1">
              <div className="text-emerald-400 font-bold text-lg font-serif">480°C</div>
              <div className="text-stone-300 font-medium">Volcanic Stone Oven</div>
              <p className="text-stone-400 text-[11px]">Flash-baked in 90 seconds for blistered perfection.</p>
            </div>

            <div className="p-4 rounded-xl bg-stone-900/80 border border-white/10 space-y-1">
              <div className="text-emerald-400 font-bold text-lg font-serif">100% Prime</div>
              <div className="text-stone-300 font-medium">Fresh Ground Beef</div>
              <p className="text-stone-400 text-[11px]">Crispy lacy smash edges with melted cheese.</p>
            </div>
          </div>
        </div>

        {/* Visual Showcase Card */}
        <div className="lg:col-span-6 relative">
          <div className="relative rounded-2xl overflow-hidden border border-white/15 shadow-2xl group">
            <img
              src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80"
              alt="CRUST & CO. Kitchen & Dining Room"
              loading="lazy"
              className="w-full h-[380px] object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent flex flex-col justify-end p-6">
              <div className="text-xs text-emerald-400 font-semibold tracking-wider uppercase mb-1 flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5 fill-emerald-400" />
                <span>OPEN FLAME KITCHEN & DINE-IN BAR</span>
              </div>
              <h3 className="font-serif text-xl font-medium text-white">
                Fresh From The Fire to Your Table
              </h3>
              <p className="text-xs text-stone-300 mt-1 max-w-md">
                Sit by the stone oven counter and watch your pizza blister and burger patties sizzle live.
              </p>
            </div>
          </div>
        </div>

      </div>

    </section>
  );
};
