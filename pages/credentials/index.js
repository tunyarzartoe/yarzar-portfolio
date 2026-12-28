import React, { useState } from "react";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { useMetadata } from "@/app/metaData";
import {
  certificationsData,
  experienceData,
  educationData,
} from "@/app/constants/personalData";
import BackToTopButton from "@/components/main/BackToTopButton";
import {
  HiAcademicCap,
  HiBriefcase,
  HiCheckBadge,
  HiMapPin,
  HiCalendar,
  HiArrowTopRightOnSquare,
  HiXMark,
  HiCheck,
} from "react-icons/hi2";

const CredentialsPage = () => {
  const metadata = useMetadata();
  const [activeTab, setActiveTab] = useState("all");
  const [selectedCert, setSelectedCert] = useState(null);

  const tabs = [
    {
      id: "all",
      label: "All",
      count: certificationsData.length + experienceData.length + educationData.length,
    },
    {
      id: "japan",
      label: "日本就活 (履歴書・自己PR)",
      count: "JLPT N2",
    },
    {
      id: "certs",
      label: "Certifications",
      count: certificationsData.length,
      icon: <HiCheckBadge className="text-base" />,
    },
    {
      id: "experience",
      label: "Experience",
      count: experienceData.length,
      icon: <HiBriefcase className="text-base" />,
    },
    {
      id: "education",
      label: "Education",
      count: educationData.length,
      icon: <HiAcademicCap className="text-base" />,
    },
  ];

  return (
    <>
      <Head>
        <title>{metadata.title || "Credentials & Experience | Tun Yar Zar Toe"}</title>
        {metadata.description && <meta name="description" content={metadata.description} />}
        {metadata.icon && <link rel="icon" href={metadata.icon.src} />}
      </Head>

      <section className="min-h-screen py-10 sm:py-14 px-4 sm:px-6 max-w-5xl mx-auto space-y-12">
        {/* Page Header */}
        <div className="space-y-6 border-b border-slate-200 dark:border-slate-800 pb-8">
          <div className="space-y-2">
            <p className="text-xs font-semibold text-secondary uppercase tracking-wider">
              Credentials &amp; Resume
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
              Certifications, Experience &amp; Education
            </h1>
            <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
              Verified certifications, work history in Myanmar and remote teams, education in Tokyo,
              and Japanese job-hunting profile matching my 履歴書 and 職務経歴書.
            </p>
          </div>

          {/* Factual Summary */}
          <div className="grid grid-cols-2 sm:grid-cols-4 border border-slate-200 dark:border-slate-800 rounded-xl divide-y sm:divide-y-0 sm:divide-x divide-slate-200 dark:divide-slate-800 bg-white dark:bg-slate-900/40">
            <div className="p-4">
              <div className="text-lg sm:text-xl font-bold text-secondary">JLPT N2</div>
              <div className="text-xs text-slate-500 dark:text-slate-400">Passed Dec 2025</div>
            </div>
            <div className="p-4">
              <div className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">Java 3級</div>
              <div className="text-xs text-slate-500 dark:text-slate-400">Passed Nov 2026</div>
            </div>
            <div className="p-4">
              <div className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">1 yr 4 mos</div>
              <div className="text-xs text-slate-500 dark:text-slate-400">Kumo Solutions + OJT</div>
            </div>
            <div className="p-4">
              <div className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">Mar 2028</div>
              <div className="text-xs text-slate-500 dark:text-slate-400">Tokyo IT College Grad</div>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                      : "bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                  <span
                    className={`text-[11px] px-1.5 py-0.5 rounded ${
                      isActive
                        ? "bg-white/20 dark:bg-slate-900/15"
                        : "bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* CONTENT SECTIONS */}
        <div className="space-y-14">
          {/* 1. CERTIFICATIONS */}
          {(activeTab === "all" || activeTab === "certs") && (
            <div className="space-y-6">
              <div className="flex items-center gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
                <HiCheckBadge className="text-xl text-secondary" />
                <div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                    Licenses &amp; Certifications
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                    Official examinations and training completions
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {certificationsData.map((cert) => (
                  <div
                    key={cert.id}
                    className="rounded-xl bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 p-5 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-3">
                        <span className="px-2.5 py-0.5 rounded-md text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700">
                          {cert.badge}
                        </span>
                        <span className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 font-mono">
                          <HiCalendar className="text-sm" />
                          {cert.date}
                        </span>
                      </div>

                      <h3 className="text-base font-bold text-slate-900 dark:text-white mb-0.5">
                        {cert.title}
                      </h3>
                      <p className="text-xs font-medium text-secondary mb-2">
                        {cert.japaneseTitle}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
                        {cert.issuer}
                      </p>
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                        {cert.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {cert.skills.map((skill, sIdx) => (
                          <span
                            key={sIdx}
                            className="px-2 py-0.5 rounded text-xs bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                      <span className="text-xs text-slate-400 dark:text-slate-500 font-mono">
                        {cert.credentialId}
                      </span>
                      <button
                        onClick={() => setSelectedCert(cert)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-secondary hover:underline"
                      >
                        <span>Details</span>
                        <HiArrowTopRightOnSquare className="text-xs" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 2. WORK EXPERIENCE */}
          {(activeTab === "all" || activeTab === "experience") && (
            <div className="space-y-6">
              <div className="flex items-center gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
                <HiBriefcase className="text-xl text-secondary" />
                <div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                    Work Experience &amp; Projects
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                    Roles listed on 履歴書 and 職務経歴書
                  </p>
                </div>
              </div>

              <div className="space-y-5">
                {experienceData.map((exp) => (
                  <div
                    key={exp.id}
                    className="rounded-xl bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 p-5 sm:p-6"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
                      <div className="flex items-start gap-3.5">
                        {exp.logo && (
                          <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex-shrink-0 p-1">
                            <Image
                              src={exp.logo}
                              alt={exp.company}
                              fill
                              className="object-contain p-1"
                            />
                          </div>
                        )}
                        <div>
                          <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                            {exp.role}
                          </h3>
                          <p className="text-sm font-medium text-secondary">
                            {exp.company}
                          </p>
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            {exp.companyJapanese}
                          </p>
                        </div>
                      </div>

                      <div className="sm:text-right text-xs text-slate-500 dark:text-slate-400 space-y-1">
                        <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-mono">
                          <HiCalendar className="text-secondary" />
                          <span>{exp.period}</span>
                        </div>
                        <div className="flex sm:justify-end items-center gap-1.5">
                          <HiMapPin />
                          <span>{exp.location}</span>
                          <span>·</span>
                          <span>{exp.duration}</span>
                        </div>
                      </div>
                    </div>

                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                      {exp.description}
                    </p>

                    <ul className="space-y-1.5 mb-4">
                      {exp.highlights.map((point, hIdx) => (
                        <li
                          key={hIdx}
                          className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 flex items-start gap-2 leading-relaxed"
                        >
                          <span className="text-secondary mt-0.5">•</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-100 dark:border-slate-800">
                      {exp.techStack.map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2.5 py-0.5 rounded-md text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 3. EDUCATION */}
          {(activeTab === "all" || activeTab === "education") && (
            <div className="space-y-6">
              <div className="flex items-center gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
                <HiAcademicCap className="text-xl text-secondary" />
                <div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                    Education
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                    Academic background in Myanmar and Tokyo
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {educationData.map((edu) => (
                  <div
                    key={edu.id}
                    className="rounded-xl bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 p-5 flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        {edu.logo && (
                          <div className="relative w-11 h-11 rounded-lg overflow-hidden bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex-shrink-0 p-1">
                            <Image
                              src={edu.logo}
                              alt={edu.school}
                              fill
                              className="object-contain p-1"
                            />
                          </div>
                        )}
                        <div>
                          <span className="text-xs font-medium text-secondary">
                            {edu.location}
                          </span>
                          <h3 className="text-base font-bold text-slate-900 dark:text-white">
                            {edu.school}
                          </h3>
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            {edu.schoolJapanese}
                          </p>
                        </div>
                      </div>

                      <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200/70 dark:border-slate-700/60">
                        <div className="font-semibold text-sm text-slate-900 dark:text-white">
                          {edu.degree}
                        </div>
                        <div className="text-xs text-secondary">{edu.degreeJapanese}</div>
                        <div className="flex items-center justify-between mt-2 text-xs text-slate-500 dark:text-slate-400">
                          <span className="font-mono">{edu.period}</span>
                          <span className="px-2 py-0.5 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-medium">
                            {edu.status}
                          </span>
                        </div>
                      </div>

                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {edu.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {edu.coursework.map((course, cIdx) => (
                        <span
                          key={cIdx}
                          className="px-2 py-0.5 rounded text-xs bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 4. JAPAN JOB HUNTING & SELF-PR */}
          {(activeTab === "all" || activeTab === "japan") && (
            <div id="japan-career" className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
                <div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                    日本就活プロフィール（履歴書・自己PR・志望動機）
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                    提出用履歴書（TUNYARZARTOE-(履歴書).pdf）に基づく記載内容
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <a
                    href="/TUNYARZARTOE-(履歴書).pdf"
                    download="履歴書＿トウンヤーザートー.pdf"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-white bg-secondary hover:bg-red-700 transition-colors"
                  >
                    <span>履歴書 PDF ダウンロード</span>
                  </a>
                </div>
              </div>

              {/* 3 Info Columns */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-5 rounded-xl bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 space-y-2">
                  <div className="text-xs font-semibold text-secondary uppercase">資格・語学</div>
                  <div className="text-base font-bold text-slate-900 dark:text-white">JLPT N2 · Java 3級</div>
                  <ul className="text-xs text-slate-600 dark:text-slate-300 space-y-1 leading-relaxed">
                    <li>• Java™プログラミング能力認定試験 3級（2026.11）</li>
                    <li>• Gemini 認定学生（2026.09）</li>
                    <li>• JLPT N2 合格（2025.12）</li>
                    <li>• 英語：技術資料読解・基本的な読み書き</li>
                    <li>• ミャンマー語：ネイティブ</li>
                  </ul>
                </div>

                <div className="p-5 rounded-xl bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 space-y-2">
                  <div className="text-xs font-semibold text-secondary uppercase">在留資格・現住所</div>
                  <div className="text-base font-bold text-slate-900 dark:text-white">東京都江東区大島（東大島駅）</div>
                  <ul className="text-xs text-slate-600 dark:text-slate-300 space-y-1 leading-relaxed">
                    <li>• 在留資格：留学</li>
                    <li>• 東京ITプログラミング＆会計専門学校 ITビジネス学科（2028年3月卒業見込み）</li>
                    <li>• 最寄り駅：都営新宿線 東大島駅</li>
                  </ul>
                </div>

                <div className="p-5 rounded-xl bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 space-y-2">
                  <div className="text-xs font-semibold text-secondary uppercase">希望職種・スキル</div>
                  <div className="text-base font-bold text-slate-900 dark:text-white">開発・プログラミング業務</div>
                  <ul className="text-xs text-slate-600 dark:text-slate-300 space-y-1 leading-relaxed">
                    <li>• フロント：React.js, Next.js, TypeScript</li>
                    <li>• バックエンド：Java, Spring Boot, C# (.NET Core), Node.js, Python</li>
                    <li>• DB：MySQL, SQL Server, MongoDB, Firebase</li>
                  </ul>
                </div>
              </div>

              {/* Self-PR & Motivation directly aligned with 履歴書 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="p-6 rounded-xl bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 space-y-3">
                  <h3 className="text-base font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2">
                    自己PR（自分の強み）
                  </h3>
                  <div className="space-y-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    <p>
                      私の強みは、Web開発の実務経験と、自分で課題を見つけ、解決に向けて最後まで取り組む力です。
                      これまでクモソリューションズ株式会社でジュニアソフトウェア開発者として働き、Evercomm SingaporeやCO2 Connect関連のプロジェクトに携わりました。
                    </p>
                    <p>
                      主にReact.jsを使ったフロントエンド開発を経験し、Node.jsによるバックエンド開発、Reduxを使った状態管理、MongoDBを使ったデータ管理にも携わってきました。また個人開発でも、Gemini APIを活用したCO2アプリや、ReactとMobXを使ったレシピアプリ、日本語学習アプリなどを開発しました。
                    </p>
                    <p>
                      開発中に分からないことがあっても、公式ドキュメントや技術情報を調べ、実際に試しながら解決することを大切にしています。これまで培ってきた技術力と自走力を活かし、新しい環境でも積極的に学びながら、チームやプロダクトの成長に貢献していきたいと考えています。
                    </p>
                  </div>
                </div>

                <div className="p-6 rounded-xl bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 space-y-3">
                  <h3 className="text-base font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2">
                    志望動機
                  </h3>
                  <div className="space-y-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    <p>
                      これまでのWeb開発の経験と技術力を活かしながら、さらに成長し、ユーザーや企業の課題を解決するシステムやサービスの開発に携わりたいと考えています。
                    </p>
                    <p>
                      React.jsを中心としたフロントエンド開発に加え、Node.js、Redux、MongoDBでの開発経験があり、Java、Python、C#についても学習・開発を行っています。個人開発でもポートフォリオサイトやWebサービスを企画・開発してきました。
                    </p>
                    <p>
                      今後はこれまでの経験を活かしながら新しい技術にも挑戦し、フロントエンドからバックエンドまで幅広く対応できるエンジニアを目指し、チームメンバーと協力しながら貢献したいと考えています。
                    </p>
                  </div>
                </div>
              </div>

              {/* Practical habits */}
              <div className="p-5 rounded-xl bg-slate-50/70 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800">
                <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3">
                  開発で意識していること
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                  <div className="flex items-start gap-2.5">
                    <HiCheck className="text-secondary text-base flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-slate-900 dark:text-white">公式ドキュメントに基づく調査</p>
                      <p className="text-slate-500 dark:text-slate-400 mt-0.5">
                        仕様やエラーの原因を公式情報で確認し、手を動かして検証します。
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <HiCheck className="text-secondary text-base flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-slate-900 dark:text-white">報連相とチーム連携</p>
                      <p className="text-slate-500 dark:text-slate-400 mt-0.5">
                        進捗や懸念点を早めに共有し、チーム開発を円滑に進めます。
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <HiCheck className="text-secondary text-base flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-slate-900 dark:text-white">保守しやすいコード設計</p>
                      <p className="text-slate-500 dark:text-slate-400 mt-0.5">
                        コンポーネント分割や責務の分離を意識して実装しています。
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Bottom CTA */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
              Interested in my profile?
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
              Based in Koto-ku, Tokyo (東大島駅). Available for interviews and internships.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 flex-shrink-0">
            <Link
              href="/contact"
              className="px-5 py-2.5 rounded-lg bg-secondary hover:bg-red-700 text-white font-semibold text-sm transition-colors"
            >
              Get in Touch
            </Link>
            <a
              href="/TUNYARZARTOE-(履歴書).pdf"
              download="履歴書＿トウンヤーザートー.pdf"
              className="px-5 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-semibold text-sm hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
            >
              Download 履歴書
            </a>
          </div>
        </div>
      </section>

      {/* Certificate Detail Modal */}
      {selectedCert && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="relative w-full max-w-lg rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-xl">
            <button
              onClick={() => setSelectedCert(null)}
              className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label="Close modal"
            >
              <HiXMark className="text-lg" />
            </button>

            <div className="space-y-4">
              <div>
                <span className="text-xs font-medium text-secondary">{selectedCert.badge}</span>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-1">
                  {selectedCert.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {selectedCert.japaneseTitle}
                </p>
              </div>

              <div className="rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 p-3 text-xs space-y-1.5">
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500 dark:text-slate-400">Issuer:</span>
                  <span className="font-medium text-slate-900 dark:text-white text-right">
                    {selectedCert.issuerShort}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500 dark:text-slate-400">Date:</span>
                  <span className="font-medium text-slate-900 dark:text-white">{selectedCert.date}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500 dark:text-slate-400">Credential ID:</span>
                  <span className="font-mono text-slate-900 dark:text-white">
                    {selectedCert.credentialId}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500 dark:text-slate-400">Status:</span>
                  <span className="font-medium text-emerald-600 dark:text-emerald-400">
                    {selectedCert.status} · {selectedCert.score}
                  </span>
                </div>
              </div>

              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {selectedCert.description}
              </p>

              <div className="flex flex-wrap gap-1.5">
                {selectedCert.skills.map((s, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded text-xs bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                  >
                    {s}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={() => setSelectedCert(null)}
                  className="px-4 py-2 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  Close
                </button>
                <a
                  href={selectedCert.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-white bg-secondary hover:bg-red-700 transition-colors"
                >
                  <span>Verify / View</span>
                  <HiArrowTopRightOnSquare />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      <BackToTopButton />
    </>
  );
};

export default CredentialsPage;
