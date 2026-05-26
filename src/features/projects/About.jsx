import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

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

  const styles = {
    page: {
      direction: "rtl",
      minHeight: "100vh",
      background: "#f5f6f8",
      fontFamily:
        '"Assistant", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      padding: "60px 20px",
    },

    container: {
      maxWidth: "1100px",
      margin: "0 auto",
      textAlign: "center",
    },

    title: {
      fontSize: "3.5rem",
      fontWeight: 900,
      color: "#111",
      marginBottom: "10px",
    },

    subtitle: {
      fontSize: "1.25rem",
      color: "#222",
      marginBottom: "30px",
      lineHeight: 1.8,
      fontWeight: 500,
    },

    text: {
      fontSize: "1.05rem",
      color: "#333",
      lineHeight: 2,
      marginBottom: "14px",
    },

    /* ===== carousel ===== */
    carouselWrap: {
      marginTop: "50px",
      position: "relative",
    },

    image: {
      width: "100%",
      height: "420px",
      objectFit: "cover",
      borderRadius: "16px",
      boxShadow: "0 15px 35px rgba(0,0,0,0.15)",
      transition: "0.4s ease",
    },

    btn: {
      position: "absolute",
      top: "50%",
      transform: "translateY(-50%)",
      background: "rgba(0,0,0,0.5)",
      color: "#fff",
      border: "none",
      padding: "10px 14px",
      cursor: "pointer",
      borderRadius: "10px",
      fontSize: "18px",
    },

    left: { left: "10px" },
    right: { right: "10px" },

    dots: {
      marginTop: "12px",
      display: "flex",
      justifyContent: "center",
      gap: "6px",
    },

    dot: {
      width: "8px",
      height: "8px",
      borderRadius: "50%",
      background: "#bbb",
    },

    activeDot: {
      background: "#1f6f6f",
    },

    button: {
      marginTop: "40px",
      padding: "12px 24px",
      borderRadius: "10px",
      border: "none",
      cursor: "pointer",
      fontWeight: 700,
      color: "#fff",
      background: "#1f6f6f",
    },
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <div style={styles.title}>ברגר פרויקטים בירושלים</div>

        <div style={styles.subtitle}>
          יזמות, תכנון וניהול פרויקטים ברמה גבוהה בירושלים
        </div>

        {/* ===== מלל מורחב ===== */}
        <div style={styles.text}>
          חברת ברגר פועלת בתחום הנדל״ן היוקרתי ומתמחה בפרויקטים מורכבים
          המשלבים תכנון אדריכלי מוקפד וביצוע איכותי.
        </div>

        <div style={styles.text}>
          כל פרויקט מתבצע תוך הקפדה על סטנדרטים גבוהים, עמידה בלוחות זמנים
          וליווי אישי של הלקוח לאורך כל הדרך.
        </div>

        <div style={styles.text}>
          אנו מאמינים בשקיפות מלאה, חשיבה לטווח ארוך ויצירת ערך אמיתי
          לכל פרויקט שאנו מובילים.
        </div>

        <div style={styles.text}>
          השילוב בין ניסיון מקצועי, צוות איכותי ותכנון מדויק מאפשר לנו
          להוביל פרויקטים ברמה הגבוהה ביותר בירושלים.
        </div>

        {/* ===== דפדוף תמונות ===== */}
        <div style={styles.carouselWrap}>
          <img src={images[index]} style={styles.image} />

          <button style={{ ...styles.btn, ...styles.left }} onClick={prev}>
            ‹
          </button>

          <button style={{ ...styles.btn, ...styles.right }} onClick={next}>
            ›
          </button>

          <div style={styles.dots}>
            {images.map((_, i) => (
              <div
                key={i}
                style={{
                  ...styles.dot,
                  ...(i === index ? styles.activeDot : {}),
                }}
              />
            ))}
          </div>
        </div>

        <button style={styles.button} onClick={() => navigate("/")}>
          דף הבית
        </button>
      </div>
    </div>
  );
}