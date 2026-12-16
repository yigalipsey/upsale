"use client";

import React, { useEffect, useRef } from "react";
import "./sections.css";

const steps = [
  {
    title: "שיחת היכרות",
    description:
      "נפגשים, מכירים את העסק שלכם, מבינים את הצרכים והאתגרים, ומגדירים יחד את המטרות והציפיות.",
  },
  {
    title: "התאמה אישית",
    description:
      "בונים תסריטי שיחה מותאמים לעסק שלכם, מגדירים את קהל היעד, ומכינים את כל החומרים הנדרשים.",
  },
  {
    title: "יוצאים לדרך",
    description:
      "הצוות שלנו מתחיל לעבוד, מבצע שיחות מכירה, עוקב אחר תוצאות, ומדווח לכם על ההתקדמות.",
  },
  {
    title: "שיפור מתמיד",
    description:
      "מנתחים תוצאות, משפרים תהליכים, מתאימים אסטרטגיות, ומבטיחים תוצאות טובות יותר כל הזמן.",
  },
];

// הסקשן נעוץ למסך, והשלבים זזים לרוחב לפי הגלילה (בהשראת shiruziel.com)
const HowItWorks = () => {
  const secRef = useRef(null);
  const trackRef = useRef(null);
  const barRef = useRef(null);

  useEffect(() => {
    const sec = secRef.current;
    const track = trackRef.current;
    const bar = barRef.current;
    if (!sec || !track || !bar) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      track.querySelectorAll(".st").forEach((s) => s.classList.add("on"));
      return;
    }

    let frame = 0;
    let dist = 0;
    // כמה צריך להזיז את המסילה כדי שהשלב האחרון ייכנס כולו, כולל השוליים
    const measure = () => {
      const prev = track.style.transform;
      track.style.transform = "none";
      const tr = track.getBoundingClientRect();
      const last = track.lastElementChild.getBoundingClientRect();
      const padL = parseFloat(getComputedStyle(track).paddingLeft) || 0;
      dist = Math.max(0, tr.left + padL - last.left);
      track.style.transform = prev;
    };
    const update = () => {
      frame = 0;
      const hdr =
        parseFloat(getComputedStyle(sec).getPropertyValue("--us-hdr")) || 80;
      const r = sec.getBoundingClientRect();
      const span = sec.offsetHeight - (window.innerHeight - hdr);
      const p = Math.min(1, Math.max(0, (hdr - r.top) / Math.max(1, span)));
      track.style.transform = `translateX(${p * dist}px)`;
      const active = Math.min(
        steps.length - 1,
        Math.floor(p * steps.length * 0.999)
      );
      track
        .querySelectorAll(".st")
        .forEach((s, j) => s.classList.toggle("on", j === active));
      bar.style.width = `${p * 100}%`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const onResize = () => {
      measure();
      onScroll();
    };
    measure();
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      id="how"
      ref={secRef}
      className="us-sec us-how"
      aria-labelledby="how-title"
    >
      <div className="stage">
        <h2 id="how-title" className="us-k">
          איך זה <em>עובד?</em>
        </h2>
        <p className="sub">
          תהליך פשוט וברור שמביא תוצאות — מההיכרות הראשונה ועד לתוצאות המדידות
        </p>
        <ol
          className="track"
          ref={trackRef}
          style={{ listStyle: "none", margin: 0 }}
        >
          {steps.map((step, i) => (
            <li key={step.title} className={`st${i === 0 ? " on" : ""}`}>
              <div className="num us-k" aria-hidden="true">
                {i + 1}
              </div>
              <h3 className="us-k">{step.title}</h3>
              <p className="d">{step.description}</p>
            </li>
          ))}
        </ol>
        <div className="bar" aria-hidden="true">
          <i ref={barRef} />
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
