import NextImage from "next/image";
import CountUp from "./CountUp";

// ליטוש: משפט פתיחה גדול, פחות הדגשות, שורת מספרים, תמונה צמודה לקצה הקופסה
const AboutUs = () => (
  <section
    id="about"
    className="anchor flex flex-col lg:flex-row items-stretch bg-blue-50 rounded-[28px] overflow-hidden my-8 mx-auto w-5/6 font-rubik text-right"
  >
    <div className="lg:w-1/2 p-7 lg:p-14 flex flex-col justify-center">
      <h2 className="text-[2.6rem] lg:text-[3.4rem] leading-none text-[#001c55] font-bold mb-5">
        מי אנחנו?
      </h2>
      <p className="text-[1.3rem] lg:text-[1.55rem] leading-[1.45] text-[#001c55] font-medium mb-5 max-w-[34ch]">
        ב-Upsale אנחנו מתמחים בהגדלת מכירות לעסקים קטנים ובינוניים, באמצעות תיאום
        פגישות וסגירת עסקאות במיקור חוץ.
      </p>
      <p className="text-[15px] lg:text-base text-gray-700 leading-[1.8] mb-3 max-w-[56ch]">
        עם ניסיון של מעל עשור, אנחנו יודעים בדיוק איך להפוך מתעניינים ללקוחות
        משלמים. הצוות שלנו כולל אנשי מכירות מהשורה הראשונה, עם ניסיון בכל סוגי
        המכירות, B2B ו-B2C, שמבינים את האתגרים של עסקים קטנים ויודעים לייצר תוצאות
        בשטח.
      </p>
      <p className="text-[15px] lg:text-base text-gray-700 leading-[1.8] max-w-[56ch]">
        <span className="font-bold text-[#001c55]">אנחנו לא מציעים פתרונות גנריים.</span>{" "}
        כל לקוח מקבל אסטרטגיה מותאמת אישית, תסריטי שיחה מדויקים וניהול שוטף שמביא
        תוצאות.
      </p>
      <dl className="flex gap-10 lg:gap-14 mt-8">
        <div>
          <dt className="sr-only">שנות ניסיון</dt>
          <dd className="font-display text-[3.4rem] lg:text-[4rem] leading-none text-[#092274] font-bold">
            <CountUp to={10} prefix="+" />
          </dd>
          <dd className="text-sm text-gray-600 mt-1">שנות ניסיון במכירות</dd>
        </div>
        <div>
          <dt className="sr-only">עסקים</dt>
          <dd className="font-display text-[3.4rem] lg:text-[4rem] leading-none text-[#092274] font-bold">
            <CountUp to={40} prefix="+" />
          </dd>
          <dd className="text-sm text-gray-600 mt-1">עסקים שהגדילו מכירות</dd>
        </div>
      </dl>
    </div>
    <div className="lg:w-1/2 relative min-h-[260px]">
      <NextImage
        src="/images/aboutus.avif"
        alt="צוות Upsale - מומחי מכירות במיקור חוץ"
        fill
        sizes="(max-width: 1024px) 100vw, 50vw"
        className="object-cover lg:rounded-r-[28px]"
      />
    </div>
  </section>
);
export default AboutUs;
