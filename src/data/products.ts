export type Category =
  | "Fruits"
  | "Vegetables"
  | "Dairy"
  | "Bakery"
  | "Drinks"
  | "Snacks";

export interface Product {
  id: number;
  name: string;
  price: number;
  oldPrice: number;
  category: Category;
  image: string;
  description: string;
  rating: number;
  stock: number;
  isOnSale: boolean;
}

export const CATEGORIES: Category[] = [
  "Fruits",
  "Vegetables",
  "Dairy",
  "Bakery",
  "Drinks",
  "Snacks",
];

export const products: Product[] = [
  {
    id: 1,
    name: "Bananas (1 bunch)",
    price: 1800,
    oldPrice: 2200,
    category: "Fruits",
    image:
      "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?q=80&w=800&auto=format&fit=crop",
    description: "Fresh, ripe bananas packed with potassium.",
    rating: 4.5,
    stock: 25,
    isOnSale: true,
  },
  {
    id: 2,
    name: "Tomatoes (1kg)",
    price: 2500,
    oldPrice: 3000,
    category: "Vegetables",
    image:
      "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?q=80&w=800&auto=format&fit=crop",
    description: "Juicy, vine-ripened tomatoes for every kitchen.",
    rating: 4.6,
    stock: 30,
    isOnSale: true,
  },
  {
    id: 3,
    name: "Fresh Milk (1L)",
    price: 3200,
    oldPrice: 3200,
    category: "Dairy",
    image:
      "https://images.unsplash.com/photo-1563636619-e9143da7973b?q=80&w=800&auto=format&fit=crop",
    description: "Creamy whole milk, chilled and farm-fresh.",
    rating: 4.8,
    stock: 18,
    isOnSale: false,
  },
  {
    id: 4,
    name: "Whole Wheat Bread",
    price: 1500,
    oldPrice: 1800,
    category: "Bakery",
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=800&auto=format&fit=crop",
    description: "Soft whole wheat loaf baked fresh daily.",
    rating: 4.4,
    stock: 12,
    isOnSale: true,
  },
  {
    id: 5,
    name: "Orange Juice (1L)",
    price: 2800,
    oldPrice: 2800,
    category: "Drinks",
    image:
      "https://images.unsplash.com/photo-1600271886742-f049cd451bba?q=80&w=800&auto=format&fit=crop",
    description: "100% pure squeezed orange juice, no sugar added.",
    rating: 4.7,
    stock: 20,
    isOnSale: false,
  },
  {
    id: 6,
    name: "Eggs (12 pack)",
    price: 3000,
    oldPrice: 3400,
    category: "Dairy",
    image:
      "https://images.unsplash.com/photo-1506976785307-8732e854ad03?q=80&w=800&auto=format&fit=crop",
    description: "Large free-range brown eggs in a dozen pack.",
    rating: 4.9,
    stock: 40,
    isOnSale: true,
  },
  {
    id: 7,
    name: "Apples (1kg)",
    price: 3500,
    oldPrice: 3500,
    category: "Fruits",
    image:
      "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?q=80&w=800&auto=format&fit=crop",
    description: "Crisp and sweet red apples, perfect for snacking.",
    rating: 4.6,
    stock: 15,
    isOnSale: false,
  },
  {
    id: 8,
    name: "Spinach (250g)",
    price: 800,
    oldPrice: 1000,
    category: "Vegetables",
    image:
      "https://images.unsplash.com/photo-1576045057995-568f588f82fb?q=80&w=800&auto=format&fit=crop",
    description: "Tender baby spinach leaves, washed and ready to eat.",
    rating: 4.3,
    stock: 8,
    isOnSale: true,
  },
  {
    id: 9,
    name: "Cheddar Cheese (200g)",
    price: 4500,
    oldPrice: 4500,
    category: "Dairy",
    image:
      "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?q=80&w=800&auto=format&fit=crop",
    description: "Rich and sharp mature cheddar block.",
    rating: 4.5,
    stock: 10,
    isOnSale: false,
  },
  {
    id: 10,
    name: "Butter Croissants (4 pack)",
    price: 1200,
    oldPrice: 1500,
    category: "Bakery",
    image:
      "https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=800&auto=format&fit=crop",
    description: "Flaky, buttery croissants baked this morning.",
    rating: 4.2,
    stock: 6,
    isOnSale: true,
  },
  {
    id: 11,
    name: "Bottled Water (6 pack)",
    price: 1000,
    oldPrice: 1000,
    category: "Drinks",
    image:
      "https://images.unsplash.com/photo-1523362628745-0c100150b504?q=80&w=800&auto=format&fit=crop",
    description: "Pure still water in a convenient 6-pack.",
    rating: 4.0,
    stock: 50,
    isOnSale: false,
  },
  {
    id: 12,
    name: "Potato Chips (Large)",
    price: 900,
    oldPrice: 1100,
    category: "Snacks",
    image:
      "https://images.unsplash.com/photo-1566478989037-eec170784d0b?q=80&w=800&auto=format&fit=crop",
    description: "Crispy, lightly salted potato chips for sharing.",
    rating: 4.1,
    stock: 35,
    isOnSale: true,
  },
];
