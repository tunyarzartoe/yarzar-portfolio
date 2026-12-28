import React from "react";
import Head from "next/head";
import Link from "next/link";
import { useMetadata } from "@/app/metaData";
import BackToTopButton from "@/components/main/BackToTopButton";
import {
  HiArrowRight,
  HiDocumentText,
  HiEnvelope,
  HiCheckBadge,
} from "react-icons/hi2";
import { FaGithub } from "react-icons/fa";

const Testimonials = () => {
  const metadata = useMetadata();

  return (
    <>
      <Head>
        <title>References &amp; Verification | Tun Yar Zar Toe</title>
        {metadata.icon && <link rel="icon" href={metadata.icon.src} />}
      </Head>

      <section className="min-h-[75vh] py-12 sm:py-16 px-4 sm:px-6 max-w-4xl mx-auto space-y-10">
        <div className="space-y-3 border-b border-slate-200 dark:border-slate-800 pb-6">
          <p className="text-xs font-semibold text-secondary uppercase tracking-wider">
            References &amp; Verification
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
            Verification &amp; Documents
          </h1>
          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
            Rather than displaying unverified quotes, all work history, certifications, and project code
            can be verified directly through my official documents and public repositories.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 space-y-3">
            <HiDocumentText className="text-2xl text-secondary" />
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              履歴書 &amp; 職務経歴書 (Resume &amp; Work History)
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Full timeline covering Kumo Solutions (Evercomm Singapore / CO2 Connect), Host Myanmar OJT,
              YSK Japanese Language School, and Tokyo IT Programming &amp; Accounting College.
            </p>
            <div className="pt-1 flex flex-wrap gap-3">
              <a
                href="/TUNYARZARTOE-(履歴書).pdf"
                download="履歴書＿トウンヤーザートー.pdf"
                className="text-xs font-semibold text-secondary hover:underline"
              >
                Download 履歴書 (PDF) →
              </a>
              <Link href="/credentials" className="text-xs font-semibold text-slate-700 dark:text-slate-300 hover:underline">
                View Credentials →
              </Link>
            </div>
          </div>

          <div className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 space-y-3">
            <HiCheckBadge className="text-2xl text-secondary" />
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Certificates &amp; GitHub Code
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Official Java Level 3 certificate PDF, JLPT N2/N3/N4 results, Gemini Certified Student
              record, and live source code on GitHub.
            </p>
            <div className="pt-1 flex flex-wrap gap-3">
              <a
                href="/java3_certificate.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-secondary hover:underline"
              >
                Java 3級 Certificate (PDF) →
              </a>
              <a
                href="https://github.com/tunyarzartoe"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:underline"
              >
                <FaGithub /> GitHub →
              </a>
            </div>
          </div>
        </div>

        <div className="p-6 sm:p-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 space-y-3">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            採用担当者様へ（リファレンス・成績証明書について）
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            選考過程における過去のプロジェクト詳細、専門学校の成績証明書・出席証明、および資格証明書のご提示が必要な場合は、面談時またはお問い合わせフォームよりお気軽にお知らせください。
          </p>
          <div className="pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-white font-semibold text-xs sm:text-sm bg-secondary hover:bg-red-700 transition-colors"
            >
              <HiEnvelope />
              <span>Contact / お問い合わせ</span>
              <HiArrowRight className="text-xs" />
            </Link>
          </div>
        </div>
      </section>

      <BackToTopButton />
    </>
  );
};

export default Testimonials;
