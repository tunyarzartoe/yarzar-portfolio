import React from "react";
import { useRouter } from "next/router";
import { workData } from "@/app/constants/personalData";
import Image from "next/image";
import Link from "next/link";
import Head from "next/head";
import {
  HiArrowLeft,
  HiArrowRight,
  HiArrowTopRightOnSquare,
  HiGlobeAlt,
} from "react-icons/hi2";
import { FaGithub } from "react-icons/fa";
import BackToTopButton from "@/components/main/BackToTopButton";

const ProjectDetail = ({ project }) => {
  const router = useRouter();

  if (router.isFallback || !project) {
    return (
      <div className="min-h-screen flex items-center justify-center text-slate-600 dark:text-slate-400">
        Loading project details...
      </div>
    );
  }

  const currentIndex = workData.findIndex((p) => p.id === project.id);
  const prevProject = currentIndex > 0 ? workData[currentIndex - 1] : null;
  const nextProject = currentIndex < workData.length - 1 ? workData[currentIndex + 1] : null;

  return (
    <>
      <Head>
        <title>{project.title} | Tun Yar Zar Toe</title>
        <meta name="description" content={project.description} />
      </Head>

      <section className="min-h-screen py-10 sm:py-14 px-4 sm:px-6 max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            <HiArrowLeft />
            <span>Back to Projects</span>
          </Link>

          <span className="text-xs text-slate-400 dark:text-slate-500 font-mono">
            {currentIndex + 1} / {workData.length}
          </span>
        </div>

        <div className="rounded-xl bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 mb-8">
          {/* Header Row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-6 border-b border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-4">
              {project.logo && (
                <div className="relative w-14 h-14 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-2 flex items-center justify-center flex-shrink-0">
                  <Image
                    src={project.logo}
                    alt={project.title}
                    width={48}
                    height={48}
                    className="object-contain w-10 h-10"
                  />
                </div>
              )}
              <div>
                {(project.role || project.period) && (
                  <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mb-1">
                    {[project.role, project.period].filter(Boolean).join(" · ")}
                  </p>
                )}
                <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                  {project.title}
                </h1>
                {project.name && (
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                    {project.name}
                  </p>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {project.demoLink && (
                <a
                  href={project.demoLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-white font-semibold text-xs sm:text-sm bg-secondary hover:bg-red-700 transition-colors"
                >
                  <HiGlobeAlt className="text-base" />
                  <span>Live Demo</span>
                  <HiArrowTopRightOnSquare className="text-xs" />
                </a>
              )}
              <a
                href={project.githubLink || "https://github.com/tunyarzartoe"}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-slate-800 dark:text-slate-200 font-semibold text-xs sm:text-sm bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
              >
                <FaGithub className="text-base" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          {/* Overview */}
          <div className="py-6">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
              Overview
            </h2>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Tech Stack */}
          {project.languages && project.languages.length > 0 && (
            <div className="pb-6">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                Technologies
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.languages.map((lang, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 rounded-md text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Previews */}
          {project.images && project.images.length > 0 && (
            <div className="pt-6 border-t border-slate-200 dark:border-slate-800">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4">
                Preview
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {project.images.map((img, index) => (
                  <div
                    key={index}
                    className="relative rounded-lg overflow-hidden bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3 h-64 sm:h-72 flex items-center justify-center"
                  >
                    <Image
                      src={img.url}
                      alt={`${project.title} Preview ${index + 1}`}
                      fill
                      className="object-contain p-3"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Project Switcher */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {prevProject ? (
            <Link
              href={`/work/${prevProject.id}`}
              className="p-4 rounded-xl bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition-colors flex items-center gap-3 text-left"
            >
              <HiArrowLeft className="text-secondary text-base flex-shrink-0" />
              <div>
                <span className="text-[11px] text-slate-400 dark:text-slate-500 block">
                  Previous
                </span>
                <span className="text-sm font-semibold text-slate-900 dark:text-white">
                  {prevProject.title}
                </span>
              </div>
            </Link>
          ) : (
            <div />
          )}

          {nextProject ? (
            <Link
              href={`/work/${nextProject.id}`}
              className="p-4 rounded-xl bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition-colors flex items-center justify-between text-right"
            >
              <div className="flex-1">
                <span className="text-[11px] text-slate-400 dark:text-slate-500 block">
                  Next
                </span>
                <span className="text-sm font-semibold text-slate-900 dark:text-white">
                  {nextProject.title}
                </span>
              </div>
              <HiArrowRight className="text-secondary text-base flex-shrink-0 ml-3" />
            </Link>
          ) : (
            <div />
          )}
        </div>
      </section>

      <BackToTopButton />
    </>
  );
};

export async function getStaticPaths() {
  const paths = workData.map((project) => ({
    params: { id: project.id.toString() },
  }));

  return { paths, fallback: true };
}

export async function getStaticProps({ params }) {
  const project = workData.find(
    (project) => project.id.toString() === params.id
  );

  return { props: { project: project || null } };
}

export default ProjectDetail;
