export type Category =
  | "Vegetables"
  | "Seafood"
  | "Bakery"
  | "Drinks"
  | "Dairy";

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
  brand: string;
}

export const CATEGORIES: Category[] = [
  "Vegetables",
  "Seafood",
  "Bakery",
  "Drinks",
  "Dairy",
];

export const products: Product[] = [
  {
    id: 1,
    name: "Ladies Finger 500g",
    price: 3500,
    oldPrice: 3800,
    category: "Vegetables",
    image: "/images/template/a1.png",
    description:
      "Fresh, tender ladies finger picked this morning. Great for stir fries, curries and classic okra soup.",
    rating: 4.5,
    stock: 25,
    isOnSale: true,
    brand: "Fresh Farm",
  },
  {
    id: 2,
    name: "Brinjal Long 500g",
    price: 3020,
    oldPrice: 3300,
    category: "Vegetables",
    image: "/images/template/a2.png",
    description:
      "Glossy long brinjal with a mild, creamy flavour. Perfect for stews, grills and vegetable curries.",
    rating: 4.4,
    stock: 20,
    isOnSale: true,
    brand: "Fresh Farm",
  },
  {
    id: 3,
    name: "Palak 250g",
    price: 2450,
    oldPrice: 2500,
    category: "Vegetables",
    image: "/images/template/a3.png",
    description:
      "Leafy green spinach, washed and ready to cook. A fresh source of iron for soups and saag.",
    rating: 4.6,
    stock: 30,
    isOnSale: true,
    brand: "Green Leaf",
  },
  {
    id: 4,
    name: "Prawns (Big)",
    price: 2500,
    oldPrice: 3200,
    category: "Seafood",
    image: "/images/template/b1.png",
    description:
      "Plump, juicy prawns cleaned and packed on ice. Ideal for frying, grilling or a rich seafood stew.",
    rating: 4.7,
    stock: 12,
    isOnSale: true,
    brand: "Ocean Catch",
  },
  {
    id: 5,
    name: "Silver Belly Fish",
    price: 1500,
    oldPrice: 1800,
    category: "Seafood",
    image: "/images/template/b2.png",
    description:
      "Fresh silver belly fish, cleaned and ready for the pan. A favourite for pepper soup.",
    rating: 4.3,
    stock: 18,
    isOnSale: true,
    brand: "Ocean Catch",
  },
  {
    id: 6,
    name: "Prawns Meat (Small)",
    price: 1800,
    oldPrice: 1800,
    category: "Seafood",
    image: "/images/template/b3.png",
    description:
      "Sweet, bite-sized prawn meat for fried rice, pasta and quick weeknight dinners.",
    rating: 4.5,
    stock: 9,
    isOnSale: false,
    brand: "Sea Breeze",
  },
  {
    id: 7,
    name: "Pista Soan Papdi",
    price: 8500,
    oldPrice: 8800,
    category: "Bakery",
    image: "/images/template/c1.png",
    description:
      "Flaky, melt-in-the-mouth soan papdi with pistachio. A festive treat for sharing.",
    rating: 4.8,
    stock: 15,
    isOnSale: true,
    brand: "Sweet House",
  },
  {
    id: 8,
    name: "Karachi Halwa Box",
    price: 2800,
    oldPrice: 2900,
    category: "Bakery",
    image: "/images/template/c2.png",
    description:
      "Chewy Karachi halwa made with ghee and nuts. Packed in a gift-ready box.",
    rating: 4.6,
    stock: 10,
    isOnSale: true,
    brand: "Sweet House",
  },
  {
    id: 9,
    name: "Karachi Fruit Cookies",
    price: 800,
    oldPrice: 1200,
    category: "Bakery",
    image: "/images/template/c3.png",
    description:
      "Buttery fruit cookies with a light crunch. The perfect partner for tea.",
    rating: 4.2,
    stock: 35,
    isOnSale: true,
    brand: "Daily Bake",
  },
  {
    id: 10,
    name: "Thums Up Soft Drink",
    price: 900,
    oldPrice: 950,
    category: "Drinks",
    image: "/images/template/d1.png",
    description:
      "A bold, fizzy cola with a strong spicy kick. Serve chilled.",
    rating: 4.7,
    stock: 40,
    isOnSale: true,
    brand: "Cool Sips",
  },
  {
    id: 11,
    name: "Coca-Cola Can",
    price: 800,
    oldPrice: 800,
    category: "Drinks",
    image: "/images/template/d2.png",
    description:
      "The classic refreshing cola in a handy can. Best enjoyed ice cold.",
    rating: 4.8,
    stock: 50,
    isOnSale: false,
    brand: "Fizz Co",
  },
  {
    id: 12,
    name: "Fanta PET Bottle",
    price: 510,
    oldPrice: 520,
    category: "Drinks",
    image: "/images/template/d3.png",
    description:
      "Bright, bubbly orange refreshment for picnics, parties and lunch boxes.",
    rating: 4.4,
    stock: 45,
    isOnSale: true,
    brand: "Cool Sips",
  },
  {
    id: 13,
    name: "Banana Cavendish 1kg",
    price: 450,
    oldPrice: 500,
    category: "Vegetables",
    image: "/images/template/f2.png",
    description:
      "Ripe Cavendish bananas, sweet and creamy. Perfect for smoothies and snacks.",
    rating: 4.7,
    stock: 40,
    isOnSale: true,
    brand: "Fresh Farm",
  },
  {
    id: 14,
    name: "Banana Plantain 1kg",
    price: 600,
    oldPrice: 650,
    category: "Vegetables",
    image: "/images/template/f4.png",
    description:
      "Firm plantain bananas for frying, boiling or making dodo.",
    rating: 4.6,
    stock: 30,
    isOnSale: true,
    brand: "Green Leaf",
  },
  {
    id: 15,
    name: "Fresh Milk 1L",
    price: 700,
    oldPrice: 750,
    category: "Dairy",
    image: "/images/template/d1.png",
    description:
      "Pasteurized fresh cow milk. Rich, creamy and delivered cold.",
    rating: 4.8,
    stock: 25,
    isOnSale: true,
    brand: "Dairy Fresh",
  },
  {
    id: 16,
    name: "Greek Yogurt 500g",
    price: 950,
    oldPrice: 1000,
    category: "Dairy",
    image: "/images/template/d2.png",
    description:
      "Thick Greek-style yogurt with live cultures. Great for breakfast.",
    rating: 4.5,
    stock: 20,
    isOnSale: false,
    brand: "Dairy Fresh",
  },
];

