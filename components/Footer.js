import React from "react";
import Link from "next/link";
import { HiMapPin } from "react-icons/hi2";

const Footer = () => {
  return (
    <footer className="w-full mt-16 border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0b0f17] py-8 transition-colors">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
          <span className="font-semibold text-slate-900 dark:text-white">
            Tun Yar Zar Toe
          </span>
          <span>·</span>
          <span className="inline-flex items-center gap-1">
            <HiMapPin className="text-secondary text-sm" />
            Koto-ku, Tokyo
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 text-slate-600 dark:text-slate-400 text-sm">
          <Link href="/" className="hover:text-slate-900 dark:hover:text-white transition-colors">
            Home
          </Link>
          <Link href="/about" className="hover:text-slate-900 dark:hover:text-white transition-colors">
            About
          </Link>
          <Link href="/credentials" className="hover:text-slate-900 dark:hover:text-white transition-colors">
            Credentials
          </Link>
          <Link href="/work" className="hover:text-slate-900 dark:hover:text-white transition-colors">
            Work
          </Link>
          <Link href="/contact" className="hover:text-slate-900 dark:hover:text-white transition-colors">
            Contact
          </Link>
        </div>

        <div className="text-xs text-slate-500 dark:text-slate-500">
          &copy; {new Date().getFullYear()} tun.dev
        </div>
      </div>
    </footer>
  );
};

export default Footer;
