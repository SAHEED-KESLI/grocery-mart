"use client";

import React, { useState, useEffect } from "react";
import {
  Search,
  ShoppingBag,
  User,
  Moon,
  ChevronDown,
  Play,
  ChevronRight,
  ChevronLeft,
  MapPin,
  Mail,
  Phone,
  X,
  ArrowUp,
  Menu,
  Send,
} from "lucide-react";

// Inline SVG components for Social Icons to avoid lucide-react build errors
const FacebookIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const TwitterIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export default function GroceryMart() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const [isPagesOpen, setIsPagesOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("HOME");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Category Tabs State
  const [activeCategoryTab, setActiveCategoryTab] = useState("VEGETABLES");

  // Top Brands Auto-Slider State
  const [brandIndex, setBrandIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(true);

  // Brands Data - Local assets from public/top-brand/
  const brands = [
    { name: "Batchelors", src: "/top-brands/barchelors.jpeg" },
    { name: "Nestle", src: "/top-brands/nestle.jpeg" },
    { name: "Rowntrees", src: "/top-brands/rowntrees.jpeg" },
    { name: "Cadbury", src: "/top-brands/cadbury.jpeg" },
    { name: "Flahavans", src: "/top-brands/flahavans.jpeg" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Auto-slide logic for Top Brands
  useEffect(() => {
    if (isHovered) return;

    const timer = setInterval(() => {
      setBrandIndex((prevIndex) => {
        const nextIndex = prevIndex + 1;
        if (nextIndex >= brands.length) {
          setTimeout(() => {
            setIsTransitioning(false);
            setBrandIndex(0);
            setTimeout(() => setIsTransitioning(true), 50);
          }, 500);
        }
        return nextIndex;
      });
    }, 3000);

    return () => clearInterval(timer);
  }, [isHovered, brands.length]);

  const handleNextBrand = () => {
    setIsHovered(true);
    setBrandIndex((prev) => prev + 1);
    setTimeout(() => setIsHovered(false), 5000);
  };

  const handlePrevBrand = () => {
    setIsHovered(true);
    if (brandIndex === 0) {
      setIsTransitioning(false);
      setBrandIndex(brands.length);
      setTimeout(() => {
        setIsTransitioning(true);
        setBrandIndex(brands.length - 1);
      }, 50);
    } else {
      setBrandIndex((prev) => prev - 1);
    }
    setTimeout(() => setIsHovered(false), 5000);
  };

  const categories = ["VEGETABLES", "MEATS & SEAFOOD", "BAKERY", "BEVERAGES"];

  const categoryProducts = {
    VEGETABLES: [
      {
        name: "Ladies Finger 500g",
        price: 350,
        old: 400,
        img: "https://images.unsplash.com/photo-1687272110526-81106b449450?q=80&w=400&auto=format&fit=crop",
      },
      {
        name: "Brinjal long 500g",
        price: 302,
        old: 350,
        img: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?q=80&w=400&auto=format&fit=crop",
      },
      {
        name: "Palak 250g",
        price: 245,
        old: 300,
        img: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?q=80&w=400&auto=format&fit=crop",
      },
    ],
    "MEATS & SEAFOOD": [
      {
        name: "Prawns (Big)",
        price: 250,
        old: 320,
        img: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?q=80&w=400&auto=format&fit=crop",
      },
      {
        name: "Silver Belly Fish",
        price: 150,
        old: 180,
        img: "https://images.unsplash.com/photo-1534948216010-7606192513f2?q=80&w=400&auto=format&fit=crop",
      },
      {
        name: "Prawns Meat (Small)",
        price: 180,
        old: 220,
        img: "https://images.unsplash.com/photo-1599084993091-1cb5c0721cc6?q=80&w=400&auto=format&fit=crop",
      },
    ],
    BAKERY: [
      {
        name: "Pista Soan Papdi",
        price: 850,
        old: 880,
        img: "https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=400&auto=format&fit=crop",
      },
      {
        name: "KARACHI Halwa Box",
        price: 280,
        old: 290,
        img: "https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?q=80&w=400&auto=format&fit=crop",
      },
      {
        name: "KARACHI Fruit Cookies",
        price: 80,
        old: 120,
        img: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?q=80&w=400&auto=format&fit=crop",
      },
    ],
    BEVERAGES: [
      {
        name: "Thums Up Soft drink",
        price: 90,
        old: 150,
        img: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=400&auto=format&fit=crop",
      },
      {
        name: "Coca-Cola Can",
        price: 80,
        old: 100,
        img: "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?q=80&w=400&auto=format&fit=crop",
      },
      {
        name: "Fanta PET Bottle",
        price: 50,
        old: 120,
        img: "https://images.unsplash.com/photo-1624517452488-04869289c4ca?q=80&w=400&auto=format&fit=crop",
      },
    ],
  };

  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans relative">
      {/* --- STICKY HEADER START --- */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm transition-all duration-300">
        {/* Top Bar (Logo & Icons) */}
        <div
          className={`overflow-hidden transition-all duration-300 ease-in-out ${
            isScrolled ? "max-h-0 py-0 opacity-0" : "max-h-32 py-5 opacity-100"
          }`}
        >
          <div className="container mx-auto max-w-7xl px-6 flex justify-between items-center">
            <button className="bg-gray-100 p-3 rounded-full hover:bg-gray-200 transition">
              <User className="w-5 h-5 text-gray-700" />
            </button>

            <div className="text-center">
              <h1 className="text-3xl font-black tracking-tighter text-black uppercase">
                Grocery Mart
              </h1>
              <p className="text-[10px] text-gray-500 uppercase tracking-[0.2em] mt-1">
                Online Grocery Shopping
              </p>
            </div>

            <div className="flex items-center gap-6">
              <button className="hover:text-gray-600 transition">
                <Search className="w-6 h-6 text-black" strokeWidth={2.5} />
              </button>
              <button className="bg-red-50 p-3 rounded-full relative hover:bg-red-100 transition">
                <ShoppingBag
                  className="w-6 h-6 text-red-600"
                  strokeWidth={2.5}
                />
                <span className="absolute top-1 right-1 bg-red-600 border-2 border-white text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold">
                  0
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Navigation Bar */}
        <nav
          className={`transition-all duration-300 ${
            isScrolled
              ? "bg-white py-4 border-b border-gray-100"
              : "bg-[#2f4da1] py-4"
          }`}
        >
          <div className="container mx-auto max-w-7xl px-6 flex items-center justify-between md:justify-center relative">
            <button
              className="md:hidden bg-[#ed1b40] text-white p-2 rounded"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>

            <ul className="hidden md:flex gap-8 text-sm font-semibold tracking-wide items-center">
              <li
                onClick={() => setActiveTab("HOME")}
                className={`cursor-pointer transition-colors pb-1 ${
                  activeTab === "HOME"
                    ? "text-[#ed1b40] border-b-2 border-[#ed1b40]"
                    : isScrolled
                      ? "text-black hover:text-[#ed1b40]"
                      : "text-white hover:text-gray-300"
                }`}
              >
                HOME
              </li>

              <div
                className="relative"
                onMouseEnter={() => setIsProductsOpen(true)}
                onMouseLeave={() => setIsProductsOpen(false)}
              >
                <li
                  onClick={() => setActiveTab("PRODUCTS")}
                  className={`cursor-pointer flex items-center gap-1 transition-colors pb-1 ${
                    activeTab === "PRODUCTS" || isProductsOpen
                      ? "text-[#ed1b40] border-b-2 border-[#ed1b40]"
                      : isScrolled
                        ? "text-black hover:text-[#ed1b40]"
                        : "text-white hover:text-gray-300"
                  }`}
                >
                  PRODUCTS{" "}
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${isProductsOpen ? "rotate-180" : ""}`}
                  />
                </li>

                {/* Mega Menu Dropdown */}
                {isProductsOpen && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 pt-6 w-[850px] z-50">
                    <div className="bg-white shadow-2xl rounded-lg border border-gray-100 flex overflow-hidden text-left">
                      <div className="w-1/3 p-8 border-r border-gray-50">
                        <h3 className="text-xl font-semibold text-[#2f4da1] border-b border-gray-200 pb-2 mb-4">
                          Kitchen
                        </h3>
                        <ul className="space-y-4 text-sm font-medium text-gray-800">
                          <li>
                            <a
                              href="#"
                              className="hover:text-[#ed1b40] transition-colors"
                            >
                              Meat & Seafood
                            </a>
                          </li>
                          <li className="flex items-center gap-2">
                            <a
                              href="#"
                              className="hover:text-[#ed1b40] transition-colors"
                            >
                              Snack Foods
                            </a>
                            <span className="bg-[#ed1b40] text-white text-[10px] font-bold px-2 py-0.5 rounded-sm uppercase tracking-wider">
                              New
                            </span>
                          </li>
                          <li>
                            <a
                              href="#"
                              className="hover:text-[#ed1b40] transition-colors"
                            >
                              Oils, Vinegars
                            </a>
                          </li>
                          <li className="flex items-center gap-2">
                            <a
                              href="#"
                              className="hover:text-[#ed1b40] transition-colors"
                            >
                              Pasta & Noodles
                            </a>
                            <span className="bg-[#ed1b40] text-white text-[10px] font-bold px-2 py-0.5 rounded-sm uppercase tracking-wider">
                              New
                            </span>
                          </li>
                        </ul>
                      </div>
                      <div className="w-1/3 p-8 border-r border-gray-50">
                        <h3 className="text-xl font-semibold text-[#2f4da1] border-b border-gray-200 pb-2 mb-4">
                          Household
                        </h3>
                        <ul className="space-y-4 text-sm font-medium text-gray-800">
                          <li>
                            <a
                              href="#"
                              className="hover:text-[#ed1b40] transition-colors"
                            >
                              Detergents
                            </a>
                          </li>
                          <li>
                            <a
                              href="#"
                              className="hover:text-[#ed1b40] transition-colors"
                            >
                              Floor & Other Cleaners
                            </a>
                          </li>
                          <li className="flex items-center gap-2">
                            <a
                              href="#"
                              className="hover:text-[#ed1b40] transition-colors"
                            >
                              Pet Care
                            </a>
                            <span className="bg-[#ed1b40] text-white text-[10px] font-bold px-2 py-0.5 rounded-sm uppercase tracking-wider">
                              New
                            </span>
                          </li>
                          <li>
                            <a
                              href="#"
                              className="hover:text-[#ed1b40] transition-colors italic font-serif font-semibold"
                            >
                              Festive Decoratives
                            </a>
                          </li>
                        </ul>
                      </div>
                      <div className="w-1/3 bg-gray-50 p-6 flex flex-col items-center justify-center relative">
                        <div className="absolute top-6 left-0 right-0 text-center">
                          <span className="text-3xl font-bold text-gray-800">
                            30%
                          </span>
                          <span className="text-2xl font-bold text-[#ed1b40] italic ml-1">
                            Off/-
                          </span>
                        </div>
                        <img
                          src="https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=600&auto=format&fit=crop"
                          alt="Promo"
                          className="w-full h-48 object-cover mt-8 rounded-md mix-blend-multiply"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <li
                onClick={() => setActiveTab("ABOUT US")}
                className={`cursor-pointer transition-colors pb-1 ${
                  activeTab === "ABOUT US"
                    ? "text-[#ed1b40] border-b-2 border-[#ed1b40]"
                    : isScrolled
                      ? "text-black hover:text-[#ed1b40]"
                      : "text-white hover:text-gray-300"
                }`}
              >
                ABOUT US
              </li>

              <div
                className="relative"
                onMouseEnter={() => setIsPagesOpen(true)}
                onMouseLeave={() => setIsPagesOpen(false)}
              >
                <li
                  onClick={() => setActiveTab("PAGES")}
                  className={`cursor-pointer flex items-center gap-1 transition-colors pb-1 ${
                    activeTab === "PAGES" || isPagesOpen
                      ? "text-[#ed1b40] border-b-2 border-[#ed1b40]"
                      : isScrolled
                        ? "text-black hover:text-[#ed1b40]"
                        : "text-white hover:text-gray-300"
                  }`}
                >
                  PAGES{" "}
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${isPagesOpen ? "rotate-180" : ""}`}
                  />
                </li>

                {isPagesOpen && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 w-48 z-50">
                    <div className="bg-white shadow-xl rounded-sm border border-gray-100 py-2">
                      <ul className="flex flex-col">
                        {[
                          "Blog Posts",
                          "Blog Single",
                          "Single",
                          "Faq's",
                          "Shortcodes",
                        ].map((item) => (
                          <li key={item}>
                            <a
                              href="#"
                              className="block px-6 py-2.5 text-sm font-semibold text-gray-800 hover:text-[#ed1b40] transition-colors"
                            >
                              {item}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>

              <li
                onClick={() => setActiveTab("CONTACT US")}
                className={`cursor-pointer transition-colors pb-1 ${
                  activeTab === "CONTACT US"
                    ? "text-[#ed1b40] border-b-2 border-[#ed1b40]"
                    : isScrolled
                      ? "text-black hover:text-[#ed1b40]"
                      : "text-white hover:text-gray-300"
                }`}
              >
                CONTACT US
              </li>
            </ul>

            <button
              className={`md:absolute md:right-6 transition-colors ${isScrolled ? "text-black hover:text-gray-600" : "text-white hover:text-gray-300"}`}
            >
              <Moon className="w-5 h-5" />
            </button>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-lg">
              <ul className="flex flex-col text-sm font-semibold text-gray-800">
                <li
                  className={`px-6 py-4 border-b cursor-pointer ${activeTab === "HOME" ? "text-[#ed1b40]" : "hover:text-[#ed1b40]"}`}
                  onClick={() => {
                    setActiveTab("HOME");
                    setIsMobileMenuOpen(false);
                  }}
                >
                  HOME
                </li>
                <li className="px-6 py-4 border-b hover:text-[#ed1b40] cursor-pointer flex justify-between items-center">
                  PRODUCTS <ChevronDown className="w-4 h-4" />
                </li>
                <li
                  className={`px-6 py-4 border-b cursor-pointer ${activeTab === "ABOUT US" ? "text-[#ed1b40]" : "hover:text-[#ed1b40]"}`}
                  onClick={() => {
                    setActiveTab("ABOUT US");
                    setIsMobileMenuOpen(false);
                  }}
                >
                  ABOUT US
                </li>
                <li className="px-6 py-4 border-b hover:text-[#ed1b40] cursor-pointer flex justify-between items-center">
                  PAGES <ChevronDown className="w-4 h-4" />
                </li>
                <li
                  className={`px-6 py-4 cursor-pointer ${activeTab === "CONTACT US" ? "text-[#ed1b40]" : "hover:text-[#ed1b40]"}`}
                  onClick={() => {
                    setActiveTab("CONTACT US");
                    setIsMobileMenuOpen(false);
                  }}
                >
                  CONTACT US
                </li>
              </ul>
            </div>
          )}
        </nav>
      </header>
      {/* --- STICKY HEADER END --- */}

      <div className="h-[140px]"></div>

      {/* --- HERO SECTION --- */}
      <section className="relative w-full h-[500px] md:h-[600px] overflow-hidden bg-gray-900 flex items-center">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=2500&auto=format&fit=crop"
            alt="Supermarket Aisle"
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-black/30"></div>
        </div>

        <div
          className="absolute bottom-0 left-0 right-0 h-1/2 bg-[#2f4da1] z-10"
          style={{
            clipPath: "polygon(0 100%, 100% 100%, 100% 30%, 0 100%)",
            transform: "scaleY(1.2)",
            transformOrigin: "bottom",
          }}
        ></div>

        <div className="relative z-20 container mx-auto max-w-7xl px-6 w-full pt-10 md:pt-0">
          <div className="w-full md:w-1/2 text-center md:text-left">
            <p className="text-white text-xs md:text-sm font-bold tracking-widest uppercase mb-4">
              Start Your Daily Online Shopping!
            </p>
            <h2 className="text-4xl md:text-6xl font-extrabold text-white leading-[1.1] mb-8 tracking-tight">
              Stay home & we will <br className="hidden md:block" /> deliver
              your daily need's
            </h2>
            <button className="bg-[#ed1b40] hover:bg-red-700 text-white px-8 py-3.5 rounded-md font-bold text-lg transition-colors shadow-lg shadow-red-500/30">
              Shop Now
            </button>
          </div>
        </div>

        <div className="hidden md:block absolute right-0 bottom-0 w-[55%] z-20 pointer-events-none">
          <img
            src="https://demo.w3layouts.com/demos_new/template_demo/06-10-2021/grocery-mart-liberty-demo_Free/794674028/web/images/banner-img.png"
            alt="Groceries Basket"
            className="w-full h-auto object-contain max-h-[550px]"
          />
        </div>
      </section>

      {/* --- CATEGORY & FEATURED PRODUCTS --- */}
      <section className="container mx-auto max-w-6xl py-16 px-4 grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
        <div className="relative group cursor-pointer h-[400px] lg:h-[550px] rounded-xl overflow-hidden shadow-lg">
          <img
            src="https://images.unsplash.com/photo-1579113800032-c38bd7635818?q=80&w=800&auto=format&fit=crop"
            alt="Vegetable Stand"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/10 flex items-center justify-center group-hover:bg-black/20 transition">
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-xl">
              <Play className="w-8 h-8 text-black ml-1" fill="currentColor" />
            </div>
          </div>
        </div>

        <div>
          <div className="flex flex-wrap gap-4 mb-8">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategoryTab(category)}
                className={`px-6 py-3 rounded-md font-bold text-sm tracking-wide transition-all duration-300 ${
                  activeCategoryTab === category
                    ? "bg-[#ed1b40] text-white shadow-md shadow-red-500/30"
                    : "bg-transparent text-gray-800 hover:text-[#ed1b40]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {categoryProducts[activeCategoryTab].map((item, i) => (
              <div
                key={i}
                className="text-center group flex flex-col h-full bg-gray-50 rounded-xl p-4"
              >
                <div className="bg-white p-4 rounded-lg mb-4 h-48 flex items-center justify-center border border-gray-100">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="max-h-full max-w-full object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-110"
                  />
                </div>
                <h4 className="text-[#ed1b40] text-base font-bold mb-2 flex-1">
                  {item.name}
                </h4>
                <div className="text-sm mb-4">
                  <span className="text-gray-400 line-through mr-2">
                    ${item.old}
                  </span>
                  <span className="font-extrabold text-gray-900 text-lg">
                    ${item.price}
                  </span>
                </div>
                <button className="border border-gray-300 bg-white rounded-md px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-100 hover:text-black transition-colors w-full mt-auto">
                  Add To Cart
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- PROMO SECTION --- */}
      <section className="container mx-auto max-w-6xl px-4 py-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gray-50 rounded-xl overflow-hidden flex relative h-64">
          <div className="p-8 flex flex-col justify-center w-1/2 z-10">
            <p className="text-sm text-gray-500 font-medium mb-1">
              Free Delivery
            </p>
            <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
              <span className="text-red-500">20%</span> Cashback
            </h3>
            <button className="text-red-500 text-sm font-bold flex items-center gap-2 hover:gap-3 transition-all w-max">
              SHOP NOW <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="absolute right-0 top-0 w-1/2 h-full">
            <img
              src="https://images.unsplash.com/photo-1583258292688-d0213dc5a3a8?q=80&w=600&auto=format&fit=crop"
              alt="Woman with groceries"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>

        <div className="relative rounded-xl overflow-hidden h-64">
          <img
            src="https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?q=80&w=800&auto=format&fit=crop"
            alt="Meat Counter"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
            <span className="bg-white text-gray-800 font-bold px-4 py-2 rounded shadow-lg text-sm tracking-wider">
              ORGANIC FOODS
            </span>
          </div>
        </div>
      </section>

      {/* --- SPECIAL DEALS --- */}
      <section className="container mx-auto max-w-6xl py-16 px-4">
        <div className="flex items-center justify-center gap-4 mb-10">
          <div className="h-[1px] bg-gray-200 flex-1 max-w-[100px]"></div>
          <h2 className="text-2xl font-bold text-gray-800">Special Deals</h2>
          <div className="h-[1px] bg-gray-200 flex-1 max-w-[100px]"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex flex-col gap-6">
            <div className="relative rounded-xl overflow-hidden h-48 md:h-64 group">
              <img
                src="https://images.unsplash.com/photo-1610832958506-aa56368176cf?q=80&w=800&auto=format&fit=crop"
                alt="Fruits"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/40 flex flex-col justify-center items-center text-white text-center p-4">
                <p className="text-sm font-semibold mb-1">WE OFFER</p>
                <h3 className="text-2xl font-bold">BEST PRODUCTS</h3>
              </div>
              <div className="absolute top-4 right-4 bg-[#4f46e5] text-white w-12 h-12 rounded-full flex flex-col items-center justify-center text-xs leading-none font-bold">
                <span>30%</span>
                <span>Off</span>
              </div>
            </div>
            <div className="relative rounded-xl overflow-hidden h-48 md:h-64 group">
              <img
                src="https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=800&auto=format&fit=crop"
                alt="Veggies"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/40 flex flex-col justify-center items-center text-white text-center p-4">
                <p className="text-sm font-semibold mb-1">BEST STORE</p>
                <h3 className="text-2xl font-bold">FOR GROCERIES</h3>
              </div>
            </div>
          </div>

          <div className="relative rounded-xl overflow-hidden h-[416px] md:h-[544px] group">
            <img
              src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=800&auto=format&fit=crop"
              alt="Shopping"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-black/30 flex flex-col justify-center items-center text-white text-center p-4">
              <p className="text-sm font-semibold mb-1">BIG DEALS</p>
              <h3 className="text-3xl font-bold mb-2">SAVE UP</h3>
              <p className="text-xl font-bold">TO</p>
              <h3 className="text-4xl font-bold text-red-500 mt-2">30%</h3>
            </div>
          </div>
        </div>
      </section>

      {/* --- TOP PRODUCTS --- */}
      <section className="container mx-auto max-w-6xl py-16 px-4">
        <div className="flex items-center justify-center gap-4 mb-10">
          <div className="h-[1px] bg-gray-200 flex-1 max-w-[100px]"></div>
          <h2 className="text-2xl font-bold text-gray-800">Top Products</h2>
          <div className="h-[1px] bg-gray-200 flex-1 max-w-[100px]"></div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {[
            {
              name: "ProV Pistachios",
              price: 500,
              old: 600,
              img: "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?q=80&w=400&auto=format&fit=crop",
            },
            {
              name: "Himalayan Cashews",
              price: 370,
              old: 450,
              img: "https://images.unsplash.com/photo-1563636619-e9143da7973b?q=80&w=400&auto=format&fit=crop",
            },
            {
              name: "Kernels Walnuts",
              price: 100,
              old: 150,
              img: "https://images.unsplash.com/photo-1600188920785-12e96b303fa2?q=80&w=400&auto=format&fit=crop",
            },
            {
              name: "Himalayan Almonds",
              price: 250,
              old: 300,
              img: "https://images.unsplash.com/photo-1508061253366-f7da158b6d46?q=80&w=400&auto=format&fit=crop",
            },
            {
              name: "Yellow Arhar Dal",
              price: 30,
              old: 40,
              img: "https://images.unsplash.com/photo-1596797038530-2c107229654b?q=80&w=400&auto=format&fit=crop",
            },
            {
              name: "Tata Sampann Poha",
              price: 170,
              old: 200,
              img: "https://images.unsplash.com/photo-1586201375761-83865001e31c?q=80&w=400&auto=format&fit=crop",
            },
            {
              name: "Lay's Onion Chips",
              price: 10,
              old: 15,
              img: "https://images.unsplash.com/photo-1566478989037-e924e94932b9?q=80&w=400&auto=format&fit=crop",
            },
            {
              name: "Cadbury Dairy Milk",
              price: 200,
              old: 250,
              img: "https://images.unsplash.com/photo-1549007994-cb92caebd54b?q=80&w=400&auto=format&fit=crop",
            },
          ].map((item, i) => (
            <div key={i} className="text-center group flex flex-col h-full">
              <div className="bg-gray-50 p-4 md:p-6 rounded-lg mb-4 h-40 md:h-48 flex items-center justify-center">
                <img
                  src={item.img}
                  alt={item.name}
                  className="max-h-full max-w-full object-contain mix-blend-multiply transition-transform group-hover:scale-105"
                />
              </div>
              <h4 className="text-red-500 text-sm font-semibold mb-1 flex-1">
                {item.name}
              </h4>
              <div className="text-sm mb-3">
                <span className="text-gray-400 line-through mr-2">
                  ${item.old}
                </span>
                <span className="font-bold text-gray-800">${item.price}</span>
              </div>
              <button className="border border-gray-300 rounded px-4 py-2 text-xs font-semibold hover:bg-gray-100 transition w-full mt-auto">
                Add To Cart
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* --- TOP BRANDS SECTION --- */}
      <section className="bg-white py-16 overflow-hidden">
        <div className="container mx-auto max-w-6xl px-4">
          {/* Custom Heading Matching Screenshot */}
          <div className="flex items-center justify-center mb-16 relative">
            {/* Red Horizontal Line */}
            <div className="w-20 md:w-32 h-[1.5px] bg-[#ed1b40] mr-4 md:mr-8"></div>

            {/* Text with Diagonal Slash Intersecting */}
            <div className="relative inline-block">
              <h2 className="text-3xl md:text-5xl font-semibold text-black tracking-tight">
                Top Brands
              </h2>
              {/* Black Diagonal Line positioned precisely */}
              <div className="absolute top-1/2 left-[62%] md:left-[64%] w-[1.5px] md:w-[2px] h-[70px] md:h-[110px] bg-black transform -translate-y-1/2 rotate-[50deg] z-20 pointer-events-none"></div>
            </div>
          </div>

          {/* Carousel Container */}
          <div
            className="flex items-center justify-between gap-4 md:gap-8"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            {/* Left Arrow */}
            <button
              onClick={handlePrevBrand}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors z-10 flex-shrink-0"
            >
              <ChevronLeft className="w-8 h-8 text-gray-700" />
            </button>

            {/* Sliding Track */}
            <div className="flex-1 overflow-hidden relative">
              <div
                className={`flex items-center ${isTransitioning ? "transition-transform duration-500 ease-in-out" : ""}`}
                style={{
                  transform: `translateX(-${brandIndex * 25}%)`,
                }}
              >
                {/* Render duplicated array to allow seamless looping */}
                {[...brands, ...brands].map((brand, index) => (
                  <div
                    key={index}
                    className="w-1/2 md:w-1/4 flex-shrink-0 flex items-center justify-center px-4"
                  >
                    <div className="w-full h-24 md:h-32 flex items-center justify-center relative group">
                      <img
                        src={brand.src}
                        alt={brand.name}
                        className="max-w-full max-h-full object-contain grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
                        // Fallback for missing images
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                          e.currentTarget.nextElementSibling?.classList.remove(
                            "hidden",
                          );
                        }}
                      />
                      {/* Placeholder if image is missing */}
                      <div className="hidden absolute inset-0 flex items-center justify-center bg-gray-50 border border-gray-200 rounded-lg text-gray-500 font-bold text-sm text-center p-2 shadow-sm">
                        {brand.name}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Arrow */}
            <button
              onClick={handleNextBrand}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors z-10 flex-shrink-0"
            >
              <ChevronRight className="w-8 h-8 text-gray-700" />
            </button>
          </div>
        </div>
      </section>

      {/* --- 100% PIXEL-PERFECT NEWSLETTER SECTION --- */}
      <section className="bg-[#2f4da1] py-16 md:py-20 px-6 md:px-12">
        <div className="container mx-auto max-w-6xl flex flex-col md:flex-row items-center justify-between gap-10 md:gap-16">
          {/* Left Text */}
          <div className="text-white md:w-1/2 text-center md:text-left">
            <h2 className="text-[36px] md:text-[46px] font-bold mb-2 tracking-tight leading-none">
              Newsletter
            </h2>
            <p className="text-[#a2b2d6] text-[15px] md:text-base font-medium">
              Excepteur sint occaecat cupidatat non proident, sunt.
            </p>
          </div>

          {/* Right Form */}
          <div className="w-full md:w-1/2 flex justify-center md:justify-end">
            <div className="relative w-full max-w-[650px] flex rounded-full bg-white overflow-hidden shadow-sm h-[58px]">
              <input
                type="email"
                placeholder="Email"
                className="w-full h-full pl-8 pr-4 text-gray-600 placeholder-gray-500 bg-transparent focus:outline-none text-base"
              />
              <button className="bg-[#ed1b40] hover:bg-red-600 text-white w-[70px] md:w-[85px] h-full flex items-center justify-center transition-colors flex-shrink-0">
                <Send className="w-5 h-5 -ml-1 mt-1" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* --- UPDATED FOOTER SECTION --- */}
      <footer className="bg-white pt-20 pb-8">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            {/* Contact */}
            <div>
              <h3 className="font-bold text-xl text-black mb-8 relative inline-block pb-2">
                CONTACT
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#2f4da1]"></span>
              </h3>
              <ul className="space-y-6 text-sm text-gray-800">
                <li className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#eff3ff] flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 text-[#2f4da1]" />
                  </div>
                  <span>London, 235 Terry, 10001</span>
                </li>
                <li className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#eff3ff] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-[#2f4da1]" />
                  </div>
                  <span>info@example.com</span>
                </li>
                <li className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#eff3ff] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4 text-[#2f4da1]" />
                  </div>
                  <span>+44-000-888-999</span>
                </li>
              </ul>
            </div>

            {/* Information */}
            <div>
              <h3 className="font-bold text-xl text-black mb-8 relative inline-block pb-2">
                INFORMATION
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#2f4da1]"></span>
              </h3>
              <ul className="space-y-4 text-[15px] text-gray-800">
                {[
                  "About Us",
                  "Contact Us",
                  "Shortcodes",
                  "FAQ's",
                  "Special Products",
                ].map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="flex items-center gap-3 hover:text-[#2f4da1] transition-colors"
                    >
                      <ChevronRight className="w-4 h-4 text-gray-400" /> {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Category */}
            <div>
              <h3 className="font-bold text-xl text-black mb-8 relative inline-block pb-2">
                CATEGORY
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#2f4da1]"></span>
              </h3>
              <ul className="space-y-4 text-[15px] text-gray-800">
                {[
                  "Fruits & Vegetables",
                  "Meats & Seafood",
                  "Bakery & Pastry",
                  "Beverages",
                  "Breakfast & Dairy",
                ].map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="flex items-center gap-3 hover:text-[#2f4da1] transition-colors"
                    >
                      <ChevronRight className="w-4 h-4 text-gray-400" /> {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Profile */}
            <div>
              <h3 className="font-bold text-xl text-black mb-8 relative inline-block pb-2">
                PROFILE
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#2f4da1]"></span>
              </h3>
              <ul className="space-y-4 text-[15px] text-gray-800 mb-8">
                <li>
                  <a
                    href="#"
                    className="flex items-center gap-3 hover:text-[#2f4da1] transition-colors"
                  >
                    <ChevronRight className="w-4 h-4 text-gray-400" /> Home
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="flex items-center gap-3 hover:text-[#2f4da1] transition-colors"
                  >
                    <ChevronRight className="w-4 h-4 text-gray-400" /> Today's
                    Deals
                  </a>
                </li>
              </ul>

              <h3 className="font-bold text-lg text-[#2f4da1] mb-4">
                Follow Us
              </h3>
              <div className="flex gap-3">
                <a
                  href="#"
                  className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-800 hover:bg-[#2f4da1] hover:text-white transition-colors"
                >
                  <FacebookIcon className="w-4 h-4" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-800 hover:bg-[#2f4da1] hover:text-white transition-colors"
                >
                  <TwitterIcon className="w-4 h-4" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-800 hover:bg-[#2f4da1] hover:text-white transition-colors"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-800 hover:bg-[#2f4da1] hover:text-white transition-colors"
                >
                  <InstagramIcon className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-8 text-center text-sm text-gray-600">
            © 2021 Grocery Mart. All rights reserved. Design by W3Layouts
          </div>
        </div>
      </footer>

      {/* Scroll to Top */}
      <button className="fixed bottom-8 right-8 bg-[#ed1b40] hover:bg-red-700 text-white w-12 h-12 flex items-center justify-center rounded-full shadow-lg shadow-red-500/40 transition-transform hover:-translate-y-1 z-50">
        <ArrowUp className="w-5 h-5" />
      </button>
    </div>
  );
}
