import React, { useEffect, useState } from "react";
import { FaArrowUp } from "react-icons/fa";

const BackToTopButton = () => {
  const [showTopBtn, setShowTopBtn] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    const handleScroll = () => {
      setShowTopBtn(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!showTopBtn) return null;

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      className="fixed bottom-6 right-6 bg-slate-900 dark:bg-white text-white dark:text-slate-900 border border-slate-700 dark:border-slate-300 p-2.5 rounded-lg shadow-sm hover:opacity-90 transition-opacity z-40"
    >
      <FaArrowUp size={16} />
    </button>
  );
};

export default BackToTopButton;
