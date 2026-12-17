"use client";
import Loader from "./Loader";
import CenteredRadialPattern from "./CenteredPattern";

// ליטוש: פינות גדולות יותר, כותרת ושורה צמודות, הבטחה קונקרטית, כפתור וואטסאפ משני, צהוב שטוח
const CallToAction = () => (
  <div className="relative w-[90%] md:w-[70%] lg:w-[50%] mx-auto my-10 bg-[#092274] text-white rounded-[32px] min-h-[290px] md:h-[320px] overflow-hidden">
    <div className="block md:hidden"><CenteredRadialPattern /></div>
    <div className="hidden md:block"><Loader /></div>
    <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-6">
      <h2 className="text-[2.6rem] md:text-[3.2rem] leading-[0.95] font-bold text-white">דברו איתנו</h2>
      <p className="text-lg md:text-[1.2rem] leading-snug text-white/90 mt-2">
        רוצים לראות תוצאות כבר מהחודש הראשון? השאירו פרטים ונצא לדרך.
      </p>
      <p className="mt-3 text-[15px] text-white/75">
        <span className="text-[#FFC72C] font-bold">פגישת ייעוץ ללא עלות</span> · בלי התחייבות
      </p>
      <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
        <a href="#contact" className="inline-flex items-center gap-2 px-7 h-12 rounded-xl font-bold bg-[#FFC72C] text-[#001c55] transition-transform duration-200 hover:-translate-y-0.5">
          צרו קשר <span aria-hidden>←</span>
        </a>
        <a href="https://wa.me/972533350910" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 h-12 rounded-xl font-bold border border-white/50 text-white transition-colors duration-200 hover:bg-white hover:text-[#001c55]">
          וואטסאפ
        </a>
      </div>
    </div>
  </div>
);
export default CallToAction;
