"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/router";
import ThemeSwitcher from "@/app/ThemeSwitcher";
import { sidebarData } from "@/app/constants/sidebarData";
import Logo from "../public/logos/logo.svg";
import { HiBars3, HiXMark, HiArrowDownTray } from "react-icons/hi2";

const Header = () => {
  const router = useRouter();
  const pathname = router?.pathname || "/";
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isLinkActive = (path) => {
    if (path === "/") {
      return pathname === "/";
    }
    return pathname === path || pathname.startsWith(`${path}/`);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#0b0f17]/95 backdrop-blur-sm">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2.5 flex-shrink-0">
          <Image
            src={Logo}
            alt="Tun Yar Zar Toe - tun.dev"
            width={32}
            height={32}
            className="rounded-lg w-8 h-8 object-cover bg-slate-950 border border-slate-200 dark:border-slate-800"
            priority
          />
          <div className="flex items-baseline gap-2">
            <span className="text-base font-bold text-slate-900 dark:text-white tracking-tight">
              tun<span className="text-secondary">.dev</span>
            </span>
            <span className="hidden sm:inline text-xs text-slate-500 dark:text-slate-400">
              Software Engineer
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
          {sidebarData.map((item) => {
            const isActive = isLinkActive(item.path);
            return (
              <Link
                key={item.path}
                href={item.path}
                className={`px-3 py-1.5 rounded-md text-sm font-medium capitalize transition-colors ${
                  isActive
                    ? "text-slate-900 dark:text-white bg-slate-100 dark:bg-slate-800 font-semibold"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800/60"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <a
            href="/TUNYARZARTOE-(履歴書).pdf"
            download="履歴書＿トウンヤーザートー.pdf"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs sm:text-sm font-medium bg-slate-900 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200 transition-colors"
            aria-label="Download resume"
            title="Download CV / 履歴書"
          >
            <span>履歴書 (CV)</span>
            <HiArrowDownTray className="w-3.5 h-3.5" />
          </a>

          <ThemeSwitcher />

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-md border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <HiXMark className="w-5 h-5" /> : <HiBars3 className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0b0f17] px-4 py-3 space-y-1"
          aria-label="Mobile navigation"
        >
          {sidebarData.map((item) => {
            const isActive = isLinkActive(item.path);
            return (
              <Link
                key={item.path}
                href={item.path}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-md text-sm font-medium capitalize transition-colors ${
                  isActive
                    ? "bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-semibold"
                    : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                <span className="text-base">{item.icon}</span>
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
};

export default Header;
