import React from "react";
import Image from "next/image";
import Head from "next/head";
import Link from "next/link";
import { useMetadata } from "@/app/metaData";
import cvPhoto from "@/public/about_profile.jpeg";
import Personal from "@/components/Personal";
import BackToTopButton from "@/components/main/BackToTopButton";
import {
  HiLanguage,
  HiAcademicCap,
  HiArrowRight,
  HiCheckBadge,
  HiEnvelope,
  HiMapPin,
  HiBriefcase,
  HiCpuChip,
  HiCommandLine,
  HiGlobeAlt,
  HiShieldCheck,
} from "react-icons/hi2";
import {
  FaReact,
  FaJava,
  FaPython,
  FaNodeJs,
  FaHtml5,
  FaGitAlt,
} from "react-icons/fa";
import {
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiSpringboot,
  SiMysql,
  SiMongodb,
  SiFigma,
  SiRedux,
  SiDotnet,
  SiFirebase,
} from "react-icons/si";

const SKILL_CATEGORIES = [
  {
    title: "Frontend",
    icon: <HiCommandLine className="text-slate-600 dark:text-slate-300" />,
    skills: [
      { name: "HTML5 / CSS3", icon: <FaHtml5 className="text-[#e34c26]" /> },
      { name: "React.js", icon: <FaReact className="text-[#61dafb]" /> },
      { name: "Next.js", icon: <SiNextdotjs className="text-slate-900 dark:text-white" /> },
      { name: "TypeScript", icon: <SiTypescript className="text-[#3178c6]" /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss className="text-[#38bdf8]" /> },
    ],
  },
  {
    title: "Backend",
    icon: <HiCpuChip className="text-slate-600 dark:text-slate-300" />,
    skills: [
      { name: "Java", icon: <FaJava className="text-[#007396]" /> },
      { name: "Spring Boot", icon: <SiSpringboot className="text-[#6db33f]" /> },
      { name: "C# / ASP.NET Core", icon: <SiDotnet className="text-[#512bd4]" /> },
      { name: "Node.js", icon: <FaNodeJs className="text-[#68a063]" /> },
      { name: "Python", icon: <FaPython className="text-[#306998]" /> },
    ],
  },
  {
    title: "Databases & Tools",
    icon: <HiShieldCheck className="text-slate-600 dark:text-slate-300" />,
    skills: [
      { name: "MySQL", icon: <SiMysql className="text-[#4479a1]" /> },
      { name: "MongoDB", icon: <SiMongodb className="text-[#47a248]" /> },
      { name: "Firebase", icon: <SiFirebase className="text-[#ffca28]" /> },
      { name: "Git & GitHub", icon: <FaGitAlt className="text-[#f05032]" /> },
      { name: "Figma", icon: <SiFigma className="text-[#f24e1e]" /> },
    ],
  },
  {
    title: "State & Collaboration",
    icon: <HiGlobeAlt className="text-slate-600 dark:text-slate-300" />,
    skills: [
      { name: "Redux / MobX", icon: <SiRedux className="text-[#764abc]" /> },
      { name: "Japanese (JLPT N2)", icon: <HiLanguage className="text-secondary" /> },
      { name: "English (Technical Reading)", icon: <HiGlobeAlt className="text-slate-500" /> },
      { name: "Burmese (Native)", icon: <HiGlobeAlt className="text-slate-500" /> },
    ],
  },
];

const QUICK_FACTS = [
  { icon: <HiMapPin />, label: "Location", value: "Koto-ku, Tokyo (東大島駅)" },
  { icon: <HiBriefcase />, label: "Work History", value: "Kumo Solutions (1y4m) + OJT" },
  { icon: <HiAcademicCap />, label: "College", value: "東京ITプログラミング＆会計専門学校" },
  { icon: <HiLanguage />, label: "Japanese", value: "JLPT N2 Certified" },
  { icon: <HiCheckBadge />, label: "IT Certs", value: "Java 3級 · Gemini 認定学生" },
  { icon: <HiGlobeAlt />, label: "Languages", value: "MY · JA · EN" },
];

