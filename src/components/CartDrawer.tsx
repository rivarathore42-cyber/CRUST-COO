import React, { useState } from "react";
import { X, ShoppingBag, Plus, Minus, Check, ArrowRight, Trash2, UtensilsCrossed, Tag, Flame, ChefHat, Clock } from "lucide-react";
import confetti from "canvas-confetti";
import { CartItem, UserProfile } from "../types";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  user: UserProfile | null;
  onUpdateQuantity: (dishId: string, delta: number) => void;
  onRemoveItem: (dishId: string) => void;
  onClearCart: () => void;
  onOpenReservation: () => void;
  onOpenAuth: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cart,
  user,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onOpenReservation,
  onOpenAuth,
}) => {
  const [isOrdered, setIsOrdered] = useState(false);
  const [orderStage, setOrderStage] = useState<"received" | "woodfired" | "ready">("received");
  const [orderType, setOrderType] = useState<"dine-in" | "takeaway" | "delivery">("dine-in");
  const [tableNumber, setTableNumber] = useState<string>("Table 04");
  const [promoInput, setPromoInput] = useState<string>("");
  const [appliedDiscount, setAppliedDiscount] = useState<number>(0);
  const [promoMessage, setPromoMessage] = useState<string | null>(null);
  const [specialInstructions, setSpecialInstructions] = useState<string>("");

  if (!isOpen) return null;

  // Accurate dynamic bill calculations across unlimited / 5+ items
  const subtotal = cart.reduce((acc, item) => acc + (item.dish.price * item.quantity), 0);
  const totalCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const discountAmount = subtotal * appliedDiscount;
  const taxableSubtotal = Math.max(0, subtotal - discountAmount);
  const tax = taxableSubtotal * 0.08; // 8% sales tax
  const deliveryFee = orderType === "delivery" ? 2.50 : 0.00;
  const grandTotal = taxableSubtotal + tax + deliveryFee;

  const handleApplyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    if (code === "CRUST15" || code === "WELCOME15") {
      setAppliedDiscount(0.15);
      setPromoMessage("15% Promo Discount applied successfully!");
    } else if (code === "VIP10") {
      setAppliedDiscount(0.10);
      setPromoMessage("10% VIP Diner Discount applied!");
    } else {
      setPromoMessage("Invalid promo code. Try 'CRUST15' or 'VIP10'.");
    }
  };

  const handleCheckout = () => {
    if (!user) {
      onOpenAuth();
      return;
    }

    setIsOrdered(true);
    setOrderStage("received");

    try {
      confetti({
        particleCount: 70,
        spread: 70,
        origin: { y: 0.5 },
        colors: ["#22c55e", "#10b981", "#ffffff", "#f59e0b"],
      });
    } catch {
      // Safe fallback
    }

    // Kitchen progression simulation
    setTimeout(() => {
      setOrderStage("woodfired");
    }, 1200);

    setTimeout(() => {
      setOrderStage("ready");
    }, 2400);

    setTimeout(() => {
      onClearCart();
      setIsOrdered(false);
      onClose();
    }, 3800);
  };

  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity cursor-pointer"
        onClick={onClose}
      />

      {/* Drawer Container */}
      <div className="relative z-10 w-full max-w-lg bg-[#09090b] border-l border-white/10 h-full flex flex-col justify-between shadow-2xl overflow-hidden">
        
        {/* Top Header */}
        <div className="p-6 border-b border-white/10 bg-stone-950/80">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-stone-900 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shadow-[0_0_15px_rgba(34,197,94,0.2)]">
                <ShoppingBag className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-base text-white">Your Order Bag</h3>
                <div className="flex items-center gap-2 text-[11px] text-stone-400">
                  <span>{cart.length} {cart.length === 1 ? "dish variety" : "dish varieties"}</span>
                  <span>•</span>
                  <span className="text-emerald-400 font-semibold">{totalCount} {totalCount === 1 ? "item" : "total items"}</span>
                </div>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl text-stone-400 hover:text-white hover:bg-stone-900 transition-colors cursor-pointer"
              aria-label="Close Order Bag"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Dining Type Selector */}
          <div className="grid grid-cols-3 gap-1.5 mt-4 p-1 rounded-xl bg-stone-900 border border-white/10 text-xs">
            <button
              onClick={() => setOrderType("dine-in")}
              className={`py-1.5 rounded-lg font-medium transition-all cursor-pointer ${
                orderType === "dine-in"
                  ? "bg-emerald-500 text-black font-bold shadow"
                  : "text-stone-400 hover:text-white"
              }`}
            >
              Dine-In
            </button>
            <button
              onClick={() => setOrderType("takeaway")}
              className={`py-1.5 rounded-lg font-medium transition-all cursor-pointer ${
                orderType === "takeaway"
                  ? "bg-emerald-500 text-black font-bold shadow"
                  : "text-stone-400 hover:text-white"
              }`}
            >
              Takeaway
            </button>
            <button
              onClick={() => setOrderType("delivery")}
              className={`py-1.5 rounded-lg font-medium transition-all cursor-pointer ${
                orderType === "delivery"
                  ? "bg-emerald-500 text-black font-bold shadow"
                  : "text-stone-400 hover:text-white"
              }`}
            >
              Express Delivery
            </button>
          </div>
        </div>

        {/* Cart Items Scrollable Section (supports up to 5, 10, or more dishes) */}
        <div className="flex-1 overflow-y-auto p-6 space-y-3">
          {cart.length === 0 ? (
            <div className="text-center py-16 space-y-4">
              <div className="w-14 h-14 rounded-full bg-stone-900 border border-white/10 flex items-center justify-center text-stone-500 mx-auto">
                <UtensilsCrossed className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <p className="text-base text-stone-200 font-serif">Your order bag is empty</p>
                <p className="text-xs text-stone-400 max-w-xs mx-auto leading-relaxed">
                  Explore our curated 15-item menu — add hot woodfired pizzas, juicy smash burgers, and craft cold brews.
                </p>
              </div>
              <button
                onClick={onClose}
                className="px-6 py-2.5 rounded-full bg-emerald-500 text-black text-xs font-bold uppercase tracking-wider hover:bg-emerald-400 transition-all cursor-pointer shadow-[0_0_20px_rgba(34,197,94,0.3)]"
              >
                Browse Signature Menu
              </button>
            </div>
          ) : (
            <>
              <div className="space-y-2.5">
                {cart.map((item) => {
                  const itemTotal = item.dish.price * item.quantity;
                  return (
                    <div
                      key={item.dish.id}
                      className="group flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-stone-900/90 border border-white/10 hover:border-emerald-500/30 transition-all"
                    >
                      <img
                        src={item.dish.image}
                        alt={item.dish.name}
                        className="w-16 h-16 rounded-xl object-cover flex-shrink-0 border border-white/10"
                      />
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-1">
                          <h4 className="text-xs font-serif font-semibold text-white truncate group-hover:text-emerald-400 transition-colors">
                            {item.dish.name}
                          </h4>
                          <button
                            onClick={() => onRemoveItem(item.dish.id)}
                            className="text-stone-500 hover:text-red-400 p-1 transition-colors cursor-pointer"
                            title="Remove from bag"
                            aria-label="Remove item"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="flex items-center gap-2 text-[11px] text-stone-400 mt-0.5">
                          <span>${item.dish.price.toFixed(2)} each</span>
                          <span>•</span>
                          <span className="font-mono font-bold text-emerald-400">
                            ${itemTotal.toFixed(2)}
                          </span>
                        </div>

                        {/* Quantity Modifier */}
                        <div className="flex items-center gap-2 mt-2">
                          <div className="flex items-center gap-2 bg-stone-950 px-2 py-0.5 rounded-lg border border-white/10">
                            <button
                              onClick={() => onUpdateQuantity(item.dish.id, -1)}
                              className="text-stone-400 hover:text-white p-0.5 cursor-pointer"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-xs font-mono font-bold text-white min-w-[16px] text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => onUpdateQuantity(item.dish.id, 1)}
                              className="text-stone-400 hover:text-white p-0.5 cursor-pointer"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          
                          <span className="text-[10px] text-stone-500 uppercase tracking-wider">
                            {item.dish.category}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Special Cooking Notes */}
              <div className="pt-2">
                <label className="text-[11px] text-stone-400 block mb-1">
                  Kitchen Notes / Dietary Requests
                </label>
                <input
                  type="text"
                  placeholder="e.g. Extra chili honey, light salt, slice into 8 pieces..."
                  value={specialInstructions}
                  onChange={(e) => setSpecialInstructions(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-stone-900 border border-white/10 text-xs text-white placeholder-stone-500 focus:outline-none focus:border-emerald-500/50"
                />
              </div>

              {/* Promo Code Input Box */}
              <div className="pt-1">
                <div className="flex items-center gap-2">
                  <div className="relative flex-1">
                    <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-stone-400" />
                    <input
                      type="text"
                      placeholder="Promo code (e.g. CRUST15)"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 rounded-xl bg-stone-900 border border-white/10 text-xs text-white placeholder-stone-500 uppercase font-mono focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                  <button
                    onClick={handleApplyPromo}
                    className="px-3.5 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 hover:text-white text-xs font-semibold border border-white/10 transition-all cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
                {promoMessage && (
                  <p className={`text-[11px] mt-1.5 ${appliedDiscount > 0 ? "text-emerald-400" : "text-amber-400"}`}>
                    {promoMessage}
                  </p>
                )}
              </div>
            </>
          )}
        </div>

        {/* Bottom Checkout & Live Dynamic Bill Breakdown */}
        {cart.length > 0 && (
          <div className="p-6 border-t border-white/10 bg-stone-950/90 space-y-3">
            
            {/* Live Pricing Breakdown */}
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-stone-400">
                <span>Subtotal ({totalCount} {totalCount === 1 ? "item" : "items"})</span>
                <span className="text-white font-mono">${subtotal.toFixed(2)}</span>
              </div>

              {appliedDiscount > 0 && (
                <div className="flex justify-between text-emerald-400">
                  <span>VIP Promo Discount ({(appliedDiscount * 100).toFixed(0)}%)</span>
                  <span className="font-mono">-${discountAmount.toFixed(2)}</span>
                </div>
              )}

              <div className="flex justify-between text-stone-400">
                <span>Sales Tax (8%)</span>
                <span className="text-white font-mono">${tax.toFixed(2)}</span>
              </div>

              {deliveryFee > 0 && (
                <div className="flex justify-between text-stone-400">
                  <span>Express Courier Delivery</span>
                  <span className="text-white font-mono">${deliveryFee.toFixed(2)}</span>
                </div>
              )}

              <div className="flex justify-between font-serif font-bold text-base text-white pt-2 border-t border-white/10">
                <span>Grand Total</span>
                <span className="text-emerald-400 font-mono text-lg">${grandTotal.toFixed(2)}</span>
              </div>
            </div>

            {/* Place Order CTA or Live Kitchen Tracking State */}
            {isOrdered ? (
              <div className="p-3.5 rounded-2xl bg-emerald-950/60 border border-emerald-500/50 space-y-2 text-center">
                <div className="flex items-center justify-center gap-2 text-emerald-400 font-bold text-xs uppercase tracking-wider">
                  <Flame className="w-4 h-4 fill-emerald-400 animate-bounce" />
                  <span>
                    {orderStage === "received" && "Order Received • Queueing..."}
                    {orderStage === "woodfired" && "480°C Stone Oven Firing..."}
                    {orderStage === "ready" && "Ready for Table Service!"}
                  </span>
                </div>
                <div className="w-full bg-stone-900 rounded-full h-1.5 overflow-hidden">
                  <div
                    className={`h-full bg-emerald-400 transition-all duration-700 ${
                      orderStage === "received" ? "w-1/3" : orderStage === "woodfired" ? "w-2/3" : "w-full"
                    }`}
                  />
                </div>
              </div>
            ) : (
              <button
                onClick={handleCheckout}
                className="w-full py-3.5 rounded-2xl font-bold text-xs uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-lg active:scale-95 bg-emerald-500 hover:bg-emerald-400 text-black shadow-[0_0_25px_rgba(34,197,94,0.4)]"
              >
                {!user ? (
                  <>
                    <span>Login with Google to Checkout (${grandTotal.toFixed(2)})</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                ) : (
                  <>
                    <span>Send Order to Kitchen (${grandTotal.toFixed(2)})</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            )}

            {/* Quick Dine-In Table Booking note */}
            <p className="text-[11px] text-center text-stone-400">
              Want a guaranteed table with friends?{" "}
              <button
                onClick={() => {
                  onClose();
                  onOpenReservation();
                }}
                className="text-emerald-400 underline hover:text-emerald-300 font-medium cursor-pointer"
              >
                Reserve a Table
              </button>
            </p>
          </div>
        )}

      </div>
    </div>
  );
};
