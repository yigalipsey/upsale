// ליטוש: המשפט הראשון בכל פסקה מודגש, שורות קצרות יותר וריווח גדול יותר,
// סיום במשפט אחד גדול ובכפתור לשיחת ייעוץ, האיור יוצא לקצה הקופסה
const paras = [
  ["מכירות במיקור חוץ הן הפתרון האולטימטיבי לעסקים שמחפשים להגדיל את המכירות שלהם ביעילות וללא מאמץ נוסף.",
   "במקום להתעסק בגיוס, הכשרה וניהול של צוותי מכירות פנימיים, אנו מספקים צוות מקצועי וממוקד מטרה, שמביא תוצאות מוכחות בזמן קצר."],
  ["היתרון העיקרי של שירותי מיקור חוץ הוא המומחיות שלנו במכירות.",
   "אנחנו מתמקדים במכירות בלבד – כך שאנשי המכירות שלנו מיומנים בלנהל את כל תהליך המכירה, מהתקשרות ראשונית ועד לסגירת העסקה ואפילו בניהול קשר מתמשך עם הלקוח."],
  ["Upsale היא חברה שמביאה איתה את כל הכלים, המשאבים והניסיון הדרושים לניהול תהליכי מכירה מורכבים.",
   "צוותי המכירות שלנו עובדים מסביב לשעון כדי להפוך לידים ללקוחות נאמנים ולספק לך שקט נפשי – כך שתוכל להתמקד בניהול העסק שלך."],
];

const AboutOutsourcing = () => (
  <section className="bg-[#E9EAEC] w-5/6 mx-auto mt-10 rounded-[28px] font-rubik overflow-hidden">
    <div className="flex flex-col lg:flex-row items-stretch">
      <div className="lg:w-[58%] px-7 py-10 lg:px-16 lg:py-16 text-right">
        <h2 className="text-[2.3rem] lg:text-[3rem] leading-[1.02] font-bold text-[#001c55] mb-7 text-center lg:text-right">
          למה מיקור חוץ<br className="hidden lg:block" /> הוא הבחירה הנכונה עבורך
        </h2>
        {paras.map(([lead, rest]) => (
          <p key={lead} className="text-base text-gray-700 leading-[1.85] mb-4 max-w-[60ch]">
            <b className="text-[#001c55]">{lead}</b> {rest}
          </p>
        ))}
        <p className="text-base text-gray-700 leading-[1.85] mb-4 max-w-[60ch]">
          <b className="text-[#001c55]">עם מיקור חוץ, אתם מקבלים צוות מכירות מקצועי ללא הצורך להתעסק בניהול תפעולי.</b>
        </p>
        <p className="font-display text-[2rem] lg:text-[2.5rem] leading-[1.05] text-[#001c55] font-bold mt-8 max-w-[22ch]">
          פשוט תנו לנו לנהל את המכירות – ואנחנו נביא את התוצאות.
        </p>
        <a href="#contact" className="mt-6 inline-flex items-center gap-2 px-7 h-12 rounded-xl font-bold bg-[#FFC72C] text-[#001c55] transition-transform duration-200 hover:-translate-y-0.5">
          לשיחת ייעוץ <span aria-hidden>←</span>
        </a>
      </div>
      <div className="lg:w-[42%] flex items-end justify-center lg:justify-start bg-[#dfe1e6] lg:rounded-r-[28px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/344.svg" alt="צוות מיקור חוץ מקצועי - Upsale" className="w-[86%] lg:w-[110%] max-w-none lg:-ml-10" loading="lazy" />
      </div>
    </div>
  </section>
);
export default AboutOutsourcing;
