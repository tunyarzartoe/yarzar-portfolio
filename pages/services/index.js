import React from "react";
import Head from "next/head";
import Link from "next/link";
import { useMetadata } from "@/app/metaData";
import BackToTopButton from "@/components/main/BackToTopButton";
import {
  HiArrowRight,
  HiCheck,
  HiCodeBracket,
  HiServer,
  HiCircleStack,
  HiGlobeAlt,
} from "react-icons/hi2";

const capabilities = [
  {
    id: "frontend",
    title: "Frontend Development",
    icon: <HiCodeBracket className="text-xl text-secondary" />,
    subtitle: "React.js · Next.js · TypeScript · Tailwind CSS",
    description:
      "Building responsive web applications, reusable UI components, and client-side state management.",
    deliverables: [
      "Component architecture in React.js and Next.js",
      "State management with Redux and MobX",
      "Responsive layouts with Tailwind CSS and Bootstrap",
      "REST API integration and asynchronous data handling",
    ],
  },
  {
    id: "backend",
    title: "Backend & REST APIs",
    icon: <HiServer className="text-xl text-secondary" />,
    subtitle: "Java (Spring Boot) · C# (ASP.NET Core) · Node.js",
    description:
      "Developing structured server-side logic, CRUD workflows, and RESTful API endpoints.",
    deliverables: [
      "Java Spring Boot & C# ASP.NET Core layered applications",
      "Node.js / Express REST endpoints and JWT auth practice",
      "Object-oriented design and DTO/repository patterns",
      "Clean error handling and API integration",
    ],
  },
  {
    id: "database",
    title: "Database Design",
    icon: <HiCircleStack className="text-xl text-secondary" />,
    subtitle: "MySQL · SQL Server · MongoDB · Firebase",
    description:
      "Working with relational and document databases for web applications and academic systems.",
    deliverables: [
      "Relational schema modeling and SQL queries in MySQL / SQL Server",
      "Entity Framework Core & JDBC integration",
      "Document storage and queries in MongoDB",
      "Data validation and structured CRUD operations",
    ],
  },
  {
    id: "bilingual",
    title: "Japanese & Cross-Cultural Collaboration",
    icon: <HiGlobeAlt className="text-xl text-secondary" />,
    subtitle: "JLPT N2 · Burmese (Native) · English",
    description:
      "Working effectively in Japanese and international engineering environments.",
    deliverables: [
      "JLPT N2 passed (Dec 2025): daily workplace communication & business emails",
      "Reading Japanese and English technical documentation",
      "Git/GitHub version control and team code reviews",
      "Consistent progress reporting (報連相)",
    ],
  },
];

const Services = () => {
  const metadata = useMetadata();

  return (
    <>
      <Head>
        <title>{metadata.title || "Capabilities | Tun Yar Zar Toe"}</title>
        {metadata.description && <meta name="description" content={metadata.description} />}
        {metadata.icon && <link rel="icon" href={metadata.icon.src} />}
      </Head>

      <section className="min-h-screen py-10 sm:py-14 px-4 sm:px-6 max-w-5xl mx-auto space-y-12">
        <div className="space-y-3 border-b border-slate-200 dark:border-slate-800 pb-6">
          <p className="text-xs font-semibold text-secondary uppercase tracking-wider">
            Capabilities
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
            Engineering Capabilities
          </h1>
          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
            Core technical areas based on my work at Kumo Solutions, Host Myanmar OJT,
            Tokyo IT college coursework, and personal projects.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {capabilities.map((cap) => (
            <div
              key={cap.id}
              className="rounded-xl p-6 bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 space-y-4"
            >
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                  {cap.icon}
                </div>
                <div>
                  <h2 className="text-base font-bold text-slate-900 dark:text-white">
                    {cap.title}
                  </h2>
                  <p className="text-xs font-medium text-secondary">{cap.subtitle}</p>
                </div>
              </div>

              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {cap.description}
              </p>

              <ul className="space-y-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
                {cap.deliverables.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300">
                    <HiCheck className="text-secondary flex-shrink-0 mt-0.5 text-sm" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
              Looking for a junior engineer or intern in Tokyo?
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
              Feel free to review my projects or contact me directly.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 flex-shrink-0">
            <Link
              href="/work"
              className="px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
            >
              View Projects
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg text-xs sm:text-sm font-semibold text-white bg-secondary hover:bg-red-700 transition-colors"
            >
              <span>Get in Touch</span>
              <HiArrowRight className="text-xs" />
            </Link>
          </div>
        </div>
      </section>

      <BackToTopButton />
    </>
  );
};

export default Services;
