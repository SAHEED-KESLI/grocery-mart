"use client";

import { useState } from "react";

export default function NavbarAccount() {
  const [open, setOpen] = useState(false);
  const [authTab, setAuthTab] = useState<"login" | "register">("login");

  return (
    <>
      <button
        type="button"
        aria-label="Account"
        onClick={() => setOpen(true)}
        className="flex h-[45px] w-[45px] items-center justify-center rounded-full border border-[#eee] text-[#060606] transition-colors hover:border-primary-500 hover:text-primary-500 dark:border-white/15 dark:text-white"
      >
        <span className="sr-only">Account</span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-[18px] w-[18px]">
          <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Account"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 px-4"
        >
          <div className="relative w-full max-w-[560px] rounded-lg bg-white p-8 shadow-2xl dark:bg-navy-800">
            <button
              type="button"
              aria-label="Close account dialog"
              onClick={() => setOpen(false)}
              className="absolute right-4 top-3 text-3xl leading-none text-gray-400 hover:text-primary-500"
            >
              &times;
            </button>

            <div className="mb-6 flex gap-6 border-b border-[#eee] dark:border-white/10">
              <button
                type="button"
                onClick={() => setAuthTab("login")}
                className={`border-b-2 pb-2 text-base font-semibold transition-colors ${
                  authTab === "login"
                    ? "border-primary-500 text-primary-500"
                    : "border-transparent text-gray-500 hover:text-primary-500"
                }`}
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => setAuthTab("register")}
                className={`border-b-2 pb-2 text-base font-semibold transition-colors ${
                  authTab === "register"
                    ? "border-primary-500 text-primary-500"
                    : "border-transparent text-gray-500 hover:text-primary-500"
                }`}
              >
                Register
              </button>
            </div>

            <form
              onSubmit={(event) => {
                event.preventDefault();
                setOpen(false);
              }}
              className="space-y-4"
            >
              {authTab === "register" && (
                <input type="text" placeholder="Name" required className="form-field" />
              )}
              <input
                type="email"
                placeholder="Email Address"
                required
                className="form-field"
              />
              <input
                type="password"
                placeholder="Password"
                required
                className="form-field"
              />
              {authTab === "register" && (
                <input
                  type="password"
                  placeholder="Confirm Password"
                  required
                  className="form-field"
                />
              )}
              <button type="submit" className="btn-primary w-full">
                {authTab === "login" ? "Sign in" : "Create Account"}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
