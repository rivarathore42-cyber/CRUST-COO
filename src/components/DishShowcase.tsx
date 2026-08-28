import React from "react";
import { ChevronLeft, ChevronRight, Plus, Clock, Flame, Check } from "lucide-react";
import confetti from "canvas-confetti";
import { Dish } from "../types";

interface HeroShowcaseProps {
  dishes: Dish[];
  currentDish: Dish;
  onSelectDish: (dish: Dish) => void;
  onAddToCart: (dish: Dish) => void;
  onOpenMenu: () => void;
  onOpenReservation: () => void;
}

export const HeroShowcase: React.FC<HeroShowcaseProps> = ({
  dishes,
  currentDish,
  onSelectDish,
  onAddToCart,
  onOpenMenu,
}) => {
  const currentIndex = dishes.findIndex((d) => d.id === currentDish.id);

  const handlePrev = () => {
    const nextIdx = (currentIndex - 1 + dishes.length) % dishes.length;
    onSelectDish(dishes[nextIdx]);
  };

  const handleNext = () => {
    const nextIdx = (currentIndex + 1) % dishes.length;
    onSelectDish(dishes[nextIdx]);
  };

  const handleAddToCart = () => {
    onAddToCart(currentDish);
    confetti({
      particleCount: 50,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#00ff66", "#ffffff", "#86efac"],
    });
  };

  return (
    <section className="relative min-h-[92vh] flex items-center justify-center pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Subtle Ambient Vignette & Warm Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(0,255,102,0.06)_0%,_rgba(0,0,0,1)_70%)] pointer-events-none" />

      <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Column: Refined Typography & Ordering */}
        <div className="lg:col-span-5 flex flex-col justify-center space-y-6 text-left order-2 lg:order-1">
          {/* Subtle Tagline */}
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#00ff66] shadow-[0_0_8px_#00ff66]" />
            <span className="text-xs font-semibold uppercase tracking-widest text-[#00ff66]">
              {currentDish.category} • {currentDish.badge || "Signature Selection"}
            </span>
          </div>

          {/* Dish Headline */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif-display font-bold text-white tracking-tight leading-tight">
            {currentDish.name}
          </h1>

          {/* Subtitle / Flavor notes */}
          <p className="text-sm sm:text-base text-gray-300 font-sans-clean leading-relaxed">
            {currentDish.description}
          </p>

          {/* Key Fresh Ingredients Tags */}
          <div className="pt-2">
            <div className="text-xs text-gray-400 font-medium uppercase tracking-wider mb-2">
              Fresh Artisan Ingredients:
            </div>
            <div className="flex flex-wrap gap-2">
              {currentDish.ingredients.map((ing, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs text-gray-300"
                >
                  {ing}
                </span>
              ))}
            </div>
          </div>

          {/* Price & Action Buttons */}
          <div className="pt-4 flex flex-wrap items-center gap-4">
            <div className="pr-4 border-r border-white/10">
              <span className="text-xs text-gray-400 block font-medium">Price</span>
              <span className="text-3xl font-bold font-serif-display text-white">
                ${currentDish.price}
              </span>
            </div>

            <button
              onClick={handleAddToCart}
              className="px-7 py-3.5 rounded-full neon-btn-primary flex items-center gap-2 cursor-pointer"
            >
              <Plus className="w-4 h-4 stroke-[3]" />
              <span>Order Now</span>
            </button>

            <button
              onClick={onOpenMenu}
              className="px-6 py-3.5 rounded-full neon-btn-outline text-sm font-medium cursor-pointer"
            >
              View Full Menu
            </button>
          </div>

          {/* Mini Cook Stats */}
          <div className="flex items-center gap-6 pt-4 border-t border-white/10 text-xs text-gray-400">
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#00ff66]" />
              <span>{currentDish.cookTime}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Flame className="w-4 h-4 text-[#00ff66]" />
              <span>{currentDish.calories} Calories</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Check className="w-4 h-4 text-[#00ff66]" />
              <span>Organic Farm Fresh</span>
            </div>
          </div>
        </div>

        {/* Right Column: Hero High-Resolution Floating Image Display */}
        <div className="lg:col-span-7 relative flex items-center justify-center order-1 lg:order-2">
          {/* Subtle Outer Neon Ring Accent */}
          <div className="absolute w-72 sm:w-96 lg:w-[480px] h-72 sm:h-96 lg:h-[480px] rounded-full border border-[#00ff66]/20 pointer-events-none" />
          <div className="absolute w-60 sm:w-80 lg:w-[400px] h-60 sm:h-80 lg:h-[400px] rounded-full border border-white/5 pointer-events-none" />

          {/* Center Floating Food Image */}
          <div className="relative z-10 w-full max-w-[480px] aspect-square flex items-center justify-center">
            <img
              src={currentDish.image}
              alt={currentDish.name}
              className="w-full h-full object-cover rounded-full shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9),0_0_40px_rgba(0,255,102,0.15)] border-2 border-white/10 animate-hero-float"
            />
          </div>

          {/* Carousel Navigation Buttons */}
          <button
            onClick={handlePrev}
            className="absolute left-2 sm:left-4 z-20 w-11 h-11 rounded-full bg-black/80 hover:bg-black border border-white/15 hover:border-[#00ff66] text-white flex items-center justify-center shadow-lg transition-all cursor-pointer group hover:scale-105"
            aria-label="Previous Dish"
          >
            <ChevronLeft className="w-5 h-5 group-hover:text-[#00ff66] transition-colors" />
          </button>

          <button
            onClick={handleNext}
            className="absolute right-2 sm:right-4 z-20 w-11 h-11 rounded-full bg-black/80 hover:bg-black border border-white/15 hover:border-[#00ff66] text-white flex items-center justify-center shadow-lg transition-all cursor-pointer group hover:scale-105"
            aria-label="Next Dish"
          >
            <ChevronRight className="w-5 h-5 group-hover:text-[#00ff66] transition-colors" />
          </button>

          {/* Mini Thumbnail Strip for Fast Selection */}
          <div className="absolute -bottom-6 flex items-center gap-2.5 z-20 bg-black/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
            {dishes.slice(0, 5).map((dish) => (
              <button
                key={dish.id}
                onClick={() => onSelectDish(dish)}
                className={`w-9 h-9 rounded-full overflow-hidden border-2 transition-all cursor-pointer ${
                  dish.id === currentDish.id
                    ? "border-[#00ff66] scale-110 shadow-[0_0_12px_#00ff66]"
                    : "border-transparent opacity-60 hover:opacity-100"
                }`}
                title={dish.name}
              >
                <img src={dish.image} alt={dish.name} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
