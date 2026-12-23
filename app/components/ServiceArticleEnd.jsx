import NextImage from "next/image";
import Link from "next/link";

// סוף מאמר בעמודי השירות: כפתור אמיתי לשיחה (במקום שורת "השאר פרטים" שלא הייתה לחיצה)
// ושני המאמרים האחרים של אותו שירות, באותו סגנון כרטיס כמו בעמוד המאמרים
const all = {
  sales: {
    name: "מכירות במיקור חוץ",
    base: "/services/sales-outsourcing",
    items: [
      { title: "שירותי מכירות במיקור חוץ, הפתרון החכם לעסקים שרוצים למכור יותר ולהתעסק פחות", image: "/images/articles/sales/1.avif" },
      { title: "איך בונים שיטת מכירה אפקטיבית בשירותי מכירות במיקור חוץ", image: "/images/articles/sales/2.avif" },
      { title: "איך בוחרים את איש המכירות הנכון לעסק שלך", image: "/images/articles/sales/3.avif" },
    ],
  },
  tele: {
    name: "טלמיטינג",
    base: "/services/Telemeeting",
    items: [
      { title: "טלמיטינג לעסקים קטנים: תיאום פגישות בלי כאב ראש, בלי בזבוז זמן", image: "/images/articles/telemeeting/1.avif" },
      { title: "תיאום פגישות ללקוחות קרים, כשגם שיחה לא צפויה יכולה להפוך להזדמנות עסקית", image: "/images/articles/telemeeting/2.avif" },
      { title: "תיאום פגישות מקצועי: לא רק יעילות, אלא תדמית עסקית מנצחת", image: "/images/articles/telemeeting/3.avif" },
    ],
  },
};

const ServiceArticleEnd = ({ service, current, cta }) => {
  const s = all[service];
  const more = s.items
    .map((a, i) => ({ ...a, href: `${s.base}/article-${i + 1}` }))
    .filter((_, i) => i + 1 !== current);
  return (
    <>
      {cta && (
        <div className="text-center mt-12">
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-8 h-14 font-bold rounded-xl text-lg bg-[#FFC72C] text-[#001c55] transition-transform duration-200 hover:-translate-y-0.5"
          >
            {cta}
          </a>
        </div>
      )}
      <ArticleMore title={`עוד על ${s.name}`} items={more} />
    </>
  );
};

export const ArticleMore = ({ title, items }) => (
  <section className="mt-16" aria-label={title}>
    <h2 className="text-[2.2rem] leading-none font-bold text-[#001c55] mb-6">{title}</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {items.map((a) => (
        <Link key={a.href} href={a.href} className="group block">
          <div className="relative h-44 rounded-xl overflow-hidden mb-3">
            <NextImage
              src={a.image}
              alt=""
              fill
              sizes="(max-width: 768px) 100vw, 400px"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
          <h3 className="text-lg font-bold text-[#001c55] leading-snug group-hover:underline">
            {a.title}
          </h3>
          {a.excerpt && <p className="text-gray-600 text-sm mt-1 line-clamp-2">{a.excerpt}</p>}
        </Link>
      ))}
    </div>
  </section>
);

export default ServiceArticleEnd;
