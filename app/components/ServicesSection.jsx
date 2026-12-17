import NextImage from "next/image";
import Link from "next/link";
import "./services.css";

// למי זה מתאים + מה מקבלים בפועל (מתוך עמודי השירות), טקסט מיושר לימין,
// והכפתור יוצא מהכרטיס אל חריץ בפינה התחתונה
const services = [
  {
    title: "שירותי מכירות במיקור חוץ",
    forWhom: "לעסקים שיש להם לידים, ואין מי שיסגור אותם",
    gets: [
      ["צוות מכירה מקצועי", "מעל 10 שנות ניסיון, B2B ו-B2C"],
      ["בנק שעות", "בלי התחייבות למשרה מלאה, מתחילים בקטן"],
      ["שיטה מדודה", "כל שלב נבדק ונמדד"],
    ],
    cta: "איך עובד מיקור חוץ למכירות",
    image: "/images/articles/sales/3.avif",
    link: "/services/sales-outsourcing",
  },
  {
    title: "שירותי טלמיטינג",
    forWhom: "לעסקים שרוצים יומן מלא בפגישות עם לקוחות מתאימים",
    gets: [
      ["תיאום פגישות איכותיות", "עם לקוחות פוטנציאליים"],
      ["בניית אמון בטלפון", "וסגירת עסקאות כבר בשיחה"],
      ["בנק שעות", "משלמים לפי מה שצריך"],
    ],
    cta: "איך עובד תיאום הפגישות",
    image: "/images/articles/sales/1.avif",
    link: "/services/Telemeeting",
  },
];

const ServicesSection = () => (
  <section id="services" className="py-16 px-6 lg:px-24 font-rubik bg-white">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-3xl lg:text-4xl font-bold text-[#001c55] mb-3">השירותים שלנו</h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          אנו מציעים שירותי מכירות מקצועיים המותאמים במיוחד לעסקים קטנים ובינוניים
        </p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {services.map((s) => (
          <Link key={s.link} href={s.link} className="group relative bg-[#eef3fc] rounded-[28px] overflow-hidden flex flex-col text-right">
            <div className="relative h-[220px] overflow-hidden">
              <NextImage src={s.image} alt={s.title} fill sizes="(max-width:1024px) 100vw, 600px" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
            </div>
            <div className="p-7 lg:p-8 pb-[96px] lg:pb-[96px] flex flex-col flex-grow">
              <h3 className="text-2xl font-bold text-[#001c55]">{s.title}</h3>
              <p className="text-[#092274]/70 mt-1">{s.forWhom}</p>
              <p className="text-sm font-bold text-[#001c55] mt-6 mb-2">מה מקבלים בפועל</p>
              <ul className="space-y-2">
                {s.gets.map(([b, t]) => (
                  <li key={b} className="flex gap-2 text-gray-700 leading-relaxed">
                    <span className="text-[#d9a400] font-bold" aria-hidden>✓</span>
                    <span><b className="text-[#001c55]">{b}</b> – {t}</span>
                  </li>
                ))}
              </ul>
            </div>
            {/* החריץ: בצבע הרקע של הסקשן, והכפתור יושב בו מחוץ לכרטיס */}
            <div className="svc-notch absolute bottom-0 left-0 pt-3.5 pr-3.5 bg-white rounded-tr-[24px]">
              <span className="inline-flex items-center gap-2 px-6 h-12 rounded-xl font-bold text-white bg-[#092274] group-hover:bg-[#001c55] transition-colors">
                {s.cta} <span aria-hidden className="transition-transform group-hover:-translate-x-1">←</span>
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  </section>
);
export default ServicesSection;
