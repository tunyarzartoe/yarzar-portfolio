"use client";
import React from "react";
import Link from "next/link";
import {
  HiHome,
  HiArrowLeft,
  HiEnvelope,
  HiSquare2Stack,
  HiAcademicCap,
  HiUser,
} from "react-icons/hi2";

const quickLinks = [
  {
    name: "Home",
    ja: "ホーム",
    path: "/",
    icon: <HiHome className="text-secondary text-lg" />,
    desc: "Main portfolio overview",
  },
  {
    name: "About",
    ja: "自己紹介",
    path: "/about",
    icon: <HiUser className="text-secondary text-lg" />,
    desc: "Background & technical skills",
  },
  {
    name: "Credentials",
    ja: "経歴・資格",
    path: "/credentials",
    icon: <HiAcademicCap className="text-secondary text-lg" />,
    desc: "Resume, certifications & education",
  },
  {
    name: "Work",
    ja: "制作実績",
    path: "/work",
    icon: <HiSquare2Stack className="text-secondary text-lg" />,
    desc: "Web & software projects",
  },
  {
    name: "Contact",
    ja: "お問い合わせ",
    path: "/contact",
    icon: <HiEnvelope className="text-secondary text-lg" />,
    desc: "Email, phone & message form",
  },
];

export default function NotFoundContent() {
  const handleGoBack = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      window.history.back();
    } else if (typeof window !== "undefined") {
      window.location.href = "/";
    }
  };

  return (
    <section className="min-h-[75vh] flex items-center justify-center py-12 px-4 sm:px-6 max-w-3xl mx-auto">
      <div className="w-full space-y-8 text-center">
        <div className="space-y-3">
          <p className="text-sm font-mono font-semibold text-secondary">404</p>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
            Page Not Found
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-md mx-auto">
            The page you requested does not exist or may have moved.
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            お探しのページは見つかりませんでした。
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-white bg-secondary hover:bg-red-700 transition-colors"
          >
            <HiHome className="text-base" />
            <span>Back to Home</span>
          </Link>

          <button
            type="button"
            onClick={handleGoBack}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
          >
            <HiArrowLeft className="text-base" />
            <span>Go Back</span>
          </button>
        </div>

        <div className="text-left pt-8 border-t border-slate-200 dark:border-slate-800">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4 text-center">
            Pages
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {quickLinks.map((item) => (
              <Link
                key={item.path}
                href={item.path}
                className="flex items-start gap-3 p-3.5 rounded-xl bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition-colors"
              >
                <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800">
                  {item.icon}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-semibold text-slate-900 dark:text-white">
                      {item.name}
                    </span>
                    <span className="text-[11px] text-slate-400">({item.ja})</span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">
                    {item.desc}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
