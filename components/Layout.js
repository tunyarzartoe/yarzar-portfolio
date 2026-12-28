import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col justify-between bg-white dark:bg-[#0b0f17] text-slate-900 dark:text-slate-100 font-sans antialiased selection:bg-rose-600 selection:text-white transition-colors duration-200">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
