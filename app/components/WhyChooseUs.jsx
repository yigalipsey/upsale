"use client";
import { useEffect } from "react";

// ליטוש: שלושת היתרונות בפס כחול אחד במקום שלושה כרטיסים עם צל,
// האייקונים בצבעי האתר, "UPSALE?" על סימון צהוב
const items = [
  { icon: "https://cdn.lordicon.com/bmhttwyu.json", title: "ייעוץ וליווי אישי",
    text: "הצוות שלנו מתמחה בהתאמת תהליכי מכירה אישיים שממוקדים בתוצאות. אנו מלווים אתכם יד ביד לאורך כל הדרך." },
  { icon: "https://cdn.lordicon.com/tetzmwxb.json", title: "מקצועיות",
    text: "לכל אחד מאנשי המכירות שלנו יש מעל ל-10 שנות ניסיון במכירות. כולם אנשים בעלי יכולת ביטוי מאוד גבוהה ורצון עצום לספק תוצאות." },
  { icon: "https://cdn.lordicon.com/boconccx.json", title: "מהירות",
    text: "אנחנו אלופים בלספק תוצאות מהירות (לפעמים אפילו מהיום הראשון) בזכות הניסיון העשיר של אנשי הצוות שלנו." },
];

const WhyChooseUs = () => {
  useEffect(() => {
    if (document.querySelector('script[src*="lordicon.js"]')) return;
    const s = document.createElement("script");
    s.src = "https://cdn.lordicon.com/lordicon.js";
    s.async = true;
    document.body.appendChild(s);
  }, []);
  return (
    <section className="font-rubik py-14 px-6 lg:px-24 bg-[#f9f9ff]">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-center text-[2.4rem] md:text-[3rem] leading-none font-bold text-[#001c55] mb-10">
          למה לבחור ב-<span dir="ltr" className="bg-[#FFC72C] px-1.5 inline-block">UPSALE?</span>
        </h2>
        <div className="bg-[#001c55] rounded-[28px] px-7 py-10 lg:px-14 lg:py-14 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12 text-right">
          {items.map((it) => (
            <div key={it.title}>
              <lord-icon src={it.icon} trigger="loop" delay="1500" colors="primary:#ffc72c,secondary:#ffffff" style={{ width: "56px", height: "56px", display: "block" }}></lord-icon>
              <h3 className="text-xl font-bold text-white mt-4 mb-2">{it.title}</h3>
              <p className="text-[15px] leading-[1.8] text-white/75 max-w-[36ch]">{it.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default WhyChooseUs;
