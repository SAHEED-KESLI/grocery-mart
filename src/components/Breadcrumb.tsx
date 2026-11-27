import Link from "next/link";
import { House } from "lucide-react";

export default function Breadcrumb({ current }: { current: string }) {
  return (
    <div className="bg-[#f4f4f4] py-[15px] text-center dark:bg-navy-950">
      <div className="container-site">
        <nav aria-label="Breadcrumb">
          <ul className="flex flex-wrap items-center justify-center gap-2 text-sm">
            <li className="flex items-center gap-1.5">
              <Link
                href="/"
                className="flex items-center gap-1.5 font-bold text-secondary-600 hover:text-primary-500 hover:no-underline dark:text-secondary-300"
              >
                <House className="h-3.5 w-3.5" aria-hidden="true" />
                Home
              </Link>
              <span className="text-[#363636] dark:text-gray-400">/</span>
            </li>
            <li className="text-[#363636] dark:text-gray-400">{current}</li>
          </ul>
        </nav>
      </div>
    </div>
  );
}
