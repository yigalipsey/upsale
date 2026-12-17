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

      // סוגרים את התפריט ומשחררים את נעילת הגלילה לפני הגלילה,
      // אחרת בנייד הגלילה נעצרת כשהתפריט נסגר והדף לא זז
      setIsMenuOpen(false);
      document.body.classList.remove("menu-open");

      const element = document.getElementById(href.substring(1));
      if (element) {
        // גובה ה-navbar + מרווח נוסף לניווט מדויק
        const navHeight = window.innerWidth >= 768 ? 120 : 100;
        const elementPosition =
          element.getBoundingClientRect().top + window.scrollY - navHeight;
        requestAnimationFrame(() => {
          window.scrollTo({
            top: elementPosition,
            behavior: "smooth",
          });
        });
      }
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

  // רק הקישורים בלי "צור קשר", שמופיע ככפתור הצהוב
  const links = navItems.filter((item) => item.href !== "#contact");

  const PhoneIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
      <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" />
    </svg>
  );

  const renderLogo = (small = false) => (
    <Link href="/" className="flex-shrink-0 flex items-center gap-2" aria-label="Upsale, לעמוד הבית">
      <NextImage
        src="/images/smal-logo.avif"
        alt="Upsale Logo"
        width={120}
        height={40}
        className={`${small ? "h-7" : "h-8"} w-auto brightness-0 invert`}
        priority
      />
      <span className={`text-white font-bold tracking-[0.06em] whitespace-nowrap ${small ? "text-[17px]" : "text-xl"}`}>
        UPSALE
      </span>
    </Link>
  );

  const renderNavLink = ({ item, className, activeClass, idleClass, onClick }) => {
    const cls = `${className} ${isActive(item.href) && !item.href.startsWith("#") ? activeClass : idleClass}`;
    return item.href.startsWith("#") ? (
      <button
        key={item.href}
        type="button"
        onClick={() => {
          handleSmoothScroll(item.href);
          onClick && onClick();
        }}
        className={cls}
        aria-label={`ניווט ל${item.label}`}
      >
        {item.label}
      </button>
    ) : (
      <Link
        key={item.href}
        href={item.href}
        aria-current={isActive(item.href) ? "page" : undefined}
        className={cls}
        onClick={onClick}
      >
        {item.label}
      </Link>
    );
  };

  return (
    <nav
      className="fixed left-0 right-0 z-40 top-3 md:top-[14px]"
      role="navigation"
      aria-label="ניווט ראשי"
    >
      <style jsx global>{`
        body.menu-open {
          overflow: hidden !important;
        }
      `}</style>

      {/* פס כחול באותו רוחב כמו ההירו. עם בורדר לבן */}
      <div className="w-5/6 mx-auto h-[58px] md:h-[68px] bg-[#092274] rounded-xl flex items-center gap-3 md:gap-10 px-4 md:pr-[14px] md:pl-7 border-2 border-white">
        {/* נייד: כפתור התפריט בצד ימין */}
        <button
          onClick={() => setIsMenuOpen(true)}
          className="md:hidden flex flex-col items-start gap-[5px] py-2 px-0.5"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          aria-label="פתח/סגור תפריט ניווט"
        >
          <span className="block w-[22px] h-0.5 bg-white rounded" />
          <span className="block w-[14px] h-0.5 bg-white rounded" />
        </button>
        <div className="hidden md:block">
          {renderLogo()}
        </div>
        <div className="md:hidden">
          {renderLogo(true)}
        </div>

        {/* קישורים - מחשב */}
        <div className="hidden md:flex items-center gap-6 lg:gap-[30px] mx-auto">
          {links.map((item) =>
            renderNavLink({
              item,
              className: "text-base transition-colors whitespace-nowrap",
              activeClass: "text-[#FAD02C] font-bold",
              idleClass: "text-white/70 font-medium hover:text-white",
            })
          )}
        </div>

        {/* כפתור צהוב - מחשב */}
        <button
          onClick={() => handleSmoothScroll("#contact")}
          className="hidden md:inline-flex flex-shrink-0 items-center h-11 px-5 rounded-[9px] bg-[#FAD02C] text-[#001c55] font-bold hover:bg-[#ffd84d] transition-colors"
        >
          לשיחת ייעוץ
        </button>

        {/* נייד: כפתור שיחה */}
        <div className="md:hidden mr-auto flex items-center gap-3">
          <a
            href="tel:0533350910"
            className="h-[38px] px-[14px] rounded-lg bg-[#FAD02C] text-[#001c55] font-bold text-sm flex items-center gap-1.5"
          >
            <PhoneIcon />
            שיחה
          </a>
        </div>
      </div>

      {/* תפריט נייד: נפתח בתוך הפס הכחול */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-[#001c55]/45 md:hidden"
            onClick={(e) => {
              if (e.target === e.currentTarget) setIsMenuOpen(false);
            }}
            role="dialog"
            aria-modal="true"
            aria-label="תפריט ניווט"
          >
            <motion.div
              initial={{ height: 58 }}
              animate={{ height: "auto" }}
              exit={{ height: 58 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="absolute top-3 left-[8.333%] right-[8.333%] bg-[#092274] rounded-xl border-2 border-white px-[18px] overflow-hidden text-white"
            >
              <div className="h-[58px] flex items-center justify-between">
                {renderLogo(true)}
                <button
                  onClick={() => setIsMenuOpen(false)}
                  className="font-bold text-[15px]"
                >
                  סגירה
                </button>
              </div>
              <div className="flex flex-col items-start pt-3.5 pb-5" style={{ fontFamily: "var(--font-display)" }}>
                {links.map((item) =>
                  renderNavLink({
                    item,
                    className: "text-[40px] leading-[1.2] font-bold text-right [font-family:var(--font-display)]",
                    activeClass: "text-[#FAD02C]",
                    idleClass: "text-white",
                    onClick: () => setIsMenuOpen(false),
                  })
                )}
              </div>
              <button
                onClick={() => {
                  handleSmoothScroll("#contact");
                  setIsMenuOpen(false);
                }}
                className="w-full h-[54px] rounded-[10px] bg-[#FAD02C] text-[#001c55] font-bold text-[17px]"
              >
                לשיחת ייעוץ
              </button>
              <a href="tel:0533350910" className="block text-center mt-3.5 mb-[22px] font-medium text-white/80">
                או התקשרו: <span dir="ltr">053-335-0910</span>
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default NewNavbar;
