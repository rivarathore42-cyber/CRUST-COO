import React, { useState, useMemo, useEffect } from "react";
import { Dish, DishCategory } from "../types";
import { Plus, Clock, Sparkles, Check, Search, Flame, Pizza, Beef, GlassWater, Star } from "lucide-react";
import confetti from "canvas-confetti";

interface MenuGridProps {
  dishes: Dish[];
  onAddToCart: (dish: Dish) => void;
  onOpenReservation: () => void;
}

interface DishRatingData {
  average: number;
  count: number;
  userRating: number | null;
}

const CATEGORIES: { label: string; value: DishCategory; icon: any }[] = [
  { label: "All Items", value: "All", icon: Sparkles },
  { label: "Pizzas (5)", value: "Pizzas", icon: Pizza },
  { label: "Burgers (5)", value: "Burgers", icon: Beef },
  { label: "Beverages (5)", value: "Beverages", icon: GlassWater },
];

const STORAGE_KEY = "crust_dish_ratings_v1";

export const MenuGrid: React.FC<MenuGridProps> = ({
  dishes,
  onAddToCart,
  onOpenReservation,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<DishCategory>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [addedDishId, setAddedDishId] = useState<string | null>(null);

  // Local state for 5-star dish ratings
  const [ratings, setRatings] = useState<Record<string, DishRatingData>>(() => {
    // Attempt to restore saved user ratings from localStorage
    let saved: Record<string, DishRatingData> = {};
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        saved = JSON.parse(stored);
      }
    } catch {
      // Ignore parse error
    }

    const initial: Record<string, DishRatingData> = {};
    dishes.forEach((d) => {
      if (saved[d.id]) {
        initial[d.id] = saved[d.id];
      } else {
        initial[d.id] = {
          average: d.rating ?? 4.8,
          count: d.ratingCount ?? 120,
          userRating: null,
        };
      }
    });
    return initial;
  });

  // Track hover preview for star ratings per dish
  const [hoveredStars, setHoveredStars] = useState<Record<string, number | null>>({});
  
  // Track temporary celebratory toast badge on dish rating
  const [ratedToast, setRatedToast] = useState<{ dishId: string; rating: number } | null>(null);

  // Sync state if dishes change
  useEffect(() => {
    setRatings((prev) => {
      const updated = { ...prev };
      let changed = false;
      dishes.forEach((d) => {
        if (!updated[d.id]) {
          updated[d.id] = {
            average: d.rating ?? 4.8,
            count: d.ratingCount ?? 120,
            userRating: null,
          };
          changed = true;
        }
      });
      return changed ? updated : prev;
    });
  }, [dishes]);

  // Handle user clicking a star to rate
  const handleRateDish = (dishId: string, selectedStar: number) => {
    setRatings((prev) => {
      const current = prev[dishId] || {
        average: 4.8,
        count: 100,
        userRating: null,
      };

      let newAverage: number;
      let newCount: number;

      if (current.userRating !== null) {
        // User is updating their previous rating
        const totalScore = current.average * current.count - current.userRating + selectedStar;
        newAverage = Math.round((totalScore / current.count) * 10) / 10;
        newCount = current.count;
      } else {
        // User is rating for the first time
        const totalScore = current.average * current.count + selectedStar;
        newCount = current.count + 1;
        newAverage = Math.round((totalScore / newCount) * 10) / 10;
      }

      // Bound between 1.0 and 5.0
      newAverage = Math.min(5.0, Math.max(1.0, newAverage));

      const updatedRatings = {
        ...prev,
        [dishId]: {
          average: newAverage,
          count: newCount,
          userRating: selectedStar,
        },
      };

      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedRatings));
      } catch {
        // Safe fallback
      }

      return updatedRatings;
    });

    // Show temporary feedback toast
    setRatedToast({ dishId, rating: selectedStar });
    setTimeout(() => {
      setRatedToast((current) => (current?.dishId === dishId ? null : current));
    }, 2500);

    // If rated 5 stars, trigger small celebration sparkle
    if (selectedStar === 5) {
      try {
        confetti({
          particleCount: 25,
          spread: 45,
          origin: { y: 0.7 },
          colors: ["#f59e0b", "#fbbf24", "#22c55e", "#ffffff"],
        });
      } catch {
        // Ignore fallback
      }
    }
  };

  // Filter dishes cleanly
  const filteredDishes = useMemo(() => {
    return dishes.filter((dish) => {
      const matchesCategory = selectedCategory === "All" || dish.category === selectedCategory;
      const matchesSearch =
        searchQuery.trim() === "" ||
        dish.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        dish.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        dish.ingredients.some((ing) => ing.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchesCategory && matchesSearch;
    });
  }, [dishes, selectedCategory, searchQuery]);

  const handleAddWithFeedback = (dish: Dish) => {
    onAddToCart(dish);
    setAddedDishId(dish.id);
    setTimeout(() => {
      setAddedDishId(null);
    }, 1200);
  };

  return (
    <section id="menu" className="py-20 px-6 sm:px-8 max-w-7xl mx-auto relative">
      
      {/* Header Section */}
      <div className="space-y-6 mb-12 border-b border-white/10 pb-8">
        
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-widest text-emerald-400 uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              <span>THE 15-ITEM CURATED SIGNATURE MENU</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-light text-white tracking-tight">
              Artisan Crusts, Smashed Patties & <span className="text-emerald-400 italic">Cold Brews.</span>
            </h2>
            <p className="text-stone-400 text-sm max-w-xl leading-relaxed">
              Every item is made from scratch with premium ingredients — 5 woodfired pizzas, 5 smash burgers, and 5 ice-cold craft beverages at honest prices.
            </p>
          </div>

          {/* Quick Search Bar */}
          <div className="relative min-w-[260px]">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
            <input
              type="text"
              placeholder="Search pizza, burger, drink..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-8 py-2.5 rounded-full bg-stone-900 border border-white/15 focus:border-emerald-500 text-xs text-white placeholder-stone-500 focus:outline-none transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-white text-xs cursor-pointer"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Category Tabs (4 Crisp Pills) */}
        <div className="flex items-center gap-2.5 overflow-x-auto pt-2 pb-1 no-scrollbar">
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.value;
            const Icon = cat.icon;

            return (
              <button
                key={cat.value}
                onClick={() => setSelectedCategory(cat.value)}
                className={`px-5 py-2.5 rounded-full text-xs font-medium tracking-wide whitespace-nowrap transition-all duration-200 flex items-center gap-2 cursor-pointer ${
                  isSelected
                    ? "bg-emerald-500 text-black font-bold shadow-[0_0_20px_rgba(34,197,94,0.4)] scale-105"
                    : "bg-stone-900 text-stone-300 hover:text-white border border-white/10 hover:border-emerald-500/40"
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isSelected ? "text-black" : "text-emerald-400"}`} />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

      </div>

      {/* Results Status Indicator */}
      <div className="flex items-center justify-between text-xs text-stone-400 mb-8">
        <div>
          Showing <span className="text-emerald-400 font-semibold">{filteredDishes.length}</span> items
          {searchQuery && <span> matching "<strong className="text-white">{searchQuery}</strong>"</span>}
        </div>
        {selectedCategory !== "All" && (
          <button
            onClick={() => setSelectedCategory("All")}
            className="text-emerald-400 hover:underline cursor-pointer"
          >
            Show All 15 Items →
          </button>
        )}
      </div>

      {/* Menu Cards Grid */}
      {filteredDishes.length === 0 ? (
        <div className="text-center py-16 bg-stone-900/60 rounded-3xl border border-white/10 space-y-3">
          <div className="w-12 h-12 rounded-full bg-stone-800 flex items-center justify-center text-emerald-400 mx-auto">
            <Search className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-serif text-white">No items found</h3>
          <p className="text-xs text-stone-400">Try searching for a different dish name or reset filters.</p>
          <button
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("All");
            }}
            className="px-5 py-2 rounded-full bg-emerald-500 text-black text-xs font-bold uppercase hover:bg-emerald-400 transition-all cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDishes.map((dish) => {
            const isAdded = addedDishId === dish.id;

            return (
              <div
                key={dish.id}
                className="group relative rounded-2xl bg-stone-900/80 border border-white/10 hover:border-emerald-500/50 hover:shadow-[0_10px_30px_rgba(34,197,94,0.15)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden"
              >
                {/* Image Container with Crisp Fast Loading */}
                <div className="relative h-56 w-full overflow-hidden bg-stone-950">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  
                  {/* Category Pill */}
                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/80 backdrop-blur-md border border-white/15 text-[10px] tracking-wider font-medium text-stone-300 uppercase">
                    {dish.category}
                  </div>

                  {/* Badge Overlay */}
                  {dish.badge && (
                    <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-emerald-500 text-black text-[10px] tracking-wider font-bold uppercase shadow-md flex items-center gap-1">
                      <Sparkles className="w-2.5 h-2.5" />
                      <span>{dish.badge}</span>
                    </div>
                  )}

                  {/* Prep Time Tag */}
                  <div className="absolute bottom-3 right-3 flex items-center gap-1 text-[10px] text-stone-300 bg-black/80 px-2.5 py-1 rounded-full border border-white/10">
                    <Clock className="w-3 h-3 text-emerald-400" />
                    <span>{dish.prepTime}</span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    
                    {/* Name & Price */}
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-serif font-semibold text-lg text-white group-hover:text-emerald-400 transition-colors leading-snug">
                        {dish.name}
                      </h3>
                      <div className="text-right flex-shrink-0">
                        <span className="font-serif text-lg font-bold text-emerald-400">
                          ${dish.price.toFixed(2)}
                        </span>
                      </div>
                    </div>

                    {/* Subtitle */}
                    <p className="text-xs text-stone-400 leading-relaxed line-clamp-2">
                      {dish.subtitle}
                    </p>

                    {/* Ingredients List */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {dish.ingredients.map((ing, idx) => (
                        <span
                          key={idx}
                          className="text-[10px] px-2 py-0.5 rounded-md bg-stone-950 border border-white/10 text-stone-300"
                        >
                          {ing}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* 5-Star Interactive Rating Section */}
                  <div className="pt-2 border-t border-white/5 space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      {/* Star Buttons & Average Rating */}
                      <div className="flex items-center gap-2">
                        <div
                          className="flex items-center gap-1"
                          onMouseLeave={() =>
                            setHoveredStars((prev) => ({ ...prev, [dish.id]: null }))
                          }
                        >
                          {[1, 2, 3, 4, 5].map((starValue) => {
                            const dishRating = ratings[dish.id] || {
                              average: dish.rating ?? 4.8,
                              count: dish.ratingCount ?? 120,
                              userRating: null,
                            };
                            const activeHover = hoveredStars[dish.id];
                            const isFilled =
                              activeHover !== null && activeHover !== undefined
                                ? starValue <= activeHover
                                : dishRating.userRating !== null
                                ? starValue <= dishRating.userRating
                                : starValue <= Math.round(dishRating.average);

                            return (
                              <button
                                key={starValue}
                                type="button"
                                id={`rate-btn-${dish.id}-${starValue}`}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleRateDish(dish.id, starValue);
                                }}
                                onMouseEnter={() =>
                                  setHoveredStars((prev) => ({ ...prev, [dish.id]: starValue }))
                                }
                                className="p-0.5 rounded focus:outline-none transition-transform hover:scale-125 cursor-pointer group/star"
                                title={`Rate ${starValue} star${starValue > 1 ? "s" : ""}`}
                                aria-label={`Rate ${dish.name} ${starValue} star${starValue > 1 ? "s" : ""}`}
                              >
                                <Star
                                  className={`w-3.5 h-3.5 transition-all duration-150 ${
                                    isFilled
                                      ? "text-amber-400 fill-amber-400 drop-shadow-[0_0_6px_rgba(251,191,36,0.6)]"
                                      : "text-stone-600 hover:text-amber-300"
                                  }`}
                                />
                              </button>
                            );
                          })}
                        </div>

                        {/* Rating Score & Count */}
                        <div className="flex items-center gap-1 text-xs">
                          <span className="font-mono font-bold text-amber-400">
                            {(ratings[dish.id]?.average ?? dish.rating ?? 4.8).toFixed(1)}
                          </span>
                          <span className="text-[11px] text-stone-500 font-mono">
                            ({ratings[dish.id]?.count ?? dish.ratingCount ?? 120})
                          </span>
                        </div>
                      </div>

                      {/* Status / User Feedback Tag */}
                      <div>
                        {ratings[dish.id]?.userRating ? (
                          <span className="text-[10px] font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 rounded-full inline-flex items-center gap-1">
                            <span>Your rating: {ratings[dish.id]?.userRating}★</span>
                          </span>
                        ) : (
                          <span className="text-[10px] text-stone-500 hover:text-amber-400 transition-colors cursor-default">
                            Rate dish
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Animated Notification when dish is rated */}
                    {ratedToast?.dishId === dish.id && (
                      <div className="text-[11px] text-emerald-400 bg-emerald-950/60 border border-emerald-500/30 rounded-lg px-2.5 py-1 flex items-center justify-between animate-fadeIn">
                        <span className="font-medium">
                          ⭐ Thanks! You rated this {ratedToast.rating} star{ratedToast.rating > 1 ? "s" : ""}
                        </span>
                        <span className="text-[10px] text-stone-400">Updated</span>
                      </div>
                    )}
                  </div>

                  {/* Add to Cart Button with Smooth Micro-Interaction */}
                  <div className="pt-1">
                    <button
                      onClick={() => handleAddWithFeedback(dish)}
                      className={`w-full py-2.5 rounded-xl text-xs font-bold tracking-wider uppercase transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer active:scale-95 ${
                        isAdded
                          ? "bg-emerald-400 text-black shadow-[0_0_20px_rgba(34,197,94,0.6)] scale-[1.02]"
                          : "bg-stone-950 hover:bg-emerald-500 text-stone-200 hover:text-black border border-white/15 hover:border-emerald-500 hover:shadow-[0_0_15px_rgba(34,197,94,0.3)]"
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-4 h-4 stroke-[3]" />
                          <span>Added to Cart!</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-4 h-4 text-emerald-400 group-hover:text-black" />
                          <span>Add to Order (${dish.price.toFixed(2)})</span>
                        </>
                      )}
                    </button>
                  </div>

                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Table Booking Banner */}
      <div className="mt-16 rounded-2xl p-6 sm:p-8 bg-stone-900 border border-emerald-500/30 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center sm:text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[11px] font-semibold tracking-wider uppercase">
            <Flame className="w-3 h-3 fill-emerald-400" />
            <span>Dine-In Experience</span>
          </div>
          <h3 className="text-2xl font-serif font-light text-white">
            Reserve Your Table at <span className="text-emerald-400 italic">CRUST & CO.</span>
          </h3>
          <p className="text-stone-300 text-xs sm:text-sm">
            Grab a cozy booth or counter seat for hot woodfired slices, cold draft craft brews, and freshly smashed burgers.
          </p>
        </div>

        <button
          onClick={onOpenReservation}
          className="px-6 py-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs tracking-wider uppercase shadow-[0_0_20px_rgba(34,197,94,0.4)] hover:scale-105 transition-all duration-200 whitespace-nowrap cursor-pointer"
        >
          Book a Table Now
        </button>
      </div>

    </section>
  );
};
