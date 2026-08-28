import React, { useState } from "react";
import { Sparkles, Flame, ShoppingBag, Calendar, Check, ArrowRight, ShieldCheck, Heart, UtensilsCrossed, Star } from "lucide-react";
import { Dish, UserProfile } from "../types";

interface HotPizzaHeroProps {
  user: UserProfile | null;
  onOpenAuth: () => void;
  onExploreMenu?: () => void;
  onBookTable?: () => void;
  onAddToCart?: (dish: Dish) => void;
}

export default function HotPizzaHero({
  user,
  onOpenAuth,
  onExploreMenu,
  onBookTable,
  onAddToCart,
}: HotPizzaHeroProps) {
  const [isAdded, setIsAdded] = useState(false);

  const featuredDish: Dish = {
    id: "pz-01",
    name: "Margherita D.O.P.",
    subtitle: "San Marzano plum tomatoes, Campania buffalo mozzarella & fresh basil",
    category: "Pizzas",
    price: 8.99,
    description: "San Marzano plum tomatoes, fresh Campania buffalo mozzarella & sweet Italian basil",
    image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=1000&q=85",
    badge: "SIGNATURE WOODFIRED",
    prepTime: "8-10 mins",
    ingredients: ["San Marzano DOP", "Buffalo Mozzarella", "Fresh Basil", "Cold Pressed EVOO"],
    isSpecial: true,
  };

  const handleQuickOrder = () => {
    if (onAddToCart) {
      onAddToCart(featuredDish);
    }
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1500);
  };

  return (
    <div className="relative w-full min-h-[90vh] flex flex-col justify-center items-center overflow-hidden bg-[#09090b] pt-24 pb-16">
      
      {/* Background Soft Glow & Radial Amber / Emerald Gradients */}
      <div className="absolute inset-0 pointer-events-none -z-10 flex items-center justify-center">
        <div className="w-[850px] h-[650px] rounded-full bg-[radial-gradient(circle,_rgba(34,197,94,0.12)_0%,_rgba(245,158,11,0.08)_35%,_transparent_70%)] blur-3xl animate-glow-pulse" />
        <div className="absolute w-[500px] h-[500px] rounded-full bg-[radial-gradient(circle,_rgba(234,179,8,0.07)_0%,_transparent_65%)] blur-2xl top-1/4 right-10" />
      </div>

      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        
        {/* Left Column: CRUST & CO. Hero Story & Quick Actions */}
        <div className="lg:col-span-6 space-y-6 z-10 text-center lg:text-left">
          
          {/* Tagline Badges */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-stone-900 border border-emerald-500/30 text-emerald-400 text-xs font-semibold tracking-widest uppercase shadow-md">
              <Flame className="w-3.5 h-3.5 text-emerald-400 fill-emerald-400" />
              <span>480°C STONE FIRED • ARTISAN CRUST</span>
            </div>

            {!user ? (
              <button
                onClick={onOpenAuth}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-stone-900 hover:bg-stone-800 border border-white/15 text-stone-300 hover:text-white text-xs font-medium cursor-pointer transition-all shadow-sm hover:border-emerald-500/40"
              >
                <Sparkles className="w-3 h-3 text-amber-400" />
                <span>Google Sign-In: <strong>15% Off First Order</strong></span>
              </button>
            ) : (
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-950/60 border border-emerald-500/30 text-emerald-300 text-xs">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Welcome VIP Guest, {user.name.split(" ")[0]}</span>
              </div>
            )}
          </div>

          {/* Title & Catchline */}
          <div className="space-y-3">
            <h1 className="text-4xl sm:text-5xl xl:text-6xl font-serif font-light text-white tracking-tight leading-[1.12]">
              Hot Sourdough Crust. <br />
              <span className="font-serif italic font-normal text-emerald-400">
                Crafted to Sizzle.
              </span>
            </h1>
            <p className="text-stone-300 text-sm sm:text-base max-w-xl mx-auto lg:mx-0 font-light leading-relaxed">
              Hand-tossed 72-hour cold fermented dough, bubbling Campania mozzarella, and fiery stone-oven blistered char. Paired with fresh smash burgers, artisan beverages, and genuine hospitality.
            </p>
          </div>

          {/* Value Highlights Pill Grid */}
          <div className="grid grid-cols-3 gap-3 max-w-lg mx-auto lg:mx-0 pt-1">
            <div className="p-3 rounded-2xl bg-stone-900/80 border border-white/10 text-center space-y-1">
              <div className="text-emerald-400 font-mono font-bold text-base">480°C</div>
              <div className="text-[11px] text-stone-400">Stone Oven</div>
            </div>
            <div className="p-3 rounded-2xl bg-stone-900/80 border border-white/10 text-center space-y-1">
              <div className="text-amber-400 font-mono font-bold text-base">72-Hour</div>
              <div className="text-[11px] text-stone-400">Fermentation</div>
            </div>
            <div className="p-3 rounded-2xl bg-stone-900/80 border border-white/10 text-center space-y-1">
              <div className="text-rose-400 font-mono font-bold text-base">100%</div>
              <div className="text-[11px] text-stone-400">San Marzano</div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-2">
            <button
              onClick={handleQuickOrder}
              id="hero-order-btn"
              className={`px-7 py-3.5 rounded-full font-bold text-xs sm:text-sm tracking-wider uppercase shadow-lg transition-all duration-200 flex items-center gap-2 cursor-pointer active:scale-95 ${
                isAdded
                  ? "bg-emerald-400 text-black shadow-[0_0_30px_rgba(34,197,94,0.6)]"
                  : "bg-emerald-500 hover:bg-emerald-400 text-black hover:shadow-[0_0_25px_rgba(34,197,94,0.4)]"
              }`}
            >
              {isAdded ? (
                <>
                  <Check className="w-4 h-4 stroke-[3]" />
                  <span>Added to Cart!</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4 text-black stroke-[2.5]" />
                  <span>Order Featured Pizza ($8.99)</span>
                </>
              )}
            </button>

            <button
              onClick={onExploreMenu}
              id="hero-explore-menu-btn"
              className="px-6 py-3.5 rounded-full bg-stone-900 hover:bg-stone-800 text-stone-200 hover:text-emerald-400 border border-white/15 hover:border-emerald-500/40 text-xs sm:text-sm font-medium tracking-wide transition-all duration-200 cursor-pointer"
            >
              Explore Full Menu
            </button>

            <button
              onClick={onBookTable}
              id="hero-book-table-btn"
              className="px-6 py-3.5 rounded-full bg-stone-900 hover:bg-stone-800 text-stone-200 hover:text-amber-400 border border-white/15 hover:border-amber-400/40 text-xs sm:text-sm font-medium tracking-wide transition-all duration-200 flex items-center gap-2 cursor-pointer"
            >
              <Calendar className="w-4 h-4 text-amber-400" />
              <span>Book Table</span>
            </button>
          </div>

        </div>

        {/* Right Column: Smooth, Glowing, and Flowing Floating Welcome Animation Banner */}
        <div className="lg:col-span-6 relative flex flex-col justify-center items-center py-4">
          
          {/* Main Floating Welcome Card Container */}
          <div className="relative w-full max-w-[500px] animate-float-flow">
            
            {/* Glowing Flowing Halo Ring Underlay */}
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-emerald-500/30 via-amber-500/25 to-emerald-400/30 blur-xl opacity-75 animate-glow-pulse" />
            
            {/* Glassmorphic Welcome Card */}
            <div className="relative rounded-3xl bg-[#0e0e11]/90 backdrop-blur-xl border border-white/15 p-7 sm:p-9 shadow-[0_20px_50px_rgba(0,0,0,0.8)] overflow-hidden">
              
              {/* Flowing Shimmer Ambient Background Accent */}
              <div className="absolute -right-24 -top-24 w-56 h-56 rounded-full bg-emerald-500/10 blur-2xl pointer-events-none" />
              <div className="absolute -left-20 -bottom-20 w-56 h-56 rounded-full bg-amber-500/10 blur-2xl pointer-events-none" />
              
              {/* Header Top Pill with Sparkle */}
              <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-5 mb-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[11px] font-semibold tracking-widest uppercase">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-400 animate-spin" style={{ animationDuration: '8s' }} />
                  <span>Artisan Culinary Sanctuary</span>
                </div>
                <div className="flex items-center gap-1 text-amber-400 text-xs">
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                </div>
              </div>

              {/* Centered Flowing Welcoming Text Banner: "WELCOME - स्वागत" */}
              <div className="space-y-4 text-center my-3">
                
                {/* Flowing Floating Bilingual Welcome Header */}
                <div className="space-y-1">
                  <div className="text-xs uppercase tracking-[0.3em] font-semibold text-emerald-400/90 font-mono">
                    Namaste & Warm Greetings
                  </div>
                  
                  {/* Glowing Flowing "WELCOME - स्वागत" text */}
                  <div className="relative inline-block py-1">
                    <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-serif font-bold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-amber-200 to-emerald-400 drop-shadow-[0_0_25px_rgba(34,197,94,0.35)]">
                      WELCOME <span className="text-stone-400 font-light mx-1">-</span> स्वागत
                    </h2>
                    
                    {/* Flowing underline accent */}
                    <div className="w-28 h-0.5 mx-auto mt-2 rounded-full bg-gradient-to-r from-transparent via-emerald-400 to-transparent" />
                  </div>
                </div>

                {/* Restaurant Name in prominent display */}
                <div className="space-y-1.5 pt-2">
                  <div className="text-xs tracking-widest text-stone-400 uppercase font-mono font-medium">
                    You are heartily invited to
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-serif font-black tracking-tight text-white drop-shadow">
                    CRUST & CO.
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-300 font-serif italic max-w-sm mx-auto">
                    Woodfired Pizzas • Gourmet Smash Burgers • Craft Chilled Brews
                  </p>
                </div>

              </div>

              {/* Atmospheric Details & Hospitality Features */}
              <div className="mt-6 pt-5 border-t border-white/10 grid grid-cols-2 gap-3 text-left">
                <div className="p-3 rounded-xl bg-stone-950/60 border border-white/5 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-semibold">
                    <UtensilsCrossed className="w-3.5 h-3.5" />
                    <span>Stone Hearth</span>
                  </div>
                  <div className="text-[11px] text-stone-400 leading-tight">
                    Authentic 480°C woodfired ovens baking crispy sourdough pizzas in 90 seconds.
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-stone-950/60 border border-white/5 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs text-amber-400 font-semibold">
                    <Heart className="w-3.5 h-3.5" />
                    <span>Warm Hospitality</span>
                  </div>
                  <div className="text-[11px] text-stone-400 leading-tight">
                    Every dish is crafted with fresh ingredients, genuine care, and rich flavors.
                  </div>
                </div>
              </div>

              {/* Floating Bottom Prompt */}
              <div className="mt-5 pt-3 flex items-center justify-between text-xs text-stone-400">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span>Kitchen & Dining Room Open</span>
                </span>
                
                <button
                  onClick={onExploreMenu}
                  className="text-emerald-400 hover:text-emerald-300 font-semibold inline-flex items-center gap-1 hover:underline cursor-pointer"
                >
                  <span>Explore Menu</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>

            </div>

          </div>

          {/* Floating Subtle Sub-Badge */}
          <div className="mt-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-stone-900/90 border border-white/10 text-stone-400 text-xs font-light tracking-wide shadow">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            <span>Serving fresh artisan delights daily from 11:00 AM to 11:00 PM</span>
          </div>

        </div>

      </div>
    </div>
  );
}
