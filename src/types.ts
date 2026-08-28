export type DishCategory = "All" | "Pizzas" | "Burgers" | "Beverages";

export interface Dish {
  id: string;
  name: string;
  subtitle: string;
  category: "Pizzas" | "Burgers" | "Beverages";
  price: number;
  description: string;
  image: string;
  badge?: string;
  prepTime: string;
  ingredients: string[];
  isSpecial?: boolean;
  rating?: number;
  ratingCount?: number;
}

export interface CartItem {
  dish: Dish;
  quantity: number;
  specialInstructions?: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  isGoogleUser: boolean;
  memberSince: string;
  loyaltyPoints: number;
}

export interface TableBooking {
  name: string;
  email: string;
  phone: string;
  guests: number;
  date: string;
  time: string;
  seatingArea: "Indoor Dining" | "Bar Counter" | "Outdoor Patio" | "VIP Lounge";
  requests: string;
}

