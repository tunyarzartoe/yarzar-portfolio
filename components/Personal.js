import { personalData } from "@/app/constants/personalData";
import Image from "next/image";
import React, { useState } from "react";
import Link from "next/link";
import { HiArrowRight } from "react-icons/hi2";

const Personal = () => {
  const [index, setIndex] = useState(0);

  return (
    <div className="rounded-xl bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 p-6 sm:p-8">
      {/* Tab Headers */}
      <div className="flex flex-wrap items-center gap-4 sm:gap-6 border-b border-slate-200 dark:border-slate-800 pb-3 mb-6">
        {personalData.map((item, itemIndex) => {
          const isActive = index === itemIndex;
          return (
            <button
              key={itemIndex}
              onClick={() => setIndex(itemIndex)}
              className={`pb-2 text-sm sm:text-base font-semibold capitalize border-b-2 transition-colors ${
                isActive
                  ? "border-secondary text-slate-900 dark:text-white"
                  : "border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              {item.title}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div className="space-y-3">
        {personalData[index].info.map((item, itemIndex) => (
          <div
            key={itemIndex}
            className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-lg bg-slate-50/80 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-700/60 gap-3"
          >
            <div className="flex items-center gap-3.5">
              {item.logo && (
                <div className="relative w-10 h-10 rounded-lg overflow-hidden bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex-shrink-0 p-1">
                  <Image
                    className="rounded object-contain"
                    src={item.logo}
                    alt={item.title}
                    fill
                  />
                </div>
              )}
              <div>
                <h4 className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white">
                  {item.title}
                </h4>
                {item.year && (
                  <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                    {item.year}
                  </span>
                )}
              </div>
            </div>

            {item.icons && item.icons.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-1 sm:pt-0">
                {item.icons.map((iconObject, iIdx) => (
                  <div
                    key={iIdx}
                    className="p-2 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                  >
                    {iconObject.icon}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end">
        <Link
          href="/credentials"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-secondary hover:underline"
        >
          <span>View Full Timeline &amp; Certificates</span>
          <HiArrowRight />
        </Link>
      </div>
    </div>
  );
};

export default Personal;
