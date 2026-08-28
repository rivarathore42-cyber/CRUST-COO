import React, { useState, useEffect } from "react";
import { X, Calendar, Clock, Users, Check, ShieldCheck, Flame, MapPin, User, Sparkles } from "lucide-react";
import confetti from "canvas-confetti";
import { TableBooking, UserProfile } from "../types";

interface TableReservationProps {
  isOpen: boolean;
  onClose: () => void;
  user?: UserProfile | null;
  onOpenAuth?: () => void;
}

export const TableReservation: React.FC<TableReservationProps> = ({
  isOpen,
  onClose,
  user,
  onOpenAuth,
}) => {
  const [bookingData, setBookingData] = useState<TableBooking>({
    name: user?.name || "",
    email: user?.email || "",
    phone: "",
    guests: 2,
    date: new Date().toISOString().split("T")[0],
    time: "19:00",
    seatingArea: "Indoor Dining",
    requests: "",
  });

  // Sync user info if changed
  useEffect(() => {
    if (user) {
      setBookingData((prev) => ({
        ...prev,
        name: user.name || prev.name,
        email: user.email || prev.email,
      }));
    }
  }, [user]);

  const [isSuccess, setIsSuccess] = useState(false);
  const [confirmationCode, setConfirmationCode] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const code = "CRUST-" + Math.floor(100000 + Math.random() * 900000);
    setConfirmationCode(code);
    setIsSuccess(true);

    try {
      confetti({
        particleCount: 60,
        spread: 60,
        origin: { y: 0.6 },
        colors: ["#22c55e", "#10b981", "#ffffff", "#f59e0b"],
      });
    } catch {
      // Safe fallback
    }
  };

  const handleResetAndClose = () => {
    setIsSuccess(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/85 backdrop-blur-sm transition-opacity cursor-pointer"
        onClick={handleResetAndClose}
      />

      {/* Modal Container */}
      <div className="relative z-10 w-full max-w-xl bg-[#09090b] border border-white/15 rounded-3xl p-6 sm:p-8 shadow-2xl my-8 max-h-[90vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={handleResetAndClose}
          className="absolute top-5 right-5 p-2 rounded-xl text-stone-400 hover:text-white hover:bg-stone-900 transition-colors cursor-pointer"
          aria-label="Close Reservation Modal"
        >
          <X className="w-5 h-5" />
        </button>

        {isSuccess ? (
          /* Success Screen */
          <div className="py-6 text-center space-y-5">
            <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/40 flex items-center justify-center text-emerald-400 mx-auto">
              <Check className="w-7 h-7 stroke-[3]" />
            </div>

            <div className="space-y-1.5">
              <span className="text-[10px] tracking-widest text-emerald-400 uppercase font-bold">
                Table Reserved
              </span>
              <h3 className="text-2xl font-serif font-light text-white">
                We Can't Wait to Host You!
              </h3>
              <p className="text-xs text-stone-300 max-w-md mx-auto">
                Your reservation at <strong className="text-emerald-400 font-serif">CRUST & CO.</strong> has been confirmed.
              </p>
            </div>

            {/* Confirmation Box */}
            <div className="p-4 rounded-2xl bg-stone-900 border border-white/10 text-left space-y-2 text-xs">
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span className="text-stone-400">Confirmation Code:</span>
                <span className="font-mono font-bold text-emerald-400">{confirmationCode}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-400">Primary Guest:</span>
                <span className="text-white font-medium">{bookingData.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-400">Date & Time:</span>
                <span className="text-white">{bookingData.date} @ {bookingData.time}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-400">Party Size & Area:</span>
                <span className="text-white">{bookingData.guests} Guests • {bookingData.seatingArea}</span>
              </div>
            </div>

            <button
              onClick={handleResetAndClose}
              className="w-full py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs uppercase tracking-wider transition-all cursor-pointer"
            >
              Done & Explore Menu
            </button>
          </div>
        ) : (
          /* Form Screen */
          <form onSubmit={handleSubmit} className="space-y-5">
            
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-bold tracking-wider uppercase">
                <Flame className="w-3.5 h-3.5 fill-emerald-400" />
                <span>Woodfired Dining Reservation</span>
              </div>
              <h3 className="text-2xl font-serif font-light text-white">
                Reserve Your Table
              </h3>
              <p className="text-xs text-stone-400">
                Experience authentic 480°C stone hearth dining with priority seating.
              </p>
            </div>

            {/* Quick Google User Banner if logged in */}
            {user ? (
              <div className="p-3 rounded-2xl bg-emerald-950/30 border border-emerald-500/30 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2.5">
                  <img src={user.avatar} alt={user.name} className="w-7 h-7 rounded-full border border-emerald-400" />
                  <div>
                    <div className="text-emerald-300 font-semibold">{user.name}</div>
                    <div className="text-[10px] text-stone-400">Google Verified VIP Account</div>
                  </div>
                </div>
                <div className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold">
                  Priority Access
                </div>
              </div>
            ) : onOpenAuth ? (
              <div className="p-3 rounded-2xl bg-stone-900 border border-white/10 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 text-stone-300">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span className="text-[11px]">Have a Google Account?</span>
                </div>
                <button
                  type="button"
                  onClick={onOpenAuth}
                  className="px-3 py-1 rounded-xl bg-white hover:bg-stone-100 text-stone-900 font-bold text-[11px] transition-all cursor-pointer"
                >
                  Quick Sign-In
                </button>
              </div>
            ) : null}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[11px] text-stone-400 uppercase tracking-wider block mb-1.5">
                  Your Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Maya Rossi"
                  value={bookingData.name}
                  onChange={(e) => setBookingData({ ...bookingData, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-stone-900 border border-white/15 focus:border-emerald-500 text-white placeholder-stone-600 text-xs focus:outline-none"
                />
              </div>

              <div>
                <label className="text-[11px] text-stone-400 uppercase tracking-wider block mb-1.5">
                  Phone Number
                </label>
                <input
                  type="tel"
                  required
                  placeholder="(555) 234-5678"
                  value={bookingData.phone}
                  onChange={(e) => setBookingData({ ...bookingData, phone: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-stone-900 border border-white/15 focus:border-emerald-500 text-white placeholder-stone-600 text-xs focus:outline-none"
                />
              </div>

              <div>
                <label className="text-[11px] text-stone-400 uppercase tracking-wider block mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="maya@example.com"
                  value={bookingData.email}
                  onChange={(e) => setBookingData({ ...bookingData, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-stone-900 border border-white/15 focus:border-emerald-500 text-white placeholder-stone-600 text-xs focus:outline-none"
                />
              </div>

              <div>
                <label className="text-[11px] text-stone-400 uppercase tracking-wider block mb-1.5">
                  Party Size
                </label>
                <select
                  value={bookingData.guests}
                  onChange={(e) => setBookingData({ ...bookingData, guests: Number(e.target.value) })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-stone-900 border border-white/15 focus:border-emerald-500 text-white text-xs focus:outline-none cursor-pointer"
                >
                  {[1, 2, 3, 4, 5, 6, 8, 10, 12].map((num) => (
                    <option key={num} value={num}>
                      {num} {num === 1 ? "Guest" : "Guests"}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-[11px] text-stone-400 uppercase tracking-wider block mb-1.5">
                  Date
                </label>
                <input
                  type="date"
                  required
                  value={bookingData.date}
                  onChange={(e) => setBookingData({ ...bookingData, date: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-stone-900 border border-white/15 focus:border-emerald-500 text-white text-xs focus:outline-none"
                />
              </div>

              <div>
                <label className="text-[11px] text-stone-400 uppercase tracking-wider block mb-1.5">
                  Time Slot
                </label>
                <select
                  value={bookingData.time}
                  onChange={(e) => setBookingData({ ...bookingData, time: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-stone-900 border border-white/15 focus:border-emerald-500 text-white text-xs focus:outline-none cursor-pointer"
                >
                  {["12:00", "13:00", "14:00", "17:30", "18:30", "19:30", "20:30", "21:30"].map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="text-[11px] text-stone-400 uppercase tracking-wider block mb-1.5">
                Preferred Seating Area
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                {(["Indoor Dining", "Bar Counter", "Outdoor Patio", "VIP Lounge"] as const).map((area) => (
                  <button
                    type="button"
                    key={area}
                    onClick={() => setBookingData({ ...bookingData, seatingArea: area })}
                    className={`py-2 px-2.5 rounded-xl border text-center transition-all cursor-pointer font-medium ${
                      bookingData.seatingArea === area
                        ? "bg-emerald-500 text-black border-emerald-400 font-bold"
                        : "bg-stone-900 border-white/10 text-stone-300 hover:border-emerald-500/40"
                    }`}
                  >
                    {area}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-[11px] text-stone-400 uppercase tracking-wider block mb-1.5">
                Dietary Requests or Special Occasion (Optional)
              </label>
              <input
                type="text"
                placeholder="e.g. Anniversary celebration, booth preferred"
                value={bookingData.requests}
                onChange={(e) => setBookingData({ ...bookingData, requests: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-stone-900 border border-white/15 focus:border-emerald-500 text-white placeholder-stone-600 text-xs focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs uppercase tracking-wider shadow-[0_0_25px_rgba(34,197,94,0.35)] transition-all cursor-pointer active:scale-95"
            >
              Confirm Reservation Table
            </button>
          </form>
        )}

      </div>
    </div>
  );
};
