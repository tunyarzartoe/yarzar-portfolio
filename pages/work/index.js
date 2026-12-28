import React, { useState } from "react";
import { workData } from "@/app/constants/personalData";
import { ProjectCard } from "@/components/ProjectCard";
import { useMetadata } from "@/app/metaData";
import Head from "next/head";
import BackToTopButton from "@/components/main/BackToTopButton";
import { HiCodeBracketSquare } from "react-icons/hi2";
import Link from "next/link";

const Work = () => {
  const metadata = useMetadata();
  const [filter, setFilter] = useState("all");

  const categories = [
    { id: "all", label: "All Projects" },
    { id: "react", label: "React / Next.js" },
    { id: "pwa", label: "JavaScript / PWA" },
  ];

  const filteredProjects = workData.filter((project) => {
    if (filter === "all") return true;
    if (filter === "pwa") {
      return project.languages.some(
        (l) => l.toLowerCase().includes("pwa") || l.toLowerCase().includes("gemini")
      );
    }
    if (filter === "react") {
      return project.languages.some(
        (l) => l.toLowerCase().includes("react") || l.toLowerCase().includes("next")
      );
    }
    return true;
  });

  return (
    <>
      <Head>
        <title>{metadata.title || "Work & Projects | Tun Yar Zar Toe"}</title>
        {metadata.description && <meta name="description" content={metadata.description} />}
        {metadata.icon && <link rel="icon" href={metadata.icon.src} />}
      </Head>

      <section className="min-h-screen py-10 sm:py-14 px-4 sm:px-6 max-w-5xl mx-auto space-y-10">
        {/* Header */}
        <div className="space-y-4 border-b border-slate-200 dark:border-slate-800 pb-6">
          <p className="text-xs font-semibold text-secondary uppercase tracking-wider">
            Projects
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
            Web &amp; Software Projects
          </h1>
          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
            Personal and team web applications built with React, Next.js, JavaScript, and REST APIs.
            Additional coursework and C# / .NET repositories are available on GitHub.
          </p>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-2 pt-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setFilter(cat.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors ${
                  filter === cat.id
                    ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                    : "bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {/* GitHub Banner */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
              More source code on GitHub
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              Includes C# / ASP.NET Core training projects, Java Spring coursework, and college assignments.
            </p>
          </div>
          <Link
            href="https://github.com/tunyarzartoe"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-white font-semibold text-xs sm:text-sm bg-slate-900 dark:bg-white dark:text-slate-900 hover:opacity-90 transition-opacity flex-shrink-0"
          >
            <HiCodeBracketSquare className="text-base" />
            <span>Visit GitHub</span>
          </Link>
        </div>
      </section>

      <BackToTopButton />
    </>
  );
};

export default Work;
