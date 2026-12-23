"use client";
import Loader from "./Loader";

// ליטוש: פינות גדולות יותר, כותרת ושורה צמודות, הבטחה קונקרטית, כפתור וואטסאפ משני, צהוב שטוח
const WA_URL = "https://wa.me/972533350910";

// נייד: כרטיס מיושר לימין באותו רוחב כמו "מי אנחנו?", כפתור "צרו קשר" רחב ולידו וואטסאפ עגול
const MobileCTA = () => (
  <div className="md:hidden relative w-5/6 mx-auto my-10 bg-[#092274] text-white rounded-[28px] overflow-hidden px-[26px] pt-[34px] pb-[26px] text-right">
    <div aria-hidden="true" className="absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(160deg, rgba(255,255,255,0.07), rgba(255,255,255,0) 45%)" }} />
    <div className="relative">
      <p className="text-[14px] font-bold text-[#FFC72C]">פגישת ייעוץ ללא עלות</p>
      <h2 className="mt-3 text-[3.75rem] leading-[0.86] font-bold text-white">דברו איתנו</h2>
      <p className="mt-3.5 text-[17.5px] leading-[1.5] text-white/85 max-w-[26ch]">
        רוצים לראות תוצאות כבר מהחודש הראשון? השאירו פרטים ונצא לדרך.
      </p>
      <div className="mt-[26px] flex gap-2.5">
        <a href="#contact" className="flex-1 inline-flex items-center justify-center h-[54px] rounded-[15px] font-bold text-[17px] bg-[#FFC72C] text-[#001c55]">
          צרו קשר
        </a>
        <a href={WA_URL} target="_blank" rel="noopener noreferrer" aria-label="וואטסאפ" className="flex-none inline-flex items-center justify-center w-[54px] h-[54px] rounded-[15px] bg-white text-[#1faa59]">
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M12 2.2a9.7 9.7 0 0 0-8.3 14.7L2.3 21.8l5-1.3A9.7 9.7 0 1 0 12 2.2zm0 17.6c-1.5 0-2.9-.4-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 19.8zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8.9c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.2.1-.1 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 2s.8 2.3 1 2.5c.1.2 1.7 2.6 4.1 3.6 1.5.7 2.1.7 2.9.6.5-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1l-.4-.3z" /></svg>
        </a>
      </div>
      <p className="mt-3.5 text-[13.5px] text-white/60">בלי התחייבות. אפשר גם בוואטסאפ.</p>
    </div>
  </div>
);

// מחשב: הכרטיס כמו שהוא היום
const DesktopCTA = () => (
  <div className="hidden md:block relative w-[90%] md:w-[70%] lg:w-[50%] mx-auto my-10 bg-[#092274] text-white rounded-[32px] min-h-[290px] md:h-[320px] overflow-hidden">
    <Loader />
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
          צרו קשר
        </a>
        <a href="https://wa.me/972533350910" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 h-12 rounded-xl font-bold border border-white/50 text-white transition-colors duration-200 hover:bg-white hover:text-[#001c55]">
          וואטסאפ
        </a>
      </div>
    </div>
  </div>
);

const CallToAction = () => (
  <>
    <MobileCTA />
    <DesktopCTA />
  </>
);
export default CallToAction;
