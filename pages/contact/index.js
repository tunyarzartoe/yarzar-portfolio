import React, { useState } from "react";
import { HiArrowRight, HiEnvelope, HiPhone, HiMapPin, HiCheck } from "react-icons/hi2";
import { useMetadata } from "@/app/metaData";
import Head from "next/head";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { CircleLoader } from "react-spinners";
import SocialIcons from "@/components/SocialIcons";
import BackToTopButton from "@/components/main/BackToTopButton";

const Contact = () => {
  const metadata = useMetadata();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phNo: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("htunyarzar2001@gmail.com");
    setCopied(true);
    toast.info("Email copied to clipboard");
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await res.json();
      setLoading(false);

      if (result.success) {
        toast.success("Message sent successfully. I will reply soon.");
        setFormData({ name: "", email: "", phNo: "", message: "" });
      } else {
        toast.error("Failed to send message. Please email me directly.");
      }
    } catch (err) {
      setLoading(false);
      toast.error("Network error. Please email me directly.");
    }
  };

  const isFormValid = formData.name && formData.email && formData.message;

  return (
    <>
      <Head>
        <title>{metadata.title || "Contact | Tun Yar Zar Toe"}</title>
        {metadata.description && <meta name="description" content={metadata.description} />}
        {metadata.icon && <link rel="icon" href={metadata.icon.src} />}
      </Head>

      <section className="min-h-screen py-10 sm:py-14 px-4 sm:px-6 max-w-5xl mx-auto space-y-10">
        {/* Header */}
        <div className="space-y-2 border-b border-slate-200 dark:border-slate-800 pb-6">
          <p className="text-xs font-semibold text-secondary uppercase tracking-wider">
            Contact
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
            Get in Touch
          </h1>
          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
            Currently living in Koto-ku, Tokyo. Open to interviews, internships, and software engineering roles.
          </p>
        </div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Contact Info */}
          <div className="lg:col-span-5 space-y-5">
            <div className="p-6 rounded-xl bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 space-y-4">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Contact Information
              </h2>

              <div className="flex items-start gap-3 p-3.5 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/60">
                <HiEnvelope className="text-secondary text-lg mt-0.5 flex-shrink-0" />
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 uppercase font-medium">
                    Email
                  </div>
                  <a
                    href="mailto:htunyarzar2001@gmail.com"
                    className="text-sm font-semibold text-slate-900 dark:text-white truncate block hover:text-secondary transition-colors"
                  >
                    htunyarzar2001@gmail.com
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1 text-xs text-secondary font-medium mt-1 hover:underline"
                  >
                    {copied ? <HiCheck /> : null}
                    <span>{copied ? "Copied" : "Copy email"}</span>
                  </button>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/60">
                <HiPhone className="text-secondary text-lg mt-0.5 flex-shrink-0" />
                <div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 uppercase font-medium">
                    Phone (電話番号)
                  </div>
                  <a
                    href="tel:07089694368"
                    className="text-sm font-semibold text-slate-900 dark:text-white hover:text-secondary transition-colors"
                  >
                    070-8969-4368
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/60">
                <HiMapPin className="text-secondary text-lg mt-0.5 flex-shrink-0" />
                <div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 uppercase font-medium">
                    Location
                  </div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-white">
                    Koto-ku, Tokyo, Japan
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    東京都江東区大島（最寄り：東大島駅）
                  </div>
                </div>
              </div>

              <dl className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/60 space-y-2 text-xs">
                <div className="flex justify-between gap-2">
                  <dt className="text-slate-500 dark:text-slate-400">日本語能力</dt>
                  <dd className="font-semibold text-secondary">JLPT N2 合格</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-slate-500 dark:text-slate-400">在留資格</dt>
                  <dd className="font-medium text-slate-800 dark:text-slate-200">
                    留学（東京IT専門学校・2028年3月卒業見込み）
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-slate-500 dark:text-slate-400">希望職種</dt>
                  <dd className="font-medium text-slate-800 dark:text-slate-200">
                    開発・プログラミング業務
                  </dd>
                </div>
              </dl>

              <div className="p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                <span className="font-semibold text-slate-900 dark:text-white block mb-1">
                  採用ご担当者様へ
                </span>
                カジュアル面談・書類選考・インターン等に関するご連絡を歓迎しております。Zoom / Google Meetでのオンライン面談にも対応可能です。
              </div>

              <div className="pt-1">
                <div className="text-[11px] text-slate-500 dark:text-slate-400 uppercase font-medium mb-2">
                  Links
                </div>
                <SocialIcons />
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-xl bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800">
              <h2 className="text-base font-bold text-slate-900 dark:text-white mb-5">
                Send a Message
              </h2>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
                      Name <span className="text-secondary">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-3.5 py-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-secondary/40 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
                      Email <span className="text-secondary">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      placeholder="name@company.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-3.5 py-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-secondary/40 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
                    Phone Number (Optional)
                  </label>
                  <input
                    type="text"
                    name="phNo"
                    placeholder="Optional"
                    value={formData.phNo}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-secondary/40 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
                    Message <span className="text-secondary">*</span>
                  </label>
                  <textarea
                    name="message"
                    rows={6}
                    placeholder="Write your message here..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                    className="w-full px-3.5 py-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-secondary/40 text-sm resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={!isFormValid || loading}
                  className={`w-full py-3 rounded-lg font-semibold text-sm text-white flex items-center justify-center gap-2 transition-colors ${
                    isFormValid && !loading
                      ? "bg-secondary hover:bg-red-700 cursor-pointer"
                      : "bg-slate-400 dark:bg-slate-700 cursor-not-allowed opacity-70"
                  }`}
                >
                  {loading ? (
                    <>
                      <span>Sending...</span>
                      <CircleLoader color="#ffffff" size={16} />
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <HiArrowRight className="text-sm" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>

        <ToastContainer position="bottom-right" theme="colored" autoClose={4000} />
      </section>

      <BackToTopButton />
    </>
  );
};

export default Contact;
