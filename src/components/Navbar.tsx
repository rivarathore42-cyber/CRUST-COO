import React, { useState, useEffect } from "react";
import { ShoppingBag, Calendar, Sparkles, Menu as MenuIcon, X, Flame, User, LogIn } from "lucide-react";
import { UserProfile } from "../types";

interface NavbarProps {
  cartCount: number;
  user: UserProfile | null;
  onOpenAuth: () => void;
  onOpenCart: () => void;
  onOpenReservation: () => void;
  onNavigate: (sectionId: string) => void;
  activeSection?: string;
}

const NAV_LINKS = [
  { id: "hero", label: "Hot Oven" },
  { id: "atmosphere", label: "Experience" },
  { id: "menu", label: "Menu (15 Items)" },
  { id: "features", label: "Craft & Quality" },
];

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  user,
  onOpenAuth,
  onOpenCart,
  onOpenReservation,
  onNavigate,
  activeSection = "hero",
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = (sectionId: string) => {
    onNavigate(sectionId);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#09090b]/95 backdrop-blur-md border-b border-white/10 py-3 shadow-xl"
          : "bg-gradient-to-b from-[#09090b]/95 via-[#09090b]/60 to-transparent py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Brand Logo */}
        <div
          onClick={() => handleLinkClick("hero")}
          className="flex items-center gap-3 cursor-pointer group"
          id="restaurant-brand-logo"
        >
          <div className="w-10 h-10 rounded-xl bg-stone-900 border border-emerald-500/50 flex items-center justify-center shadow-[0_0_15px_rgba(34,197,94,0.25)] group-hover:scale-105 group-hover:border-emerald-400 transition-all">
            <Flame className="w-5 h-5 text-emerald-400 fill-emerald-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-serif tracking-wide text-xl font-bold text-white group-hover:text-emerald-400 transition-colors">
                CRUST & CO.
              </span>
              <span className="text-[9px] tracking-widest text-emerald-400 font-bold uppercase px-2 py-0.5 rounded-full border border-emerald-500/40 bg-emerald-500/10">
                BAR & KITCHEN
              </span>
            </div>
            <p className="text-[10px] text-stone-400 tracking-wider uppercase font-medium">
              Woodfired Pizzas & Smash Burgers
            </p>
          </div>
        </div>

        {/* Desktop Navigation Links with Glowing Neon Underline Hover Effect */}
        <nav className="hidden md:flex items-center gap-7 text-xs font-semibold tracking-wider uppercase">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                id={`nav-link-${link.id}`}
                onClick={() => handleLinkClick(link.id)}
                className={`relative py-2.5 transition-all duration-300 group cursor-pointer ${
                  isActive
                    ? "text-emerald-400 font-bold"
                    : "text-stone-300 hover:text-white"
                }`}
              >
                {/* Link Text with Smooth Neon Bloom on Hover */}
                <span className="relative z-10 transition-all duration-200 group-hover:text-emerald-300 group-hover:drop-shadow-[0_0_10px_rgba(52,211,153,0.75)]">
                  {link.label}
                </span>

                {/* Soft diffused neon glow blur layer */}
                <span
                  className={`absolute -bottom-0.5 left-0 right-0 h-[6px] rounded-full bg-emerald-400/90 blur-[4px] transition-all duration-300 origin-left pointer-events-none ${
                    isActive
                      ? "opacity-100 scale-x-100"
                      : "opacity-0 scale-x-0 group-hover:opacity-100 group-hover:scale-x-100"
                  }`}
                  aria-hidden="true"
                />

                {/* Sharp high-intensity neon laser underline */}
                <span
                  className={`absolute bottom-0 left-0 right-0 h-[2.5px] rounded-full bg-gradient-to-r from-emerald-500 via-emerald-300 to-emerald-400 shadow-[0_0_10px_#34d399,0_0_18px_#10b981] transition-all duration-300 origin-left pointer-events-none ${
                    isActive
                      ? "opacity-100 scale-x-100"
                      : "opacity-0 scale-x-0 group-hover:opacity-100 group-hover:scale-x-100"
                  }`}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </nav>

        {/* Right CTA Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          
          {/* Seamless Google Login / Profile Trigger */}
          {user ? (
            <button
              onClick={onOpenAuth}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-stone-900 hover:bg-stone-800 border border-emerald-500/40 hover:border-emerald-400 transition-all text-xs text-white cursor-pointer shadow-[0_0_12px_rgba(34,197,94,0.15)]"
              title="View Account Profile"
            >
              <img
                src={user.avatar}
                alt={user.name}
                className="w-6 h-6 rounded-full object-cover border border-emerald-400"
              />
              <span className="hidden sm:inline font-medium max-w-[100px] truncate">
                {user.name.split(" ")[0]}
              </span>
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
            </button>
          ) : (
            <button
              onClick={onOpenAuth}
              className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-white hover:bg-stone-100 text-stone-900 border border-white/20 text-xs font-semibold tracking-wide transition-all duration-200 cursor-pointer active:scale-95 shadow-[0_0_15px_rgba(255,255,255,0.15)]"
            >
              <svg className="w-3.5 h-3.5 flex-shrink-0" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                />
              </svg>
              <span className="hidden sm:inline">Login with Google</span>
              <span className="sm:hidden">Login</span>
            </button>
          )}

          {/* Book Table Button */}
          <button
            onClick={onOpenReservation}
            className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-stone-900 hover:bg-stone-800 border border-white/15 hover:border-emerald-500/50 text-stone-200 hover:text-white text-xs font-medium tracking-wide transition-all cursor-pointer"
          >
            <Calendar className="w-3.5 h-3.5 text-emerald-400" />
            <span>Book Table</span>
          </button>

          {/* Cart Trigger with Badge */}
          <button
            onClick={onOpenCart}
            className="relative p-2.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-black shadow-[0_0_20px_rgba(34,197,94,0.35)] hover:scale-105 active:scale-95 transition-all duration-200 flex items-center justify-center cursor-pointer"
            aria-label="View shopping bag"
          >
            <ShoppingBag className="w-5 h-5 stroke-[2.5]" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-stone-950 text-emerald-400 text-[10px] font-black border-2 border-emerald-400 flex items-center justify-center shadow-lg animate-bounce">
                {cartCount}
              </span>
            )}
          </button>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg bg-stone-900 border border-white/10 text-stone-300 hover:text-white cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#09090b] border-b border-white/10 px-6 py-6 space-y-4">
          <div className="flex flex-col space-y-3 text-sm font-semibold uppercase tracking-wider text-stone-300">
            
            {/* Google Sign In option in Mobile */}
            {!user ? (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAuth();
                }}
                className="py-2.5 px-4 rounded-xl bg-white text-stone-950 flex items-center justify-center gap-2.5 font-bold text-xs tracking-wide shadow"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                  />
                </svg>
                <span>Login with Google</span>
              </button>
            ) : (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAuth();
                }}
                className="py-2.5 px-4 rounded-xl bg-stone-900 border border-emerald-500/40 text-stone-200 flex items-center justify-between text-xs font-semibold"
              >
                <div className="flex items-center gap-2">
                  <img src={user.avatar} alt={user.name} className="w-6 h-6 rounded-full" />
                  <span>{user.name}</span>
                </div>
                <span className="text-emerald-400">View Profile →</span>
              </button>
            )}

            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  id={`mobile-nav-link-${link.id}`}
                  onClick={() => handleLinkClick(link.id)}
                  className={`text-left py-2.5 px-3 rounded-xl border flex items-center justify-between group transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "text-emerald-400 bg-emerald-500/10 border-emerald-500/40 shadow-[0_0_12px_rgba(34,197,94,0.15)] font-bold"
                      : "text-stone-300 border-white/5 hover:text-white hover:bg-stone-900/80 hover:border-emerald-500/30"
                  }`}
                >
                  <span className="group-hover:text-emerald-300 group-hover:drop-shadow-[0_0_8px_rgba(52,211,153,0.5)] transition-colors">
                    {link.label}
                  </span>
                  <span
                    className={`w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399] transition-opacity duration-200 ${
                      isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                    }`}
                  />
                </button>
              );
            })}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenReservation();
              }}
              className="text-left py-2.5 px-3 rounded-xl text-emerald-400 bg-stone-900 border border-emerald-500/30 hover:border-emerald-400/50 flex items-center gap-2 font-semibold tracking-wide transition-all shadow-sm"
            >
              <Calendar className="w-4 h-4 text-emerald-400" />
              <span>Book a Table</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
