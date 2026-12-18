"use client";

import React from "react";
import NextImage from "next/image";
import { useForm, ValidationError } from "@formspree/react";
import { useRouter } from "next/navigation";
import Logo from "../../public/images/upsale-logo-withname.avif";
import ConversionTracker from "./ConversionTracker";

const field =
  "w-full h-[52px] px-4 rounded-xl border border-[#092274]/20 bg-white text-[#001c55] focus:outline-none focus:border-[#FFC72C] focus:ring-2 focus:ring-[#FFC72C]/40 transition";
const label = "block text-sm font-bold mb-1.5 text-right text-[#001c55]";

const WaIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden className="flex-shrink-0">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
  </svg>
);

// הפוטר: לוגו, שורה, וואטסאפ ואימייל גדולים, ניווט וקרדיט
const FooterInfo = () => (
  <div className="w-full flex flex-col items-center text-center mt-16">
    <NextImage
      src={Logo}
      alt="Upsale Logo"
      width={120}
      height={40}
      className="mx-auto brightness-0 invert"
      priority
    />
    <p className="text-[15px] text-white/80 mt-6 max-w-[46ch]">
      תן לנו לקחת את המכירות שלך קדימה — עם תהליך מוכח, צוותים מנוסים, ותשוקה להצלחה
    </p>
    <div className="flex flex-col md:flex-row gap-4 md:gap-12 mt-10">
      <a href="https://wa.me/972533350910" target="_blank" rel="noopener noreferrer" className="group">
        <span className="block text-sm text-white/60">וואטסאפ</span>
        <span className="block text-[1.5rem] font-bold group-hover:text-[#FFC72C] transition-colors" dir="ltr">
          053-335-0910
        </span>
      </a>
      <a href="mailto:office@upsaleil.com" className="group">
        <span className="block text-sm text-white/60">אימייל</span>
        <span className="block text-[1.5rem] font-bold group-hover:text-[#FFC72C] transition-colors">
          office@upsaleil.com
        </span>
      </a>
    </div>
    <nav className="flex flex-wrap gap-x-7 gap-y-2 justify-center mt-10 text-sm text-white/80">
      <a href="#home" className="hover:text-[#FFC72C]">דף הבית</a>
      <a href="#about" className="hover:text-[#FFC72C]">אודות</a>
      <a href="#faq" className="hover:text-[#FFC72C]">שאלות נפוצות</a>
      <a href="#contact" className="hover:text-[#FFC72C]">יצירת קשר</a>
    </nav>
    <span className="flex items-center justify-center gap-2 text-xs text-white/50 mt-10">
      עוצב ופותח על ידי
      <a
        href="https://www.bizcraftil.com/he"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center hover:opacity-80 transition-opacity"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/bizcraft-logo.avif" alt="BIZCRAFT" className="h-4 w-auto brightness-0 invert" />
      </a>
    </span>
  </div>
);

const card =
  "lg:w-3/4 lg:mx-auto mt-[-140px] w-full bg-white text-[#092274] rounded-[28px] border border-[#FFC72C] shadow-[0_24px_60px_rgba(0,28,85,0.18)] p-7 lg:p-12";

