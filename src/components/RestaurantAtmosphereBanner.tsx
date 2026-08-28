import React, { useState } from "react";
import { Sparkles, Flame, Calendar, Clock, MapPin, Award, ShieldCheck, ChevronRight, Eye } from "lucide-react";

interface RestaurantAtmosphereBannerProps {
  onOpenReservation: () => void;
  onExploreMenu: () => void;
}

interface AtmosphereView {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  tag: string;
  highlight: string;
}

const ATMOSPHERE_VIEWS: AtmosphereView[] = [
  {
    id: "hearth",
    title: "The 480°C Volcanic Stone Hearth",
    subtitle: "Watch our pizzaiolos hand-stretch fermented dough and bake pies over glowing beechwood logs in 90 seconds.",
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1600&q=85",
    tag: "LIVE OPEN KITCHEN",
    highlight: "480°C Beechwood Flame",
  },
  {
    id: "dining",
    title: "Warm Ambient Dining Room",
    subtitle: "Moody dark timber, exposed brick, soft Edison glow, and comfortable leather banquettes for intimate evenings.",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=85",
    tag: "INTERIOR AMBIENCE",
    highlight: "Cozy Candlelight & Vinyl Vibes",
  },
  {
    id: "patio",
    title: "Craft Bar & Garden Terrace",
    subtitle: "Artisanal cocktails, chilled craft brews on tap, and breezy outdoor dining under strings of fairy lights.",
    image: "https://images.unsplash.com/photo-1578474846511-04ba529f0b88?auto=format&fit=crop&w=1600&q=85",
    tag: "BAR & PATIO",
    highlight: "12 Craft Beers & House Cocktails",
  },
];

export const RestaurantAtmosphereBanner: React.FC<RestaurantAtmosphereBannerProps> = ({
  onOpenReservation,
  onExploreMenu,
}) => {
  const [activeViewIndex, setActiveViewIndex] = useState(0);
  const currentView = ATMOSPHERE_VIEWS[activeViewIndex];

  return (
    <section id="atmosphere" className="relative w-full py-12 sm:py-16 bg-[#09090b] overflow-hidden">
      
      {/* Background ambient lighting accents */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-stone-900 border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Dine With Us • The Experience</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-light text-white tracking-tight">
              An Atmosphere Crafted for <span className="text-emerald-400 font-serif italic">Unforgettable Nights</span>
            </h2>
          </div>

          {/* Tab buttons to switch ambient photo angles */}
          <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-stone-900/90 border border-white/10 overflow-x-auto no-scrollbar">
            {ATMOSPHERE_VIEWS.map((view, index) => (
              <button
                key={view.id}
                onClick={() => setActiveViewIndex(index)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all duration-200 cursor-pointer flex items-center gap-1.5 ${
                  activeViewIndex === index
                    ? "bg-emerald-500 text-black font-bold shadow-[0_0_15px_rgba(34,197,94,0.3)]"
                    : "text-stone-400 hover:text-white"
                }`}
              >
                <span>{view.tag}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Central Stunning Restaurant Banner Card */}
        <div className="relative rounded-3xl overflow-hidden border border-white/15 bg-stone-950 shadow-[0_20px_50px_rgba(0,0,0,0.8)] group">
          
          {/* Main Panorama Image */}
          <div className="relative w-full h-[380px] sm:h-[460px] md:h-[520px] overflow-hidden">
            <img
              key={currentView.id}
              src={currentView.image}
              alt={currentView.title}
              className="w-full h-full object-cover brightness-90 group-hover:scale-105 transition-transform duration-1000 ease-out"
            />

            {/* Gradient Overlays for High Legibility */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-[#09090b]/40 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#09090b]/80 via-transparent to-transparent hidden md:block" />

            {/* Live Operational Status Pills Top */}
            <div className="absolute top-4 sm:top-6 left-4 sm:left-6 flex flex-wrap gap-2.5 z-20">
              <div className="px-3.5 py-1.5 rounded-full bg-stone-950/90 backdrop-blur-md border border-emerald-500/40 text-emerald-400 text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-lg">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>{currentView.tag}</span>
              </div>
              <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-stone-950/80 backdrop-blur-md border border-white/10 text-stone-300 text-xs shadow-lg">
                <Flame className="w-3.5 h-3.5 text-amber-400" />
                <span>{currentView.highlight}</span>
              </div>
            </div>

            {/* Bottom Content Overlay inside Banner */}
            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 md:p-10 z-20 flex flex-col md:flex-row md:items-end justify-between gap-6">
              
              <div className="max-w-xl space-y-2.5">
                <div className="flex items-center gap-2 text-emerald-400 text-xs font-semibold tracking-wider uppercase">
                  <Award className="w-4 h-4" />
                  <span>Artisanal Pizzeria & Craft Kitchen</span>
                </div>
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-white tracking-tight leading-tight">
                  {currentView.title}
                </h3>
                <p className="text-stone-300 text-xs sm:text-sm font-light leading-relaxed max-w-lg">
                  {currentView.subtitle}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={onOpenReservation}
                  className="px-6 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs uppercase tracking-wider transition-all duration-200 flex items-center gap-2 shadow-[0_0_20px_rgba(34,197,94,0.35)] cursor-pointer active:scale-95"
                >
                  <Calendar className="w-4 h-4 stroke-[2.5]" />
                  <span>Reserve a Table</span>
                </button>

                <button
                  onClick={onExploreMenu}
                  className="px-5 py-3 rounded-2xl bg-stone-900/90 hover:bg-stone-800 backdrop-blur-md text-stone-200 hover:text-white border border-white/15 hover:border-emerald-500/40 font-medium text-xs tracking-wide transition-all cursor-pointer flex items-center gap-2"
                >
                  <span>Explore Menu</span>
                  <ChevronRight className="w-4 h-4 text-emerald-400" />
                </button>
              </div>

            </div>

          </div>

          {/* Quick Metrics Bar directly underneath the banner */}
          <div className="grid grid-cols-2 md:grid-cols-4 border-t border-white/10 bg-stone-900/70 divide-x divide-white/10 text-xs">
            <div className="p-4 text-center space-y-1">
              <div className="text-[10px] uppercase tracking-wider text-stone-400">Oven Temperature</div>
              <div className="font-serif font-bold text-emerald-400 text-base sm:text-lg">480°C Stone Fired</div>
            </div>
            <div className="p-4 text-center space-y-1">
              <div className="text-[10px] uppercase tracking-wider text-stone-400">Dough Fermentation</div>
              <div className="font-serif font-bold text-white text-base sm:text-lg">72 Hours Cold Age</div>
            </div>
            <div className="p-4 text-center space-y-1">
              <div className="text-[10px] uppercase tracking-wider text-stone-400">Curated Menu</div>
              <div className="font-serif font-bold text-white text-base sm:text-lg">15 Master Dishes</div>
            </div>
            <div className="p-4 text-center space-y-1">
              <div className="text-[10px] uppercase tracking-wider text-stone-400">Guest Rating</div>
              <div className="font-serif font-bold text-amber-400 text-base sm:text-lg">4.9 ★★★★★ (1.2k)</div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
