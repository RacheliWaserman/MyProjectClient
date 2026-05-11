import React, { useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const images = [
  "/images/pic_1.jpg",
  "/images/pic_2.jpg",
  "/images/pic_3.jpg",
  "/images/pic_4.jpg",
  "/images/pic_5.jpg",
  "/images/pic_6.jpg",
  "/images/pic_7.jpg",
  "/images/לובי1.jpg",
  "/images/לובי3.jpg",
  "/images/לובי9.jpg",
  "/images/pic_1.jpg",
  "/images/pic_2.jpg",
  "/images/pic_3.jpg",
  "/images/pic_4.jpg",
  "/images/pic_5.jpg",
  "/images/pic_6.jpg",
  "/images/pic_7.jpg",
  "/images/לובי1.jpg",
  "/images/לובי3.jpg",
  "/images/לובי9.jpg",
  "/images/pic_1.jpg",
  "/images/pic_2.jpg",
  "/images/pic_3.jpg",
  "/images/pic_4.jpg",
];

const About = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const cardsRef = useRef([]);

  useEffect(() => {
    const handleScroll = () => {
      cardsRef.current.forEach((card, idx) => {
        if (!card) return;
        const speed = 0.3 + idx * 0.05;
        const offset = window.scrollY * speed;
        card.style.transform = `translateY(${offset}px)`;
      });
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const styles = {
    page: {
      minHeight: "100vh",
      padding: "40px 20px",
      backgroundColor: "#fff",
      fontFamily: '"Assistant", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      direction: "rtl",
    },
    header: {
      textAlign: "center",
      marginBottom: "40px",
      animation: "fadeIn 1s ease-in-out",
    },
    h1: {
      fontSize: "2.5rem",
      color: "#030303",
      marginBottom: "12px",
    },
    p: {
      fontSize: "1.2rem",
      color: "#222121",
      maxWidth: "800px",
      margin: "0 auto 20px auto",
      lineHeight: 1.7,
    },
    contact: {
      fontSize: "1rem",
      color: "#444",
      marginTop: "10px",
    },
    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
      gap: "24px",
      marginTop: "40px",
    },
    card: {
      position: "relative",
      height: "400px",
      borderRadius: "16px",
      overflow: "hidden",
      backgroundSize: "cover",
      backgroundPosition: "center",
      boxShadow: "0 8px 18px rgba(0,0,0,0.15)",
      transition: "transform 0.6s ease, box-shadow 0.4s ease",
      willChange: "transform",
      opacity: 0,
      animation: "fadeInCard 0.8s forwards",
    },
    overlay: {
      position: "absolute",
      inset: 0,
      background: "linear-gradient(to top, rgba(46,170,170,0.9), rgba(0,122,122,0.5))",
      color: "#ffffff",
      display: "flex",
      flexDirection: "column",
      justifyContent: "flex-end",
      alignItems: "center",
      padding: "20px",
      border: "2px solid #e8ca6a",
      boxSizing: "border-box",
      opacity: 0,
      transition: "opacity 0.6s ease",
      textAlign: "center",
    },
    h2: {
      margin: 0,
      marginBottom: "6px",
      fontSize: "1.4rem",
    },
    pOverlay: {
      margin: 0,
      fontSize: "1rem",
    },
    homeButton: {
      marginTop: "20px",
      padding: "10px 20px",
      fontSize: "1rem",
      border: "none",
      borderRadius: "8px",
      cursor: "pointer",
      transition: "background-color 0.3s ease",
      color: "#fff",
    },
    keyframes: `
      @keyframes fadeIn {
        0% { opacity:0; transform: scale(0.95); }
        100% { opacity:1; transform: scale(1); }
      }
      @keyframes fadeInCard {
        0% { opacity:0; transform: translateY(30px); }
        100% { opacity:1; transform: translateY(0); }
      }
    `,
  };

  // צבע הכפתור תלוי אם הדף פעיל
  const homeButtonStyle = {
    ...styles.homeButton,
    backgroundColor: location.pathname === "/" ? "#e8ca6a" : "#2aa3a3", // זהב או ירוק
  };

  return (
    <div style={styles.page}>
      <style>{styles.keyframes}</style>
      <header style={styles.header}>
        <h1 style={styles.h1}>ברגר – פרויקטים בירושלים</h1>
        <p style={styles.p}>
          חברת "ברגר" מובילה ביזמות ושיווק פרויקטים בירושלים כבר מעל עשור, עם דגש על איכות, חדשנות ועיצוב מודרני.
          אנו מספקים ללקוחותינו חוויית שירות ייחודית, תוך הקפדה על פרטים, עמידה בלוחות זמנים ויצירת פתרונות אדריכליים המשלבים יוקרה וחדשנות.
          הצוות שלנו מורכב ממומחים בתחומי הנדל"ן, שיווק, עיצוב והנדסה, הפועל במקצועיות מלאה כדי להבטיח את הצלחת כל פרויקט.
        </p>
        <div style={styles.contact}>
          <div>כתובת: רחוב היוזמה 12, ירושלים</div>
          <div>טלפון: 02-1234567</div>
          <div>מייל: info@berger.co.il</div>
        </div>

        <button style={homeButtonStyle} onClick={() => navigate("/")}>
          דף הבית
        </button>
      </header>

      <div style={styles.grid}>
        {images.map((img, idx) => (
          <div
            key={idx}
            ref={(el) => (cardsRef.current[idx] = el)}
            style={{ ...styles.card, backgroundImage: `url(${img})` }}
            onMouseEnter={(e) => {
              const overlay = e.currentTarget.querySelector(".overlay");
              overlay.style.opacity = 1;
            }}
            onMouseLeave={(e) => {
              const overlay = e.currentTarget.querySelector(".overlay");
              overlay.style.opacity = 0;
            }}
          >
            <div className="overlay" style={styles.overlay}>
              <h2 style={styles.h2}>פרויקט דוגמה #{idx + 1}</h2>
              <p style={styles.pOverlay}>השראה לעיצוב יוקרתי וחדשני.</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default About;