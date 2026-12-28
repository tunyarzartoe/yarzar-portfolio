import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FaExternalLinkAlt, FaArrowRight } from "react-icons/fa";

export const ProjectCard = ({ project }) => {
  return (
    <div className="h-full flex flex-col rounded-xl bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition-colors overflow-hidden">
      {/* Top Section */}
      <div className="p-5 pb-4 border-b border-slate-100 dark:border-slate-800 flex items-center gap-3.5">
        <div className="relative w-12 h-12 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-2 flex items-center justify-center flex-shrink-0">
          <Image
            src={project.logo}
            alt={project.title}
            width={40}
            height={40}
            className="object-contain w-8 h-8"
          />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="text-slate-900 dark:text-white font-bold text-base truncate">
            {project.title}
          </h3>
          <p className="text-slate-500 dark:text-slate-400 text-xs truncate mt-0.5">
            {project.name}
          </p>
        </div>
      </div>

      {/* Description */}
      <div className="flex-1 p-5 pb-4 space-y-3">
        {(project.role || project.period) && (
          <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400 font-mono">
            {project.role && <span>{project.role}</span>}
            {project.role && project.period && <span>·</span>}
            {project.period && <span>{project.period}</span>}
          </div>
        )}
        <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed line-clamp-3">
          {project.description}
        </p>
      </div>

      {/* Tech Tags */}
      <div className="px-5 pb-4">
        <div className="flex flex-wrap gap-1.5">
          {project.languages.slice(0, 4).map((lang, index) => (
            <span
              key={index}
              className="px-2.5 py-0.5 text-xs font-medium rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/70 dark:border-slate-700"
            >
              {lang}
            </span>
          ))}
          {project.languages.length > 4 && (
            <span className="px-2 py-0.5 text-xs font-medium rounded-md bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
              +{project.languages.length - 4}
            </span>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="px-5 py-3.5 border-t border-slate-100 dark:border-slate-800 mt-auto flex items-center justify-between gap-3">
        <Link
          href={`/work/${project.id}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors"
        >
          <span>Details</span>
          <FaArrowRight className="text-[10px]" />
        </Link>

        <a
          href={project.demoLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold text-white bg-secondary hover:bg-red-700 transition-colors"
        >
          <span>Live Demo</span>
          <FaExternalLinkAlt className="text-[10px]" />
        </a>
      </div>
    </div>
  );
};
