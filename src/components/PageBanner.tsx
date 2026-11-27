import type { ReactNode } from "react";

export default function PageBanner({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-[240px] items-center bg-[url('/images/template/banner8.jpg')] bg-cover bg-center">
      <div className="container-site">
        <h1 className="py-12 text-[26px] font-medium uppercase leading-[1.5] text-white sm:py-24 sm:text-[32px]">
          {children}
        </h1>
      </div>
    </div>
  );
}
