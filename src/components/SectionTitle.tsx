import type { ReactNode } from "react";

export default function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <div className="relative mx-auto mb-10 w-fit max-w-full px-14 text-center sm:mb-12">
      <span
        aria-hidden="true"
        className="absolute -left-8 top-1 h-px w-16 rotate-45 bg-[#060606] dark:bg-white/70 sm:-left-10 sm:w-20"
      />
      <span
        aria-hidden="true"
        className="absolute -left-24 top-1/2 hidden h-px w-[88px] -translate-y-1/2 bg-primary-500 sm:block lg:-left-28 lg:w-[110px]"
      />
      <h2 className="text-[28px] font-medium leading-tight text-[#060606] dark:text-white sm:text-[32px]">
        {children}
      </h2>
    </div>
  );
}
