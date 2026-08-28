import React from "react";
import { Award, Flame, Leaf, Clock, MapPin, HeartHandshake } from "lucide-react";

export const RestaurantStory: React.FC = () => {
  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-white/10" id="story-section">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Story Image */}
        <div className="lg:col-span-6 relative">
          <div className="relative rounded-3xl overflow-hidden subtle-neon-border bg-black">
            <img
              src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=85"
              alt="Restaurant Atmosphere"
              className="w-full h-[450px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 p-6 rounded-2xl bg-black/80 backdrop-blur-md border border-white/10">
              <div className="flex items-center gap-2 text-[#00ff66] text-xs font-semibold uppercase tracking-wider mb-1">
                <Award className="w-4 h-4" />
                <span>Michelin-Trained Master Chefs</span>
              </div>
              <p className="text-xs text-gray-300">
                "Gastronomy is the art of balancing fire, heritage ingredients, and modern precision."
              </p>
            </div>
          </div>
        </div>

        {/* Right Story Description */}
        <div className="lg:col-span-6 space-y-6">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#00ff66]" />
            <span className="text-xs uppercase tracking-widest text-[#00ff66] font-semibold">
              The Philosophy
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-serif-display font-bold text-white tracking-tight leading-tight">
            Crafting Unforgettable Flavors in an Intimate Minimalist Atmosphere
          </h2>

          <p className="text-sm text-gray-300 leading-relaxed font-sans-clean">
            Founded with a passion for uncompromised quality, L'AURA merges centuries-old culinary traditions with modern perfection. From our 72-hour cold-fermented Neapolitan pizza dough to Japanese A5 Wagyu smashed patties and 18-hour slow-reduced tonkotsu, every dish is an ode to flavor.
          </p>

          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10">
              <Flame className="w-5 h-5 text-[#00ff66] mb-2" />
              <h4 className="text-sm font-bold text-white mb-1">900°F Live Fire</h4>
              <p className="text-xs text-gray-400">Authentic stone oven baking for signature blistered crusts.</p>
            </div>

            <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10">
              <Leaf className="w-5 h-5 text-[#00ff66] mb-2" />
              <h4 className="text-sm font-bold text-white mb-1">Organic Produce</h4>
              <p className="text-xs text-gray-400">100% farm-to-table vegetables, fresh herbs, and artisan cheeses.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
