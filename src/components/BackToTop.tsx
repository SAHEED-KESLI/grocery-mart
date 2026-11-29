"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo(0, 0)}
      aria-label="Go to top"
      title="Go to top"
      className="fixed bottom-[90px] right-[15px] z-[9] grid h-10 w-10 cursor-pointer place-items-center rounded-full border-none bg-primary-500 p-0 text-base text-white outline-none transition-opacity duration-200 hover:opacity-80 focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
    >
      <ArrowUp className="h-4 w-4" aria-hidden="true" />
    </button>
  );
}
