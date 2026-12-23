import React from "react";
import { ArticleMore } from "./ServiceArticleEnd";

const RelatedArticlesSection = ({ currentArticleId }) => {
  const allArticles = [
    {
      id: "sales-outsourcing-benefits",
      title: "שירותי מכירות במיקור חוץ: למה זה עדיף בשבילך",
      excerpt:
        "אם יש לך עסק, אתה בטח יודע עד כמה נושא המכירות קריטי להצלחה. השאלה הגדולה היא: האם כדאי להקים צוות מכירות פנימי ולשאת בכל העלויות והכאבים הכרוכים בזה, או לבחור בדרך חכמה יותר: שירותי מכירות במיקור חוץ?",
      href: "/articles/sales-outsourcing-benefits",
      image: "/images/articles/sales/1.avif",
    },
    {
      id: "why-our-sales-team-is-the-best",
      title: "מדוע אנשי המכירות שלנו הם הטובים ביותר בתעשייה",
      excerpt:
        "בעולם העסקי של היום, אין מקום לפשרות, מי שמוביל במכירות הוא מי שמביא את הניסיון, הידע והיכולות האישיות. אנחנו גאים לומר שהצוות שלנו לא רק טוב, אלא הכי טוב בתעשייה.",
      href: "/articles/why-our-sales-team-is-the-best",
      image: "/images/articles/sales/2.avif",
    },
    {
      id: "how-outsourcing-saves-money-and-resources",
      title: "איך מכירות במיקור חוץ חוסכות לעסק כסף ומשאבים",
      excerpt:
        "בעולם העסקי של היום, כל החלטה נמדדת לפי שתי שאלות עיקריות: כמה זה יעלה ו-איזה ערך זה ייתן. אחת ההחלטות החשובות ביותר שכל בעל עסק או מנהל מקבל היא איך לנהל את מערך המכירות.",
      href: "/articles/how-outsourcing-saves-money-and-resources",
      image: "/images/articles/sales/3.avif",
    },
    {
      id: "meeting-scheduling-outsourcing",
      title: "מהו תיאום פגישות במיקור חוץ ולמה זה משתלם לעסקים",
      excerpt:
        "תיאום פגישות במיקור חוץ הוא שירות שבו חברה חיצונית מתמחה לוקחת על עצמה את כל תהליך יצירת הקשר הראשוני עם לקוחות פוטנציאליים, עד לתיאום פגישה עם נציג המכירות שלך.",
      href: "/articles/meeting-scheduling-outsourcing",
      image: "/images/articles/telemeeting/1.avif",
    },
    {
      id: "5-reasons-meeting-scheduling-generates-more-deals",
      title: "5 סיבות למה תיאום פגישות במיקור חוץ מייצר יותר עסקאות",
      excerpt:
        'רבים חושבים שתיאום פגישות הוא "שלב טכני", אבל בפועל זהו שלב קריטי שיכול לקבוע אם תהיה לך פגישה איכותית, או שלא תהיה פגישה בכלל. לכן יותר ויותר עסקים בוחרים במודל של תיאום פגישות במיקור חוץ.',
      href: "/articles/5-reasons-meeting-scheduling-generates-more-deals",
      image: "/images/articles/telemeeting/2.avif",
    },
  ];

  // הסר את המאמר הנוכחי מהרשימה
  const relatedArticles = allArticles
    .filter((article) => article.id !== currentArticleId)
    .slice(0, 2);

  return (
    <div className="max-w-4xl mx-auto">
      <ArticleMore
        title="מאמרים נוספים שיכולים לעניין אותך"
        items={relatedArticles}
      />
    </div>
  );
};

export default RelatedArticlesSection;
