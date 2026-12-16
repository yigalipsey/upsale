"use client";

import React, { useState } from "react";
import "./sections.css";

const faqs = [
  {
    question: "איך השירות שלכם עוזר לי לייצר יותר מכירות בפחות זמן?",
    answer:
      "אנחנו לוקחים את כל תהליך המכירה על עצמנו — משיחות עם לידים ועד סגירת עסקאות. אתה מתפנה להתמקד בניהול ופיתוח העסק, בזמן שאנחנו מייצרים לך תוצאות.",
  },
  {
    question: "מה מבדל אתכם מסוכנויות אחרות בתחום המכירות?",
    answer:
      "אנחנו לא רק מגייסים אנשי מכירות — אנחנו מפעילים צוותים מנוסים, עם שיטה מוכחת, תסריטי שיחה מותאמים, ודוחות מדויקים. כל פעולה אצלנו נמדדת ומבוססת תוצאה.",
  },
  {
    question: "תוך כמה זמן אפשר לראות תוצאות מהשירות שלכם?",
    answer:
      "לקוחות רבים מתחילים לראות פגישות איכותיות ותנועה בעסק כבר תוך שבועיים. אנחנו עובדים מהר, מדויק, ובשקיפות מלאה — בלי הבטחות ריקות.",
  },
  {
    question: "האם השירות מתאים גם לעסק קטן בלי מחלקת מכירות?",
    answer:
      "בהחלט. השירות שלנו בנוי במיוחד לעסקים שאין להם צוות מכירות פנימי. אנחנו עובדים לפי מודל גמיש, בלי התחייבות למשרה מלאה ובלי עלויות קבועות.",
  },
  {
    question: "איך אתם יודעים למכור את השירות שלי כאילו אתם חלק מהעסק?",
    answer:
      "אנחנו מתחילים ממיפוי מדויק של העסק שלך, בונים תסריט שיחה מותאם אישית, ומכשירים את הצוות שלנו לדבר בשפה שלך — כאילו הם עובדים אצלך.",
  },
  {
    question: "איך אתם מתמודדים עם התנגדויות של לקוחות פוטנציאליים?",
    answer:
      "אנשי המכירות שלנו מיומנים בהתמודדות עם התנגדויות. הם יודעים לשאול נכון, להקשיב, ולהוביל את הלקוח להבנה אמיתית של הערך שאתה מציע.",
  },
  {
    question: "האם אתם עובדים גם עם לידים קרים שלא ביקשו שיחה?",
    answer:
      "כן. אנחנו מתמחים בטלמיטינג ללקוחות קרים — יודעים איך לייצר עניין, לבנות אמון, ולהוביל לפגישה גם בשיחה לא צפויה.",
  },
  {
    question: "איך אני יודע שהשירות באמת עובד? יש מדדים ברורים?",
    answer:
      "בוודאי. כל שיחה מתועדת, כל ליד נבחן, וכל תהליך נמדד. אתה מקבל דוחות, תובנות, והוכחות בשטח — לא תחושות.",
  },
  {
    question: "מה קורה אם אני רוצה לשנות כיוון או להתאים את השירות תוך כדי?",
    answer:
      "אנחנו גמישים לחלוטין. יש לך מנהל פרויקט אישי, ואנחנו מבצעים התאמות שוטפות לפי הצרכים שלך — בלי בירוקרטיה ובלי עיכובים.",
  },
  {
    question: "איך מתחילים לעבוד איתכם בפועל?",
    answer:
      "פשוט משאירים פרטים. אנחנו יוצרים קשר, מבינים את הצרכים שלך, בונים תוכנית פעולה — ומתחילים לייצר תוצאות תוך ימים.",
  },
];

// כותרת ענקית, עמודת צד עם הזמנה לשיחה, ורשימה עם ריבוע צהוב ליד השאלה הפתוחה (בהשראת charterflightsupport.com)
const FaqSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="faq" className="us-sec us-faq" aria-labelledby="faq-title">
      <div className="us-wrap">
        <h2 id="faq-title" className="us-k">
          שאלות הוגנות
        </h2>
        <div className="cols">
          <div className="aside">
            <p>לא מצאתם את השאלה שלכם? דברו איתנו, נענה בשיחה.</p>
            <a className="us-btn-y" href="#contact">
              לשיחת ייעוץ ומידע נוסף
            </a>
          </div>
          <div className="list">
            {faqs.map((faq, index) => {
              const open = activeIndex === index;
              return (
                <div key={index} className={`q${open ? " open" : ""}`}>
                  <button
                    type="button"
                    className="q-btn"
                    id={`faq-question-${index}`}
                    onClick={() => setActiveIndex(open ? null : index)}
                    aria-expanded={open}
                    aria-controls={`faq-answer-${index}`}
                  >
                    <span className="sq" aria-hidden="true" />
                    <span className="tt">{faq.question}</span>
                    <span className="ic" aria-hidden="true">
                      +
                    </span>
                  </button>
                  <div
                    className="ans"
                    id={`faq-answer-${index}`}
                    role="region"
                    aria-labelledby={`faq-question-${index}`}
                  >
                    <div>
                      <p>{faq.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
