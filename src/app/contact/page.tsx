"use client";

import Link from "next/link";

// FontAwesome inline SVG icons
const UserIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const MagnifyingGlassIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.3-4.3" />
  </svg>
);

const BasketShoppingIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M4 3h14a2 2 0 0 1 2 2v12l-1.5-6.5L19 8h-6L16 5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v12a2 2 0 0 0 2 2z" />
    <path d="M9 11v2a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-2z" />
  </svg>
);

const ChevronDownIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

const MoonIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79" />
  </svg>
);

const LocationDotIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <circle cx="12" cy="8" r="3" />
    <path d="M19.21 8.29c-0.48-1.42-1.8-2.29-3.27-2.29a6.003 6.003 0 0 0-6 6 6 6 0 0 0-6-6c0-1.47-1.32-2.87-3.23-2.29" />
  </svg>
);

const PhoneIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 0 7h.11a2 2 0 0 1 2 1.72 19.79 19.79 0 0 1 8.63 3.07 19.5 19.5 0 0 1 6 6 19.79 19.79 0 0 1 3.07 8.67A2 2 0 0 1 20 16.92z" />
  </svg>
);

const EnvelopeIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 12-2 6-2-6" />
  </svg>
);

const TwitterIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

const FacebookFIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const LinkedinInIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const GithubIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-4.77 0-0.84-.23-1.56-.54-2.24 0.72-0.22 0.94-0.97 0.52-1.73l-0.42-0.72a2.58 2.58 0 0 0-1.13-1.78c-1.17-1.95-3.07-3.05-5.27-3.05a6.76 6.76 0 0 0-3.21 0.9c-1.72-0.89-3.83-1.39-6.16-1.07a11.4 11.4 0 0 0-6.48 2.14c-0.37-0.17-0.8-0.53-1.16-0.95a3 3 0 0 0 0-1.21c0-1.41 0.96-2.63 2.4-3.07 1.29-0.37 2.65-0.6 4.06-0.6a10.2 10.2 0 0 1 3.52 0c1.41 0 2.76 0.23 4.06 0.6 1.44 0.44 2.4 1.66 2.4 3.07 0 0.41-0.12 0.81-0.35 1.18a10 10 0 0 0 1.52 2.22c0.08 0.27 0.14 0.55 0.14 0.84v4.61a10 10 0 0 1-1.01 2.5c-2.32 0.81-4.81 0.81-7.13 0a10 10 0 0 1 1.32-3.42c0-1.27 0.24-2.52 0.7-3.67 1.38-0.92 2.9-0.54 3.73 0.8 0.69 1.14 0.56 2.59-0.19 3.43l-0.42 0.72c-0.35 0.6-0.22 1.44 0.39 1.87a12.6 12.6 0 0 0 2.12 1.42c1.11 0.84 2.53 1.27 4.04 1.27a12.4 12.4 0 0 0 3.3-0.75c1.21-0.42 2.34-1.24 3.24-2.41" />
  </svg>
);

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const PaperPlaneIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M22 2l-7 13.4 8 12.8c0.57 0.92-1.82 1.92-1.13 0l-2.24-2.84-4.9-1.44 6.6-12.2c0.79-1.46 0.21-3.35-1.39-3.35H6.34c-1.6 0-2.18 1.89-1.4 3.35L2 17l2.14 3.43c0.29 0.47 0.67 0.72 1.13 0l7-13.4c0.57-0.92 1.82-1.92 1.13 0l-0.66 1.06c-0.17 0.27-0.59 0.39-0.9 0.39h-2c-0.3 0-0.72-0.12-0.9-0.39L2.31 14c-0.71-1.14-0.08-2.95 1.04-3.63l4.9-1.44-6.6-12.2c-0.79-1.46 0.21-3.35 1.39-3.35h12.3c1.2 0 2.18 1.89 1.4 3.35z" />
  </svg>
);

const ArrowUpIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <polyline points="18 6 12 2 6 6" />
    <line x1="12" x2="12" y1="2" y2="22" />
  </svg>
);

const ChevronRightIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="m5 12 7 7-7 7" />
  </svg>
);

const ArrowUpRightFromSquareIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M18 13v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v3a2 2 0 0 1-1 1.73l-7 4a2 2 0 0 0 0 3.46L21 21a2 2 0 0 0 2-2v-5a2 2 0 0 0-2-2z" />
    <path d="M22 2L11 13" />
  </svg>
);

const DiamondTurnRightIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <polyline points="8 3 21 3 8 21 8 3" />
    <polyline points="3 16 16 16 16 8" />
  </svg>
);

export default function ContactPage() {
  return (
    <div className="font-sans text-gray-700 bg-white antialiased flex flex-col min-h-screen">
      {/* ===================== TopBar ===================== */}
      <header className="w-full bg-white border-b border-gray-100 py-4 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="w-1/4 flex items-center justify-start">
            <button
              aria-label="User Account"
              className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-800 hover:bg-gray-200 transition"
              type="button"
            >
              <UserIcon className="w-4 h-4 text-sm" />
            </button>
          </div>
          <div className="w-2/4 text-center">
            <a href="#" className="inline-block">
              <h1 className="font-heading font-bold text-2xl md:text-3xl text-gray-900 tracking-tight leading-tight">
                Grocery Mart
              </h1>
              <p className="text-[10px] sm:text-xs tracking-[0.25em] text-gray-500 font-semibold uppercase mt-0.5">
                ONLINE GROCERY SHOPPING
              </p>
            </a>
          </div>
          <div className="w-1/4 flex items-center justify-end space-x-4">
            <button
              aria-label="Search"
              className="text-gray-800 hover:text-brand-red transition"
              type="button"
            >
              <MagnifyingGlassIcon className="w-5 h-5 text-base" />
            </button>
            <button
              aria-label="Shopping Cart"
              className="w-9 h-9 rounded-full bg-brand-red flex items-center justify-center text-white shadow-sm hover:bg-[#cc143f] transition"
              type="button"
            >
              <BasketShoppingIcon className="w-4 h-4 text-sm" />
            </button>
          </div>
        </div>
      </header>

      {/* ===================== MainNav ===================== */}
      <nav className="bg-[#1b347e] sticky top-0 z-50 text-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex items-center justify-between h-14">
          <div className="flex-1 flex justify-center items-center space-x-7 text-xs font-semibold tracking-wider uppercase">
            <Link
              href="/"
              className="hover:text-blue-200 transition py-4"
            >
              HOME
            </Link>
            <div
              className="relative group cursor-pointer py-4 flex items-center space-x-1 hover:text-blue-200 transition"
            >
              <span>PRODUCTS</span>
              <ChevronDownIcon className="w-3 h-3 text-[10px]" />
            </div>
            <Link
              href="/about"
              className="hover:text-blue-200 transition py-4"
            >
              ABOUT US
            </Link>
            <div
              className="relative group cursor-pointer py-4 flex items-center space-x-1 hover:text-blue-200 transition"
            >
              <span>PAGES</span>
              <ChevronDownIcon className="w-3 h-3 text-[10px]" />
            </div>
            <a
              href="#"
              className="border-b-2 border-white pb-0.5 text-white transition py-4"
            >
              CONTACT US
            </a>
          </div>
          <div className="flex items-center">
            <button
              aria-label="Toggle Dark Mode"
              className="text-white hover:text-blue-200 transition p-1"
              type="button"
            >
              <MoonIcon className="w-5 h-5" />
            </button>
          </div>
        </div>
      </nav>

      {/* ===================== HeroBanner ===================== */}
      <section className="relative w-full h-[280px] sm:h-[340px] md:h-[400px] overflow-hidden bg-[#1b347e]">
        <div
          className="absolute inset-0 w-full h-full bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCjUtgjrCsA_d370IdocQIr5f8NAyBfv4hQ65Zz9pF5yrHKNIRC208-CKEn-qmFmbHmFuA0RddBaZLL-Fwddgkx2EsN2b0ehPadsDGibUW4vl41i3rEWSyDsNWzb5234yLAQqv1zvxApZXKOfjCYTD6SrfAzLXbEEFAj9jsSOZ6O-Tnmd6J-B717xsms6Nb6PPfcoHjINu1_vAMLiVfVYsi8eB7U2K-hbCRt5lrt-pY')",
            filter: "brightness(0.85) contrast(1.05)",
          }}
        />
        <div className="absolute inset-0 bg-[#142a6b] opacity-30" />
        <svg
          className="absolute inset-0 w-full h-full preserve-3d"
          viewBox="0 0 1440 400"
          preserveAspectRatio="none"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <polygon points="0,0 560,0 390,400 0,400" fill="#1d3999" opacity="0.95" />
          <polygon points="1050,0 1440,0 1440,400 880,400" fill="#1d3999" opacity="0.95" />
        </svg>
        <div className="relative z-10 max-w-7xl mx-auto h-full px-6 sm:px-12 md:px-16 flex items-center justify-start">
          <div className="max-w-md">
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl text-white tracking-wider uppercase drop-shadow-sm leading-tight">
              CONTACT US
            </h2>
          </div>
        </div>
      </section>

      {/* ===================== Breadcrumb ===================== */}
      <section aria-label="Breadcrumb" className="bg-white py-6 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 text-center text-sm font-medium">
          <Link href="#" className="text-[#1d3999] hover:underline">
            Home
          </Link>
          <span className="mx-3 text-gray-400">/</span>
          <span className="text-gray-500">Contact Us</span>
        </div>
      </section>

      {/* ===================== ContactSection ===================== */}
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-8 py-16 sm:py-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h3 className="text-2xl sm:text-3xl font-heading font-bold text-gray-900 mb-4">
                Contact Info
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                We enjoy discussing new projects and design challenges. Please share as much info, as possible so we can get the most out of our first catch-up.
              </p>
            </div>
            <div className="space-y-4 pt-2">
              <div className="flex items-start space-x-3 text-sm text-gray-700">
                <span className="text-brand-red text-base mt-0.5 flex-shrink-0">
                  <LocationDotIcon className="w-5 h-5" />
                </span>
                <span>10001, 5th Avenue, 12202 street, USA.</span>
              </div>
              <div className="flex items-center space-x-3 text-sm text-gray-700">
                <span className="text-brand-red text-base flex-shrink-0">
                  <PhoneIcon className="w-5 h-5" />
                </span>
                <a
                  href="tel:+1211127368"
                  className="hover:text-brand-red transition"
                >
                  +1(21) 112 7368
                </a>
              </div>
              <div className="flex items-center space-x-3 text-sm text-gray-700">
                <span className="text-brand-red text-base flex-shrink-0">
                  <EnvelopeIcon className="w-5 h-5" />
                </span>
                <a
                  href="mailto:example@mail.com"
                  className="hover:text-brand-red transition"
                >
                  example@mail.com
                </a>
              </div>
            </div>
            <div className="pt-4">
              <h4 className="font-heading font-bold text-gray-900 text-base mb-3">
                Follow Us
              </h4>
              <div className="flex items-center space-x-4 text-gray-700">
                <a
                  aria-label="Twitter"
                  className="hover:text-brand-red transition"
                  href="#"
                >
                  <TwitterIcon className="w-5 h-5 text-lg" />
                </a>
                <a
                  aria-label="Facebook"
                  className="hover:text-brand-red transition"
                  href="#"
                >
                  <FacebookFIcon className="w-5 h-5 text-lg" />
                </a>
                <a
                  aria-label="LinkedIn"
                  className="hover:text-brand-red transition"
                  href="#"
                >
                  <LinkedinInIcon className="w-5 h-5 text-lg" />
                </a>
                <a
                  aria-label="GitHub"
                  className="hover:text-brand-red transition"
                  href="#"
                >
                  <GithubIcon className="w-5 h-5 text-lg" />
                </a>
                <a
                  aria-label="Instagram"
                  className="hover:text-brand-red transition"
                  href="#"
                >
                  <InstagramIcon className="w-5 h-5 text-lg" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div>
                <input
                  name="name"
                  placeholder="Your Name*"
                  required
                  type="text"
                  className="w-full bg-[#f8f9fa] border border-gray-200 rounded-md px-4 py-3.5 text-sm text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-brand-navy focus:border-brand-navy"
                />
              </div>
              <div>
                <input
                  name="email"
                  placeholder="Your Email*"
                  required
                  type="email"
                  className="w-full bg-[#f8f9fa] border border-gray-200 rounded-md px-4 py-3.5 text-sm text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-brand-navy focus:border-brand-navy"
                />
              </div>
              <div>
                <input
                  name="subject"
                  placeholder="Subject*"
                  required
                  type="text"
                  className="w-full bg-[#f8f9fa] border border-gray-200 rounded-md px-4 py-3.5 text-sm text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-brand-navy focus:border-brand-navy"
                />
              </div>
              <div>
                <input
                  name="website"
                  placeholder="Website URL*"
                  type="url"
                  className="w-full bg-[#f8f9fa] border border-gray-200 rounded-md px-4 py-3.5 text-sm text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-brand-navy focus:border-brand-navy"
                />
              </div>
              <div>
                <textarea
                  name="message"
                  placeholder="Type your message here*"
                  required
                  rows={5}
                  className="w-full bg-[#f8f9fa] border border-gray-200 rounded-md px-4 py-3.5 text-sm text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-brand-navy focus:border-brand-navy resize-none"
                />
              </div>
              <div>
                <button
                  type="submit"
                  className="bg-brand-red hover:bg-[#cc143f] text-white font-medium text-sm px-7 py-3 rounded-md transition duration-200 shadow-sm"
                >
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>

      {/* ===================== GoogleMapsSection ===================== */}
      <section
        aria-label="Interactive Map"
        className="relative w-full h-[380px] sm:h-[450px] bg-emerald-50 border-t border-b border-gray-200 overflow-hidden"
      >
        <iframe
          allowFullScreen
          className="w-full h-full border-0 filter saturate-150 contrast-95 opacity-90"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d158858.4734005953!2d-0.24168153406307374!3d51.5285582416972!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47d8a00baf21de75%3A0x52963a5addd52a99!2sLondon%2C%20UK!5e0!3m2!1sen!2sus!4v1655000000000!5m2!1sen!2sus"
          title="Google Maps London"
        />
        <div className="absolute top-4 left-4 z-10 bg-white rounded shadow-md p-3 max-w-xs border border-gray-200 text-xs sm:text-sm">
          <div className="font-bold text-gray-800 text-sm">London</div>
          <div className="text-gray-500 text-xs mb-2">London, UK</div>
          <div className="flex items-center space-x-2">
            <a
              className="inline-flex items-center px-2.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded text-xs font-medium space-x-1"
              href="https://maps.google.com/?q=London,+UK"
              rel="noopener noreferrer"
              target="_blank"
            >
              <ArrowUpRightFromSquareIcon className="w-3 h-3 text-[10px]" />
              <span>Open in Maps</span>
            </a>
            <a
              className="p-1.5 text-blue-600 hover:text-blue-800"
              href="https://maps.google.com/?daddr=London,+UK"
              rel="noopener noreferrer"
              target="_blank"
              title="Directions"
            >
              <DiamondTurnRightIcon className="w-5 h-5 text-base" />
            </a>
          </div>
        </div>
      </section>

      {/* ===================== NewsletterSection ===================== */}
      <section className="bg-[#1b347e] py-10 px-4 sm:px-8 text-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h3 className="font-heading font-bold text-2xl sm:text-3xl text-white mb-1">
              Newsletter
            </h3>
            <p className="text-blue-200 text-xs sm:text-sm">
              Excepteur sint occaecat cupidatat non proident, sunt.
            </p>
          </div>
          <div className="w-full md:w-auto flex-1 max-w-md">
            <form
              className="flex items-center bg-white rounded-full p-1 pl-5 shadow"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                placeholder="Email"
                required
                type="email"
                className="w-full bg-transparent text-gray-800 text-sm placeholder-gray-400 border-0 focus:ring-0 focus:outline-none"
              />
              <button
                aria-label="Subscribe"
                className="bg-brand-red hover:bg-[#cc143f] text-white w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 transition ml-2"
                type="submit"
              >
                <PaperPlaneIcon className="w-4 h-4 text-sm" />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* ===================== MainFooter ===================== */}
      <footer className="bg-white text-gray-600 pt-16 pb-12 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            <div>
              <h4 className="font-heading font-bold text-gray-900 text-base uppercase tracking-wider mb-5 pb-1 border-b-2 border-[#1b347e] inline-block">
                CONTACT
              </h4>
              <ul className="space-y-4 text-xs sm:text-sm">
                <li className="flex items-center space-x-3">
                  <span className="w-7 h-7 rounded-full bg-blue-100 text-[#1b347e] flex items-center justify-center flex-shrink-0">
                    <LocationDotIcon className="w-3 h-3 text-xs" />
                  </span>
                  <span>London, 235 Terry, 10001</span>
                </li>
                <li className="flex items-center space-x-3">
                  <span className="w-7 h-7 rounded-full bg-blue-100 text-[#1b347e] flex items-center justify-center flex-shrink-0">
                    <EnvelopeIcon className="w-3 h-3 text-xs" />
                  </span>
                  <a
                    href="mailto:info@example.com"
                    className="hover:text-[#1b347e] transition"
                  >
                    info@example.com
                  </a>
                </li>
                <li className="flex items-center space-x-3">
                  <span className="w-7 h-7 rounded-full bg-blue-100 text-[#1b347e] flex items-center justify-center flex-shrink-0">
                    <PhoneIcon className="w-3 h-3 text-xs" />
                  </span>
                  <a
                    href="tel:++44000888999"
                    className="hover:text-[#1b347e] transition"
                  >
                    ++44-000-888-999
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-heading font-bold text-gray-900 text-base uppercase tracking-wider mb-5">
                INFORMATION
              </h4>
              <ul className="space-y-2.5 text-xs sm:text-sm">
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
                      className="hover:text-[#1b347e] transition flex items-center space-x-2"
                    >
                      <ChevronRightIcon className="w-3 h-3 text-[10px] text-gray-400" />
                      <span>{item}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-heading font-bold text-gray-900 text-base uppercase tracking-wider mb-5">
                CATEGORY
              </h4>
              <ul className="space-y-2.5 text-xs sm:text-sm">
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
                      className="hover:text-[#1b347e] transition flex items-center space-x-2"
                    >
                      <ChevronRightIcon className="w-3 h-3 text-[10px] text-gray-400" />
                      <span>{item}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-heading font-bold text-gray-900 text-base uppercase tracking-wider mb-5">
                PROFILE
              </h4>
              <ul className="space-y-2.5 text-xs sm:text-sm mb-6">
                <li>
                  <Link
                    href="/"
                    className="hover:text-[#1b347e] transition flex items-center space-x-2"
                  >
                    <ChevronRightIcon className="w-3 h-3 text-[10px] text-gray-400" />
                    <span>Home</span>
                  </Link>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-[#1b347e] transition flex items-center space-x-2"
                  >
                    <ChevronRightIcon className="w-3 h-3 text-[10px] text-gray-400" />
                    <span>Today&apos;s Deals</span>
                  </a>
                </li>
              </ul>
              <h5 className="font-heading font-semibold text-gray-900 text-sm mb-3">
                Follow Us
              </h5>
              <div className="flex items-center space-x-2">
                <a
                  aria-label="Facebook"
                  className="w-8 h-8 rounded-full bg-gray-100 hover:bg-[#1b347e] hover:text-white text-gray-600 flex items-center justify-center transition"
                  href="#"
                >
                  <FacebookFIcon className="w-2.5 h-2.5 text-xs" />
                </a>
                <a
                  aria-label="Twitter"
                  className="w-8 h-8 rounded-full bg-gray-100 hover:bg-[#1b347e] hover:text-white text-gray-600 flex items-center justify-center transition"
                  href="#"
                >
                  <TwitterIcon className="w-2.5 h-2.5 text-xs" />
                </a>
                <a
                  aria-label="Google Plus"
                  className="w-8 h-8 rounded-full bg-gray-100 hover:bg-[#1b347e] hover:text-white text-gray-600 flex items-center justify-center transition"
                  href="#"
                >
                  <LinkedinInIcon className="w-2.5 h-2.5 text-xs" />
                </a>
                <a
                  aria-label="Pinterest"
                  className="w-8 h-8 rounded-full bg-gray-100 hover:bg-[#1b347e] hover:text-white text-gray-600 flex items-center justify-center transition"
                  href="#"
                >
                  <InstagramIcon className="w-2.5 h-2.5 text-xs" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* ===================== CopyrightBar ===================== */}
      <section className="bg-white py-6 border-t border-gray-100 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 text-center text-xs text-gray-500">
          <p>
            © 2021 Grocery Mart. All rights reserved. Design by{" "}
            <a href="#" className="text-[#1b347e] hover:underline">
              W3Layouts
            </a>
          </p>
        </div>
        <a
          aria-label="Scroll to top"
          className="fixed bottom-6 right-6 w-10 h-10 rounded-full bg-brand-red hover:bg-[#cc143f] text-white shadow-lg flex items-center justify-center transition duration-300 z-50"
          href="#"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          <ArrowUpIcon className="w-4 h-4 text-sm" />
        </a>
      </section>
    </div>
  );
}