const About = () => {
  const metadata = useMetadata();

  return (
    <>
      <Head>
        <title>{metadata.title || "About | Tun Yar Zar Toe"}</title>
        {metadata.description && <meta name="description" content={metadata.description} />}
        {metadata.icon && <link rel="icon" href={metadata.icon.src} />}
      </Head>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-16">
        {/* HERO — SPLIT LAYOUT */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Photo & Quick Facts */}
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="rounded-xl overflow-hidden bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800">
              <div className="relative w-full aspect-[3/4] overflow-hidden bg-slate-100 dark:bg-slate-800">
                <Image
                  src={cvPhoto}
                  alt="Tun Yar Zar Toe - Profile Photo"
                  fill
                  sizes="(max-width: 1024px) 100vw, 340px"
                  className="object-cover object-top"
                  priority
                  unoptimized={true}
                  quality={100}
                />
              </div>

              <div className="p-4 border-b border-slate-200 dark:border-slate-800">
                <p className="text-slate-900 dark:text-white font-bold text-lg">
                  Tun Yar Zar Toe
                </p>
                <p className="text-slate-500 dark:text-slate-400 text-xs font-mono mt-0.5">
                  トウンヤーザートー · Born Apr 2001
                </p>
              </div>

              <div className="divide-y divide-slate-200 dark:divide-slate-800">
                {QUICK_FACTS.map((fact, i) => (
                  <div key={i} className="flex items-center justify-between px-4 py-2.5 text-xs gap-2">
                    <span className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                      <span className="text-secondary">{fact.icon}</span>
                      {fact.label}
                    </span>
                    <span className="font-medium text-slate-800 dark:text-slate-200 text-right truncate">
                      {fact.value}
                    </span>
                  </div>
                ))}
              </div>

              <div className="p-3 border-t border-slate-200 dark:border-slate-800">
                <a
                  href="/TUNYARZARTOE-(履歴書).pdf"
                  download="履歴書＿トウンヤーザートー.pdf"
                  className="flex items-center justify-center w-full py-2.5 rounded-lg text-xs font-semibold text-white bg-secondary hover:bg-red-700 transition-colors"
                >
                  Download 履歴書 (CV) PDF
                </a>
              </div>
            </div>
          </div>

          {/* Right: Biography */}
          <div className="lg:col-span-8 space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-semibold text-secondary uppercase tracking-wider">
                About
              </p>
              <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
                Background &amp; Engineering Journey
              </h1>
              <p className="text-sm font-mono text-slate-500 dark:text-slate-400">
                Tokyo, Japan · JLPT N2 · Software Engineering Student
              </p>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              <p>
                I&apos;m <strong className="text-slate-900 dark:text-white">Tun Yar Zar Toe</strong>, a software
                developer from Myanmar currently studying in Tokyo, Japan. After studying engineering at
                Mandalay Technological University (2017–2020), I transitioned into software development
                through Java Web Development training and OJT at Host Myanmar.
              </p>
              <p>
                From June 2023 to September 2024, I worked as a Junior Software Developer at{" "}
                <strong className="text-slate-900 dark:text-white">Kumo Solutions Co. Ltd</strong>, where I
                built React.js interfaces, worked with Redux and Node.js/MongoDB, and contributed to client
                projects including <strong className="text-slate-900 dark:text-white">Evercomm Singapore</strong>{" "}
                and <strong className="text-slate-900 dark:text-white">CO2 Connect</strong>. Before that, I also
                worked as technical staff at YSK Japanese Language School.
              </p>
              <p>
                I moved to Tokyo in October 2024, graduated from Tokyo Asahi Academy Japanese Language School
                in March 2026 (passing <strong className="text-slate-900 dark:text-white">JLPT N2</strong> in
                December 2025), and entered{" "}
                <strong className="text-slate-900 dark:text-white">Tokyo IT Programming &amp; Accounting College</strong>{" "}
                in April 2026. Outside of classes, I build full-stack web apps, practice C# / ASP.NET Core,
                and passed the Certify Java Programming Test Level 3 in November 2026.
              </p>
            </div>

            {/* Fact Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
              {[
                { label: "1 yr 4 mos", sub: "Kumo Solutions (Evercomm SG)" },
                { label: "4 mos", sub: "Host Myanmar Java OJT" },
                { label: "8 mos", sub: "YSK Technical Staff" },
                { label: "JLPT N2", sub: "Passed Dec 2025" },
                { label: "Java 3級", sub: "Passed Nov 2026" },
                { label: "Mar 2028", sub: "Expected Graduation" },
              ].map((item, i) => (
                <div
                  key={i}
                  className="p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/40"
                >
                  <div className="text-sm font-bold text-slate-900 dark:text-white">{item.label}</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{item.sub}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/credentials"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-white font-semibold text-sm bg-secondary hover:bg-red-700 transition-colors"
              >
                <HiAcademicCap />
                <span>View Credentials &amp; Resume</span>
                <HiArrowRight className="text-xs" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-slate-800 dark:text-slate-200 font-semibold text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              >
                <HiEnvelope className="text-secondary" />
                <span>Contact</span>
              </Link>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section className="space-y-6">
          <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              Technical Skills
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Technologies used in professional work, college coursework, and personal projects.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {SKILL_CATEGORIES.map((cat) => (
              <div
                key={cat.title}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 p-5 space-y-4"
              >
                <div className="flex items-center gap-2.5 border-b border-slate-100 dark:border-slate-800 pb-3">
                  <span className="text-lg">{cat.icon}</span>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    {cat.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200"
                    >
                      <span className="text-base">{skill.icon}</span>
                      <span>{skill.name}</span>
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* INTERACTIVE TIMELINE */}
        <section>
          <Personal />
        </section>

        {/* CTA */}
        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              Looking for a junior full-stack engineer in Tokyo?
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
              JLPT N2 · Java Level 3 · React / Next.js / Java / C# · Available for internships and full-time roles.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 flex-shrink-0">
            <Link
              href="/contact"
              className="px-5 py-2.5 rounded-lg text-sm font-semibold text-white bg-secondary hover:bg-red-700 transition-colors"
            >
              Get in Touch
            </Link>
            <a
              href="/TUNYARZARTOE-(履歴書).pdf"
              download="履歴書＿トウンヤーザートー.pdf"
              className="px-5 py-2.5 rounded-lg text-sm font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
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

export default About;
