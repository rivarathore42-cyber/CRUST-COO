import React, { useState, useEffect } from "react";
import { Navbar } from "./components/Navbar";
import HotPizzaHero from "./components/HotPizzaHero";
import { RestaurantAtmosphereBanner } from "./components/RestaurantAtmosphereBanner";
import { MenuGrid } from "./components/MenuGrid";
import { PhilosophySection } from "./components/PhilosophySection";
import { TableReservation } from "./components/TableReservation";
import { CartDrawer } from "./components/CartDrawer";
import { AuthModal } from "./components/AuthModal";
import { Footer } from "./components/Footer";
import { MENU_ITEMS } from "./data/dishesData";
import { Dish, CartItem, UserProfile } from "./types";
import confetti from "canvas-confetti";

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isReserveModalOpen, setIsReserveModalOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [pendingDish, setPendingDish] = useState<Dish | null>(null);

  // User Authentication State with localStorage persistence
  const [user, setUser] = useState<UserProfile | null>(() => {
    try {
      const saved = localStorage.getItem("crust_co_user");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // Login handler with auto-add pending dish
  const handleLogin = (loggedInUser: UserProfile) => {
    setUser(loggedInUser);
    try {
      localStorage.setItem("crust_co_user", JSON.stringify(loggedInUser));
    } catch {
      // Safe fallback
    }

    // If the user signed in because they clicked "Add to Order", automatically add that pending dish now
    if (pendingDish) {
      const dishToAdd = pendingDish;
      setCart((prev) => {
        const existing = prev.find((item) => item.dish.id === dishToAdd.id);
        if (existing) {
          return prev.map((item) =>
            item.dish.id === dishToAdd.id ? { ...item, quantity: item.quantity + 1 } : item
          );
        }
        return [...prev, { dish: dishToAdd, quantity: 1 }];
      });
      setPendingDish(null);
      
      // Auto open cart drawer so user sees their item was added seamlessly
      setTimeout(() => {
        setIsCartOpen(true);
      }, 400);
    }
  };

  const handleLogout = () => {
    setUser(null);
    setPendingDish(null);
    try {
      localStorage.removeItem("crust_co_user");
    } catch {
      // Safe fallback
    }
  };

  // Smart Add to Cart: Checks Auth Status first!
  const handleAddToCart = (dish: Dish) => {
    if (!user) {
      // User is not logged in: pop up Google authentication flow immediately
      setPendingDish(dish);
      setIsAuthModalOpen(true);
      return;
    }

    // User is logged in: proceed seamlessly with the order
    setCart((prev) => {
      const existing = prev.find((item) => item.dish.id === dish.id);
      if (existing) {
        return prev.map((item) =>
          item.dish.id === dish.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { dish, quantity: 1 }];
    });

    try {
      confetti({
        particleCount: 30,
        spread: 50,
        origin: { y: 0.8 },
        colors: ["#22c55e", "#10b981", "#ffffff", "#f59e0b"],
      });
    } catch {
      // Safe fallback
    }
  };

  // Update item quantity in cart (dynamically handles multiple dishes)
  const handleUpdateQuantity = (dishId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.dish.id === dishId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  // Dedicated Remove Item handler
  const handleRemoveItem = (dishId: string) => {
    setCart((prev) => prev.filter((item) => item.dish.id !== dishId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Smooth scroll navigation
  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    if (sectionId === "hero") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  // Intersection tracker
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["hero", "atmosphere", "menu", "features"];
      const scrollPosition = window.scrollY + 180;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const totalCartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#09090b] text-stone-100 font-sans selection:bg-emerald-500 selection:text-black">
      
      {/* 1. Header / Navbar with Google Login */}
      <Navbar
        cartCount={totalCartCount}
        user={user}
        onOpenAuth={() => {
          setPendingDish(null);
          setIsAuthModalOpen(true);
        }}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenReservation={() => setIsReserveModalOpen(true)}
        onNavigate={handleNavigate}
        activeSection={activeSection}
      />

      {/* 2. Hero Section with Centerpiece Steaming/Smoke Pizza & Visual Atmosphere */}
      <main id="hero">
        <HotPizzaHero
          user={user}
          onOpenAuth={() => {
            setPendingDish(null);
            setIsAuthModalOpen(true);
          }}
          onExploreMenu={() => handleNavigate("menu")}
          onBookTable={() => setIsReserveModalOpen(true)}
          onAddToCart={handleAddToCart}
        />
      </main>

      {/* 3. Middle Restaurant Atmosphere Showcase */}
      <RestaurantAtmosphereBanner
        onOpenReservation={() => setIsReserveModalOpen(true)}
        onExploreMenu={() => handleNavigate("menu")}
      />

      {/* 4. The 15 Curated Items Menu Grid with Smart Auth On Order */}
      <MenuGrid
        dishes={MENU_ITEMS}
        onAddToCart={handleAddToCart}
        onOpenReservation={() => setIsReserveModalOpen(true)}
      />

      {/* 5. Craft & Kitchen Quality Section */}
      <PhilosophySection
        onOpenReservation={() => setIsReserveModalOpen(true)}
      />

      {/* 6. Footer */}
      <Footer
        onOpenReservation={() => setIsReserveModalOpen(true)}
      />

      {/* 7. Google Auth & User Profile Modal with Pending Dish handoff */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => {
          setIsAuthModalOpen(false);
          setPendingDish(null);
        }}
        user={user}
        pendingDish={pendingDish}
        onLogin={handleLogin}
        onLogout={handleLogout}
        onOpenReservation={() => setIsReserveModalOpen(true)}
      />

      {/* 8. Table Reservation Modal with User Profile Sync */}
      <TableReservation
        isOpen={isReserveModalOpen}
        onClose={() => setIsReserveModalOpen(false)}
        user={user}
        onOpenAuth={() => {
          setPendingDish(null);
          setIsAuthModalOpen(true);
        }}
      />

      {/* 9. Dynamic Multi-Item Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        user={user}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onOpenAuth={() => {
          setIsCartOpen(false);
          setIsAuthModalOpen(true);
        }}
        onOpenReservation={() => {
          setIsCartOpen(false);
          setIsReserveModalOpen(true);
        }}
      />

    </div>
  );
}
