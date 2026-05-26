import { useMemo } from "react";
import "../LuxuryLanding.css";
import { useNavigate } from "react-router-dom";

export default function LuxuryLanding() {

    const navigate = useNavigate()

    const stats = useMemo(() => {
        return {
            total: 120,
            available: 34,
            sold: 86,
            leads: 210
        };
    }, []);

    return (
        <div className="landing-wrapper">

            {/* HERO */}
            <section className="hero">
                <div className="hero-overlay"></div>

                <div className="hero-content">

                    <div className="hero-badge">פרויקט יוקרה חדש</div>

                    <h1>הבית הבא שלך מחכה לך כאן</h1>

                    <p>
                        פרויקט מגורים יוקרתי עם תכנון אדריכלי מתקדם, מיקום מרכזי וסטנדרט בנייה גבוה
                    </p>

                    <div className="hero-buttons">

                        <button className="btn primary" onClick={ () => navigate("/projects")}>
                            כניסה לפרויקט →
                        </button>

                        <button className="btn ghost">
                            צפה בדירות זמינות
                        </button>

                    </div>

                    <div className="hero-stats">
                        <div>🏢 120 דירות</div>
                        <div>✅ 72% נמכרו</div>
                        <div>📍 מרכז העיר</div>
                    </div>

                </div>
            </section>

            {/* FEATURES */}
            <section className="features">
                <div className="feature-card">🏢 לובי יוקרתי</div>
                <div className="feature-card">🚗 חניה תת קרקעית</div>
                <div className="feature-card">🌇 מרפסות שמש</div>
                <div className="feature-card">🛗 מעלית פרטית</div>
                <div className="feature-card">🏗️ סטנדרט בנייה גבוה</div>
            </section>

            {/* STATS */}
            <section className="stats">
                <div className="stat-card">
                    <h3>סה״כ דירות</h3>
                    <h2>{stats.total}</h2>
                </div>

                <div className="stat-card">
                    <h3>דירות פנויות</h3>
                    <h2>{stats.available}</h2>
                </div>

                <div className="stat-card">
                    <h3>נמכרו</h3>
                    <h2>{stats.sold}</h2>
                </div>

                <div className="stat-card">
                    <h3>מתעניינים</h3>
                    <h2>{stats.leads}</h2>
                </div>
            </section>

            {/* PROGRESS */}
            <section className="progress-section">
                <h2>סטטוס הפרויקט</h2>

                <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${(stats.sold / stats.total) * 100}%` }} />
                </div>

                <p>{Math.round((stats.sold / stats.total) * 100)}% מהדירות נמכרו</p>
            </section>

            {/* MAP */}
            <section className="map-section">
                <h2>מיקום הפרויקט</h2>

                <div className="map-placeholder">
                    מפה תוטמע כאן
                </div>
            </section>

            {/* CONTACT
            <section className="contact">
                <h2>השאירו פרטים ונחזור אליכם</h2>

                <div className="form">
                    <input placeholder="שם מלא" />
                    <input placeholder="טלפון" />
                    <input placeholder="אימייל" />

                    <button className="btn primary full">שליחה</button>
                </div>
            </section> */}

        </div>
    );
}