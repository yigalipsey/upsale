"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import NextImage from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const NewNavbar = () => {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.classList.add("menu-open");
      return () => document.body.classList.remove("menu-open");
    }
  }, [isMenuOpen]);

  const handleSmoothScroll = (href) => {
    if (href.startsWith("#")) {
      // אם אנחנו לא בדף הבית, עבור לדף הבית עם הקישור
      if (pathname !== "/") {
        window.location.href = `/${href}`;
        return;
      }

      const element = document.getElementById(href.substring(1));
      if (element) {
        // גובה ה-navbar + מרווח נוסף לניווט מדויק
        const navHeight = window.innerWidth >= 768 ? 120 : 100;
        const elementPosition = element.offsetTop - navHeight;
        window.scrollTo({
          top: elementPosition,
          behavior: "smooth",
        });
      }
      setIsMenuOpen(false);
    }
  };

  // העמוד הנוכחי מודגש בנב-בר
  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const navItems = [
    { href: "/", label: "בית" },
    { href: "#about", label: "אודות" },
    { href: "#services", label: "שירותים" },
    { href: "/articles", label: "מאמרים" },
    { href: "#faq", label: "שאלות נפוצות" },
    { href: "#contact", label: "צור קשר" },
  ];

  return (
    <nav
      className="fixed left-0 right-0 z-40 top-0 bg-white/90 backdrop-blur-sm border-b border-[#092274]/20 transition-all duration-300"
      role="navigation"
      aria-label="ניווט ראשי"
    >
      <style jsx global>{`
        body.menu-open {
          overflow: hidden !important;
        }
      `}</style>

      <div className="w-[90%] md:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* כפתור המובייל - בצד ימין */}
        <div className="md:hidden absolute top-1/2 right-4 -translate-y-1/2 z-[9999]">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2 text-[#092274] border border-[#092274] hover:bg-[#092274]/10 rounded-lg transition-colors"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label="פתח/סגור תפריט ניווט"
          >
            <div className="w-6 h-6 flex flex-col justify-center items-center">
              <span
                className={`block w-5 h-0.5 bg-[#092274] transition-all duration-300 ${
                  isMenuOpen ? "rotate-45 translate-y-1" : ""
                }`}
              />
              <span
                className={`block w-5 h-0.5 bg-[#092274] transition-all duration-300 mt-1 ${
                  isMenuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block w-5 h-0.5 bg-[#092274] transition-all duration-300 mt-1 ${
                  isMenuOpen ? "-rotate-45 -translate-y-1" : ""
                }`}
              />
            </div>
          </button>
        </div>

        {/* לוגו במובייל - במרכז */}
        <div className="md:hidden absolute left-4 top-1/2 -translate-y-1/2 z-[9999] flex items-center justify-center">
          <Link href="/" className="flex-shrink-0 flex items-center gap-2">
            <span className="text-[#092274] font-bold text-lg whitespace-nowrap font-sans">
              UPSALE
            </span>
            <NextImage
              src="/images/smal-logo.avif"
              alt="Upsale Logo"
              width={120}
              height={40}
              className="h-10 w-auto"
              priority
            />
          </Link>
        </div>

        <div className="flex pb-2 justify-between items-center h-14 md:h-16">
          {/* לוגו - בצד שמאל (דסקטופ בלבד) */}
          <Link
            href="/"
            className="flex-shrink-0 hidden md:flex items-center gap-2"
          >
            <span className="text-[#092274] font-bold text-xl whitespace-nowrap font-sans">
              UPSALE
            </span>
            <NextImage
              src="/images/smal-logo.avif"
              alt="Upsale Logo"
              width={120}
              height={40}
              className="h-8 w-auto"
              priority
            />
          </Link>

          {/* ניווט דסקטופ - במרכז */}
          <div className="hidden md:flex items-center justify-center flex-1">
            <div className="flex items-center space-x-reverse space-x-8 rtl">
              {/* "צור קשר" כבר מופיע ככפתור בצד, אז לא חוזרים עליו ברשימה */}
              {navItems.filter((item) => item.href !== "#contact").map((item) =>
                item.href.startsWith("#") ? (
                  <button
                    key={item.href}
                    onClick={() => handleSmoothScroll(item.href)}
                    className="text-base font-medium transition-colors hover:text-[#001c55] text-[#092274]"
                    aria-label={`ניווט ל${item.label}`}
                  >
                    {item.label}
                  </button>
                ) : (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={`text-base transition-colors hover:text-[#001c55] text-[#092274] ${
                      isActive(item.href) ? "font-bold" : "font-medium"
                    }`}
                  >
                    {item.label}
                  </Link>
                )
              )}
            </div>
          </div>

          {/* צד ימין - כפתור יצירת קשר */}
          <div className="hidden md:flex items-center space-x-3">
            <button
              onClick={() => handleSmoothScroll("#contact")}
              className="inline-flex items-center justify-center px-4 py-2 font-medium text-[#092274] border border-[#092274] rounded-lg hover:bg-[#092274] hover:text-white transition-all duration-200"
            >
              צור קשר
            </button>
          </div>
        </div>

        {/* ניווט מובייל */}
        <AnimatePresence mode="wait">
          {isMenuOpen && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ type: "tween", duration: 0.3, ease: "easeOut" }}
              className="fixed inset-0 z-50 bg-white md:hidden min-h-screen"
              onClick={(e) => {
                if (e.target === e.currentTarget) {
                  setIsMenuOpen(false);
                }
              }}
              role="dialog"
              aria-modal="true"
              aria-labelledby="mobile-menu-title"
            >
              <motion.div
                initial="hidden"
                animate="visible"
                exit="exit"
                variants={{
                  hidden: {},
                  visible: {
                    transition: {
                      delayChildren: 0.1,
                      staggerChildren: 0.08,
                    },
                  },
                  exit: {
                    transition: {
                      staggerChildren: 0.05,
                      staggerDirection: -1,
                    },
                  },
                }}
                className="flex flex-col w-full min-h-screen px-6 py-8 justify-center"
              >
                {navItems.map((item, index) => (
                  <motion.li
                    key={item.href}
                    variants={{
                      hidden: { opacity: 0, x: 30 },
                      visible: { opacity: 1, x: 0 },
                      exit: { opacity: 0, x: 30 },
                    }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="w-full mb-6 list-none"
                  >
                    {item.href.startsWith("#") ? (
                      <button
                        onClick={() => {
                          handleSmoothScroll(item.href);
                          setIsMenuOpen(false);
                        }}
                        className="flex items-center justify-center w-full px-6 py-4 text-lg font-medium text-[#092274] transition-colors border-b-2 border-[#092274]/20 hover:text-[#001c55]"
                        aria-label={`ניווט ל${item.label}`}
                      >
                        <span>{item.label}</span>
                      </button>
                    ) : (
                      <Link
                        href={item.href}
                        className="flex items-center justify-center w-full px-6 py-4 text-lg font-medium text-[#092274] transition-colors border-b-2 border-[#092274]/20 hover:text-[#001c55]"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        <span>{item.label}</span>
                      </Link>
                    )}
                  </motion.li>
                ))}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};

export default NewNavbar;