// topBg: צבע הרקע של הסקשן שמעל, כדי שהרווח מאחורי ראש הכרטיס יהיה באותו צבע
const FooterWithContact = ({ topBg = "transparent" }) => {
  const [state, handleSubmit] = useForm("mrballpk");
  const router = useRouter();

  // אם הטופס נשלח בהצלחה, עבור לדף התודה
  React.useEffect(() => {
    if (state.succeeded) {
      if (typeof window !== "undefined" && window.upsaleConversionTracker) {
        window.upsaleConversionTracker.trackFormSubmission("contact_form", "footer_section");
      } else if (typeof window !== "undefined" && window.gtag) {
        window.gtag("event", "form_submit", {
          event_category: "Lead Generation",
          event_label: "Contact Form Submitted",
          form_name: "contact_form",
          form_location: "footer_section",
        });
        window.gtag("event", "generate_lead", {
          event_category: "Lead",
          event_label: "Contact Form Lead",
          value: 1,
          currency: "ILS",
        });
      }
      router.push("/thank-you");
    }
  }, [state.succeeded, router]);

  const trackStart = () => {
    if (typeof window !== "undefined" && window.upsaleConversionTracker) {
      window.upsaleConversionTracker.trackFormStart("contact_form", "footer_section");
    } else if (typeof window !== "undefined" && window.gtag) {
      window.gtag("event", "form_start", {
        event_category: "Lead Generation",
        event_label: "Contact Form Button Clicked",
        form_name: "contact_form",
        form_location: "footer_section",
      });
    }
  };

  return (
    <>
      {!state.succeeded && <ConversionTracker />}
      <div className="pt-20" style={{ background: topBg }}>
      <section id="contact" className="relative font-rubik bg-[#092274] text-white py-16 px-6 lg:px-24">
        <div className="max-w-7xl mx-auto flex flex-col">
          <div className={card}>
            {state.succeeded ? (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-[#092274] mx-auto"></div>
              </div>
            ) : (
              <>
                <h2 className="text-[2.4rem] lg:text-[3rem] leading-none font-bold text-center">צור קשר</h2>
                <p className="text-center text-gray-600 mt-2 mb-8">השאירו פרטים ונחזור אליכם בהקדם</p>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className={label} htmlFor="name">שם מלא *</label>
                      <input type="text" id="name" name="name" required className={field} />
                    </div>
                    <div>
                      <label className={label} htmlFor="phone">טלפון *</label>
                      <input type="tel" id="phone" name="phone" required className={field} />
                    </div>
                    <div>
                      <label className={label} htmlFor="email">אימייל *</label>
                      <input type="email" id="email" name="email" required className={field} />
                      <ValidationError prefix="אימייל" field="email" errors={state.errors} className="text-red-500 text-sm mt-1" />
                    </div>
                  </div>
                  <div>
                    <label className={label} htmlFor="message">הודעה</label>
                    <textarea id="message" name="message" rows="3" className={`${field} h-auto py-3`} />
                    <ValidationError prefix="הודעה" field="message" errors={state.errors} className="text-red-500 text-sm mt-1" />
                  </div>
                  <div className="flex flex-col md:flex-row gap-3">
                    <button
                      type="submit"
                      disabled={state.submitting}
                      onClick={trackStart}
                      className="w-full md:flex-1 h-14 rounded-xl bg-[#092274] hover:bg-[#001c55] text-white font-bold text-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {state.submitting ? "שולח..." : "אני רוצה שיחזרו אליי"}
                    </button>
                    <a
                      href="https://wa.me/972533350910"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="שלח הודעה בוואטסאפ"
                      className="w-full md:w-[36%] h-14 shrink-0 rounded-xl border-2 border-[#25D366] text-[#1a8f47] font-bold text-lg flex items-center justify-center gap-2 hover:bg-[#25D366] hover:text-white transition-colors"
                    >
                      <WaIcon /> שלח וואטסאפ
                    </a>
                  </div>
                  <p className="text-[13px] text-gray-500 text-center">בלי התחייבות. הפרטים משמשים רק כדי לחזור אליכם.</p>
                  {state.errors && state.errors.length > 0 && (
                    <div className="p-3 bg-red-100 border border-red-400 text-red-700 rounded-xl">
                      <p className="text-sm font-bold">שגיאה בשליחת הטופס:</p>
                      <ul className="text-sm mt-1">
                        {state.errors.map((error, index) => (
                          <li key={index}>{error.message}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </form>
              </>
            )}
          </div>
          <FooterInfo />
        </div>
      </section>
      </div>
    </>
  );
};

export default FooterWithContact;
