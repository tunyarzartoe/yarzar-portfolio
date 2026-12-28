import React from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { sidebarData } from "@/app/constants/sidebarData";

function Sidebar() {
  const router = useRouter();
  const pathname = router?.pathname || "/";

  const isLinkActive = (path) => {
    if (path === "/") {
      return pathname === "/";
    }
    return pathname === path || pathname.startsWith(`${path}/`) || pathname.startsWith(path);
  };

  return (
    <nav
      className="fixed bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 z-50 flex md:hidden justify-center pointer-events-none w-auto max-w-[calc(100vw-24px)]"
      aria-label="Navigation dock"
    >
      <ul className="pointer-events-auto flex items-center justify-around gap-1 sm:gap-2 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-2xl bg-gradient-to-br from-white/65 via-white/35 to-slate-100/45 dark:from-slate-800/65 dark:via-slate-900/45 dark:to-slate-950/60 backdrop-blur-2xl backdrop-saturate-150 border border-white/70 dark:border-white/10 shadow-[0_8px_32px_rgba(15,23,42,0.16),inset_0_1px_0_rgba(255,255,255,0.7)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.12)] transition-all duration-300">
        {sidebarData?.map((link, index) => {
          const isActive = isLinkActive(link.path);

          return (
            <li key={index}>
              <Link
                href={link.path}
                className={`relative flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-xl sm:rounded-full text-lg sm:text-xl transition-all duration-300 group ${
                  isActive
                    ? "bg-gradient-to-tr from-red-600 via-rose-600 to-red-600 text-white shadow-md shadow-rose-500/35 scale-105"
                    : "text-slate-600 dark:text-slate-400 hover:text-red-600 dark:hover:text-rose-400 hover:bg-slate-100/80 dark:hover:bg-slate-800/70"
                }`}
                aria-label={link.name}
              >
                <div className="flex items-center justify-center">{link.icon}</div>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export default Sidebar;
