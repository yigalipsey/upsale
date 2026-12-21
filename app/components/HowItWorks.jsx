"use client";

import React, { useEffect, useRef } from "react";
import "./how-phone.css";
import markup from "./howPhoneMarkup";
import initHowPhone from "./howPhone";

// איך זה עובד? טלפון חוגה שהחוט שלו יורד דרך ארבעת השלבים עד הארנק, רק בגלילה
const HowItWorks = () => {
  const secRef = useRef(null);

  useEffect(() => initHowPhone(secRef.current), []);

  return (
    <section
      id="how"
      ref={secRef}
      className="hx hy1"
      aria-labelledby="how-title"
      dangerouslySetInnerHTML={{ __html: markup }}
    />
  );
};

export default HowItWorks;
