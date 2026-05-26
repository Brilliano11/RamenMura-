export type MenuCategory =
  | "Ramen"
  | "Rice Bowl"
  | "Side Dish"
  | "Drink";

export type MenuItem = {
  id: string;
  name: string;
  category: MenuCategory;
  price: number;
  image: string;
  description: string;
  spicyLevel: 0 | 1 | 2 | 3 | 4 | 5;
  tags: string[];
  available: boolean;
  bestSeller?: boolean;
};

export type CartItem = {
  menuId: string;
  quantity: number;
  spicyLevel: "none" | "mild" | "medium" | "hot" | "extra";
  toppings: string[];
  note?: string;
};

export type ReservationStatus =
  | "PENDING_CONFIRMATION"
  | "CONFIRMED"
  | "CHECKED_IN"
  | "COOKING"
  | "READY"
  | "SERVED"
  | "COMPLETED"
  | "CANCELLED";

export type PaymentMethod = "QRIS" | "EWALLET" | "BANK_TRANSFER" | "CASH";

export type RoleCard = {
  title: string;
  role: "Customer" | "Staff" | "Admin";
  summary: string;
  features: string[];
};
