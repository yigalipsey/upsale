"use client";

import React, { useState } from "react";
import NextImage from "next/image";
import "./sections.css";

const articles = [
  {
    id: 1,
    title: "שירותי מכירות במיקור חוץ – למה זה עדיף בשבילך",
    readTime: "5 דקות קריאה",
    category: "מיקור חוץ",
    image: "/images/articles/sales/1.avif",
    slug: "sales-outsourcing-benefits",
  },
  {
    id: 2,
    title: "מדוע אנשי המכירות שלנו הם הטובים ביותר בתעשייה",
    readTime: "4 דקות קריאה",
    category: "צוות מכירות",
    image: "/images/articles/sales/2.avif",
    slug: "why-our-sales-team-is-the-best",
  },
  {
    id: 3,
    title: "איך מכירות במיקור חוץ חוסכות לעסק כסף ומשאבים",
    readTime: "5 דקות קריאה",
    category: "חיסכון בעלויות",
    image: "/images/articles/sales/3.avif",
    slug: "how-outsourcing-saves-money-and-resources",
  },
  {
    id: 4,
    title: "מהו תיאום פגישות במיקור חוץ ולמה זה משתלם לעסקים",
    readTime: "3 דקות קריאה",
    category: "תיאום פגישות",
    image: "/images/articles/telemeeting/1.avif",
    slug: "meeting-scheduling-outsourcing",
  },
  {
    id: 5,
    title: "5 סיבות למה תיאום פגישות במיקור חוץ מייצר יותר עסקאות",
    readTime: "4 דקות קריאה",
    category: "תיאום פגישות",
    image: "/images/articles/telemeeting/2.avif",
    slug: "5-reasons-meeting-scheduling-generates-more-deals",
  },
];

const shown = articles.slice(0, 3);
const categories = [...new Set(shown.map((a) => a.category))];

// כותרת ענקית, סינון לפי נושא, וכרטיסים גבוהים בדואוטון (בהשראת zalgirioarena.lt)
const ArticlesSection = () => {
  const [cat, setCat] = useState("");

  return (
    <section className="us-sec us-art" dir="rtl" aria-labelledby="articles-title">
      {/* מסנן דואוטון: כחול כהה עד קרם, נעלם במעבר עכבר */}
      <svg
        width="0"
        height="0"
        style={{ position: "absolute" }}
        aria-hidden="true"
        focusable="false"
      >
        <filter id="us-duo" colorInterpolationFilters="sRGB">
          <feColorMatrix
            type="matrix"
            values=".3 .59 .11 0 0 .3 .59 .11 0 0 .3 .59 .11 0 0 0 0 0 1 0"
          />
          <feComponentTransfer>
            <feFuncR type="table" tableValues="0 1" />
            <feFuncG type="table" tableValues="0.11 0.906" />
            <feFuncB type="table" tableValues="0.333 0.639" />
          </feComponentTransfer>
        </filter>
      </svg>

      <div className="us-wrap">
        <h2 id="articles-title" className="us-k">
          מאמרים
        </h2>

        <div className="chips" role="group" aria-label="סינון לפי נושא">
          <button
            type="button"
            aria-pressed={cat === ""}
            onClick={() => setCat("")}
          >
            הכל
          </button>
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={cat === c}
              onClick={() => setCat(c)}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="g">
          {shown
            .filter((a) => !cat || a.category === cat)
            .map((a) => (
              <a key={a.id} className="c" href={`/articles/${a.slug}`}>
                <div className="ph">
                  <NextImage
                    src={a.image}
                    alt={a.title}
                    fill
                    className="us-duo"
                    sizes="(max-width: 760px) 100vw, 33vw"
                  />
                </div>
                <span className="cat">{a.category}</span>
                <h3>{a.title}</h3>
                <span className="t">{a.readTime}</span>
              </a>
            ))}
        </div>

        <a className="all us-k" href="/articles">
          כל המאמרים ({articles.length}) ←
        </a>
      </div>
    </section>
  );
};

export default ArticlesSection;
