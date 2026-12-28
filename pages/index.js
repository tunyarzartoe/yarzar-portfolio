import React from "react";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { useMetadata } from "@/app/metaData";
import profileImage from "@/public/new_profile.png";
import SocialIcons from "@/components/SocialIcons";
import { ProjectCard } from "@/components/ProjectCard";
import { workData } from "@/app/constants/personalData";
import GitHubStats from "@/components/GitHubStats";
import BackToTopButton from "@/components/main/BackToTopButton";
import {
  HiArrowRight,
  HiCheckBadge,
  HiEnvelope,
  HiDocumentText,
} from "react-icons/hi2";
import {
  FaJava,
  FaReact,
  FaPython,
  FaNodeJs,
  FaGitAlt,
  FaHtml5,
  FaCss3Alt,
} from "react-icons/fa";
import {
  SiNextdotjs,
  SiTailwindcss,
  SiTypescript,
  SiSpringboot,
  SiMysql,
  SiMongodb,
  SiFigma,
  SiRedux,
  SiDotnet,
  SiFirebase,
} from "react-icons/si";

const STACK_GROUPS = [
  {
    title: "Frontend",
    items: [
      { name: "HTML5 / CSS3", icon: <FaHtml5 className="text-[#e34c26]" /> },
      { name: "React.js", icon: <FaReact className="text-[#61dafb]" /> },
      { name: "Next.js", icon: <SiNextdotjs className="text-slate-900 dark:text-white" /> },
      { name: "TypeScript", icon: <SiTypescript className="text-[#3178c6]" /> },
      { name: "Redux / MobX", icon: <SiRedux className="text-[#764abc]" /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss className="text-[#38bdf8]" /> },
    ],
  },
  {
    title: "Backend",
    items: [
      { name: "Java", icon: <FaJava className="text-[#007396]" /> },
      { name: "Spring Boot", icon: <SiSpringboot className="text-[#6db33f]" /> },
      { name: "C# / .NET Core", icon: <SiDotnet className="text-[#512bd4]" /> },
      { name: "Node.js", icon: <FaNodeJs className="text-[#68a063]" /> },
      { name: "Python", icon: <FaPython className="text-[#306998]" /> },
    ],
  },
  {
    title: "Database & Tools",
    items: [
      { name: "MySQL", icon: <SiMysql className="text-[#4479a1]" /> },
      { name: "MongoDB", icon: <SiMongodb className="text-[#47a248]" /> },
      { name: "Firebase", icon: <SiFirebase className="text-[#ffca28]" /> },
      { name: "Git / GitHub", icon: <FaGitAlt className="text-[#f05032]" /> },
      { name: "Figma", icon: <SiFigma className="text-[#f24e1e]" /> },
      { name: "CSS3 / Bootstrap", icon: <FaCss3Alt className="text-[#264de4]" /> },
    ],
  },
];

const SNAPSHOT = [
  { value: "~1.5 yrs", label: "Software Development", sub: "Kumo Solutions (incl. Evercomm SG) & OJT" },
  { value: "6 Apps", label: "Deployed Projects", sub: "React, Next.js & PWA on Vercel" },
  { value: "JLPT N2", label: "Japanese Proficiency", sub: "Passed Dec 2025" },
  { value: "Java 3級", label: "Certify Java Level 3", sub: "Passed Nov 2026" },
];

