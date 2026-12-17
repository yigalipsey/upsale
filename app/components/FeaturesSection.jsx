"use client";
import { useEffect, useRef, useState } from "react";
import NextImage from "next/image";

// ליטוש: כותרת בשני משקלים, מספר 1/2/3 גדול, מסגרת דקה במקום רקע אפור וצל,
// הכרטיס שבמרכז המסך מלא והאחרים מעומעמים
const cards = [
  { title: "תוצאות ראשונות כבר בשלבים הראשונים", image: "/images/itronot/2.avif",
    description: "אנחנו לא מבטיחים קסמים, אבל אנחנו כן מבטיחים תהליך שמייצר תוצאה — מהר, מדויק, ובשקיפות מלאה." },
  { title: "צוות מקצועי עם ניסיון מוכח", image: "/images/itronot/3.avif",
    description: "אנשי מכירות שיודעים לדבר עם לקוחות, להתמודד עם התנגדויות, ולסגור עסקאות — לא תיאוריה, אלא ניסיון מהשטח." },
  { title: "תוצאות מדידות ומוכחות", image: "/images/itronot/4.avif",
    description: "כל שיחה מתועדת, כל ליד נבחן, וכל תהליך נמדד. אתה מקבל דוחות, תובנות, והוכחות בשטח — לא תחושות." },
];

const FeaturesSection = () => {
  const refs = useRef([]);
  const [active, setActive] = useState(-1);
  useEffect(() => {
    if (window.innerWidth < 1024) return; // במובייל כל הכרטיסים מלאים
    const onScroll = () => {
      const mid = window.innerHeight / 2;
      let best = 0, bestD = Infinity;
      refs.current.forEach((el, i) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        const d = Math.abs(r.top + r.height / 2 - mid);
        if (d < bestD) { bestD = d; best = i; }
      });
      setActive(best);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className="py-10 md:py-20 px-6 lg:px-24 font-rubik">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div className="relative">
          <div className="lg:sticky lg:top-56 text-center lg:text-right">
            <h2 className="text-[#092274] leading-[1.02] mb-4">
              <span className="block text-[1.9rem] lg:text-[2.6rem] font-normal" style={{ fontFamily: "var(--font-body)" }}>מה מבדיל אותנו</span>
              <span className="block text-[3.2rem] lg:text-[4.4rem] font-bold">מהאחרים.</span>
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-7 max-w-[34ch] mx-auto lg:mx-0">
              יותר מ־40 עסקים קטנים כבר הגדילו מכירות בעזרת Upsale — כך אנחנו עושים את זה
            </p>
            <a href="#contact" className="hidden lg:inline-flex items-center gap-2 px-8 h-14 font-bold text-lg rounded-xl bg-[#092274] text-white hover:bg-[#001c55] transition-colors">
              צור קשר לקביעת פגישת ייעוץ ללא עלות <span aria-hidden>←</span>
            </a>
          </div>
        </div>
        <div className="space-y-8">
          {cards.map((c, i) => (
            <div key={i} ref={(el) => (refs.current[i] = el)}
              className="rounded-[24px] border-[1.5px] border-[#092274]/20 bg-white overflow-hidden transition-opacity duration-500"
              style={{ opacity: active === -1 || active === i ? 1 : 0.6 }}>
              <NextImage src={c.image} alt={c.title} width={600} height={400} sizes="(max-width:1024px) 100vw, 600px" className="w-full h-auto" />
              <div className="p-7 flex gap-5 items-start text-right">
                <span className="font-display text-[3.6rem] leading-[0.8] font-bold text-[#092274] shrink-0 min-w-[1.6rem] text-center">{i + 1}</span>
                <div>
                  <h3 className="text-xl font-bold text-[#092274] mb-2">{c.title}</h3>
                  <p className="text-gray-700 leading-relaxed">{c.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default FeaturesSection;
