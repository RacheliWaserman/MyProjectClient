import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./About.css";

const images = [
  "/images/pic_1.jpg",
  "/images/pic_2.jpg",
  "/images/pic_3.jpg",
  "/images/pic_4.jpg",
  "/images/pic_5.jpg",
  "/images/pic_6.jpg",
  "/images/pic_7.jpg",
  "/images/לובי1.jpg",
];

export default function About() {
  const navigate = useNavigate();
  const [index, setIndex] = useState(0);

  const next = () => {
    setIndex((prev) => (prev + 1) % images.length);
  };

  const prev = () => {
    setIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="page">
      <div className="container">
        <div className="title">ברגר פרויקטים בירושלים</div>

        <div className="subtitle">
          יזמות, תכנון וניהול פרויקטים ברמה גבוהה בירושלים
        </div>

        <div className="text">
          חברת ברגר פועלת בתחום הנדל״ן היוקרתי ומתמחה בפרויקטים מורכבים
          המשלבים תכנון אדריכלי מוקפד וביצוע איכותי.
        </div>

        <div className="text">
          כל פרויקט מתבצע תוך הקפדה על סטנדרטים גבוהים, עמידה בלוחות זמנים
          וליווי אישי של הלקוח לאורך כל הדרך.
        </div>

        <div className="text">
          אנו מאמינים בשקיפות מלאה, חשיבה לטווח ארוך ויצירת ערך אמיתי
          לכל פרויקט שאנו מובילים.
        </div>

        <div className="text">
          השילוב בין ניסיון מקצועי, צוות איכותי ותכנון מדויק מאפשר לנו
          להוביל פרויקטים ברמה הגבוהה ביותר בירושלים.
        </div>

        {/* ===== carousel ===== */}
        <div className="carouselWrap">
          <img src={images[index]} className="image" />

          <button className="btn left" onClick={prev}>‹</button>
          <button className="btn right" onClick={next}>›</button>

          <div className="dots">
            {images.map((_, i) => (
              <div
                key={i}
                className={`dot ${i === index ? "activeDot" : ""}`}
              />
            ))}
          </div>
        </div>

        <button className="button" onClick={() => navigate("/")}>
          דף הבית
        </button>
      </div>
    </div>
  );
}