const Home = () => {
  const metadata = useMetadata();
  const featuredWorks = workData.slice(0, 3);

  return (
    <>
      <Head>
        <title>{metadata.title}</title>
        {metadata.description && <meta name="description" content={metadata.description} />}
        {metadata.icon && <link rel="icon" href={metadata.icon.src} />}
      </Head>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-16 space-y-20">
        {/* HERO */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
              <span className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 font-medium text-slate-800 dark:text-slate-200">
                Koto-ku, Tokyo
              </span>
              <span className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 font-medium">
                JLPT N2
              </span>
              <span className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 font-medium">
                東京ITプログラミング＆会計専門学校 (2028年卒予定)
              </span>
            </div>

            <div className="space-y-2">
              <h1 className="text-3xl sm:text-5xl font-bold text-slate-900 dark:text-white tracking-tight">
                Tun Yar Zar Toe
              </h1>
              <p className="text-base sm:text-lg font-medium text-slate-700 dark:text-slate-300">
                Software Engineer — React, Next.js, Java &amp; C# / .NET
              </p>
              <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                トウンヤーザートー
              </p>
            </div>

            <div className="space-y-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
              <p>
                Previously worked as a Junior Software Developer at{" "}
                <strong className="text-slate-900 dark:text-white font-semibold">Kumo Solutions</strong>{" "}
                (Jun 2023 – Sep 2024), contributing to client web apps and{" "}
                <strong className="text-slate-900 dark:text-white font-semibold">Evercomm Singapore / CO2 Connect</strong>{" "}
                dashboards with React.js, Redux, Node.js, and MongoDB, following Java Web OJT at Host Myanmar.
              </p>
              <p>
                Currently enrolled in the IT Business Department at{" "}
                <strong className="text-slate-900 dark:text-white font-semibold">Tokyo IT Programming &amp; Accounting College</strong>,
                building web applications and C# / ASP.NET Core backend projects while seeking software engineering roles in Japan.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/work"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-secondary hover:bg-red-700 text-white transition-colors"
              >
                <span>View Projects</span>
                <HiArrowRight className="text-sm" />
              </Link>
              <Link
                href="/credentials"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              >
                <HiCheckBadge className="text-secondary text-base" />
                <span>Credentials &amp; Experience</span>
              </Link>
              <a
                href="/TUNYARZARTOE-(履歴書).pdf"
                download="履歴書＿トウンヤーザートー.pdf"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                <HiDocumentText className="text-base" />
                <span>履歴書 (PDF)</span>
              </a>
            </div>

            <SocialIcons />
          </div>

          {/* Right Column: Factual Profile Card */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 overflow-hidden">
              <div className="p-4 flex items-center gap-4 border-b border-slate-200 dark:border-slate-800">
                <div className="relative w-24 h-28 rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 flex-shrink-0">
                  <Image
                    src={profileImage}
                    alt="Tun Yar Zar Toe"
                    fill
                    className="object-cover object-top"
                    priority
                    unoptimized={true}
                    quality={100}
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-secondary">Profile</p>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white truncate">
                    Tun Yar Zar Toe
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Full-Stack &amp; Backend Developer
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
                    Nearest Station: Higashi-Ojima (東大島駅)
                  </p>
                </div>
              </div>

              <dl className="divide-y divide-slate-200 dark:divide-slate-800 text-xs">
                <div className="flex justify-between gap-4 px-4 py-2.5">
                  <dt className="text-slate-500 dark:text-slate-400">Location</dt>
                  <dd className="font-medium text-slate-900 dark:text-slate-200 text-right">
                    Koto-ku, Tokyo, Japan
                  </dd>
                </div>
                <div className="flex justify-between gap-4 px-4 py-2.5">
                  <dt className="text-slate-500 dark:text-slate-400">Experience</dt>
                  <dd className="font-medium text-slate-900 dark:text-slate-200 text-right">
                    Kumo Solutions (1y4m) + OJT &amp; IT Staff
                  </dd>
                </div>
                <div className="flex justify-between gap-4 px-4 py-2.5">
                  <dt className="text-slate-500 dark:text-slate-400">Education</dt>
                  <dd className="font-medium text-slate-900 dark:text-slate-200 text-right">
                    東京ITプログラミング＆会計専門学校
                  </dd>
                </div>
                <div className="flex justify-between gap-4 px-4 py-2.5">
                  <dt className="text-slate-500 dark:text-slate-400">Certifications</dt>
                  <dd className="font-medium text-slate-900 dark:text-slate-200 text-right">
                    JLPT N2 · Java 3級 · Gemini認定
                  </dd>
                </div>
                <div className="flex justify-between gap-4 px-4 py-2.5">
                  <dt className="text-slate-500 dark:text-slate-400">Languages</dt>
                  <dd className="font-medium text-slate-900 dark:text-slate-200 text-right">
                    Burmese · Japanese (N2) · English
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        {/* SNAPSHOT STRIP */}
        <section className="grid grid-cols-2 lg:grid-cols-4 border border-slate-200 dark:border-slate-800 rounded-xl divide-y lg:divide-y-0 lg:divide-x divide-slate-200 dark:divide-slate-800 bg-white dark:bg-slate-900/40">
          {SNAPSHOT.map((item, idx) => (
            <div key={idx} className="p-4 sm:p-5 space-y-1">
              <div className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                {item.value}
              </div>
              <div className="text-xs font-semibold text-secondary">
                {item.label}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {item.sub}
              </div>
            </div>
          ))}
        </section>

        {/* FEATURED PROJECTS */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                Selected Projects
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                Deployed web applications built individually and in college team projects.
              </p>
            </div>
            <Link
              href="/work"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-secondary hover:underline"
            >
              <span>View all {workData.length} projects</span>
              <HiArrowRight />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredWorks.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>

        {/* TECHNICAL STACK */}
        <section className="space-y-6">
          <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              Technical Stack
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Languages, frameworks, and databases used across work and personal projects.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {STACK_GROUPS.map((group) => (
              <div
                key={group.title}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 p-5 space-y-4"
              >
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2">
                  {group.title}
                </h3>
                <div className="grid grid-cols-2 gap-2.5">
                  {group.items.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-center gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300 py-1"
                    >
                      <span className="text-lg flex-shrink-0">{item.icon}</span>
                      <span className="truncate">{item.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* JAPAN RECRUITER SUMMARY */}
        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 p-6 sm:p-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="text-xs font-semibold text-secondary uppercase tracking-wider">
                採用担当者様向けサマリー
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                トウンヤーザートー (Tun Yar Zar Toe)
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                <div>
                  <strong className="text-slate-900 dark:text-white">語学力:</strong>{" "}
                  JLPT N2 合格（2025年12月）・業務コミュニケーション可能
                </div>
                <div>
                  <strong className="text-slate-900 dark:text-white">学歴・在留資格:</strong>{" "}
                  東京ITプログラミング＆会計専門学校（留学・2028年3月卒業見込み）
                </div>
                <div>
                  <strong className="text-slate-900 dark:text-white">開発経験:</strong>{" "}
                  Kumo Solutions 1年4ヶ月（React / Node.js / MongoDB）+ OJT
                </div>
                <div>
                  <strong className="text-slate-900 dark:text-white">保有資格:</strong>{" "}
                  Java™プログラミング能力認定試験 3級・Gemini 認定学生
                </div>
              </div>
            </div>

            <div className="flex flex-wrap sm:flex-col gap-2.5 flex-shrink-0">
              <a
                href="/TUNYARZARTOE-(履歴書).pdf"
                download="履歴書＿トウンヤーザートー.pdf"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold bg-secondary hover:bg-red-700 text-white transition-colors"
              >
                <span>履歴書 (PDF) ダウンロード</span>
              </a>
              <Link
                href="/credentials#japan-career"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
              >
                <span>自己PR・志望動機を見る</span>
              </Link>
            </div>
          </div>
        </section>

        {/* GITHUB ACTIVITY */}
        <section className="space-y-6">
          <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              GitHub Activity
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Public repositories and contribution history from @tunyarzartoe.
            </p>
          </div>
          <GitHubStats />
        </section>

        {/* CONTACT */}
        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-secondary uppercase tracking-wider">
              <HiEnvelope className="text-sm" />
              <span>Contact</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              Open to engineering roles &amp; internships in Tokyo
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Feel free to reach out for interviews, technical discussions, or project inquiries.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 flex-shrink-0">
            <Link
              href="/contact"
              className="px-5 py-2.5 rounded-lg text-sm font-semibold bg-secondary hover:bg-red-700 text-white transition-colors"
            >
              Get in Touch
            </Link>
            <a
              href="/TUNYARZARTOE-(履歴書).pdf"
              download="履歴書＿トウンヤーザートー.pdf"
              className="px-5 py-2.5 rounded-lg text-sm font-semibold border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              Download 履歴書
            </a>
          </div>
        </section>
      </div>

      <BackToTopButton />
    </>
  );
};

export default Home;
