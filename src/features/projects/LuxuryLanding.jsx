import { useMemo, useState, useEffect } from "react";
import "../LuxuryLanding.css";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const heroImages = [
    "/images/pic_1.jpg",
    "/images/pic_2.jpg",
    "/images/pic_3.jpg",
    "/images/pic_4.jpg",
];

export default function LuxuryLanding() {
    const navigate = useNavigate();
    const [index, setIndex] = useState(0);
    const [loaded, setLoaded] = useState(false);

    const [apartments, setApartments] = useState([]);
    const [leads, setLeads] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [aptRes, leadsRes] = await Promise.all([
                    axios.get("https://localhost:7199/api/Appartment/GetAllAppartments"),
                    axios.get("https://localhost:7199/api/LeadDetails/getAllLeadsDetails")
                ]);

                setApartments(aptRes.data?.value || aptRes.data?.data || aptRes.data || []);
                setLeads(leadsRes.data?.value || leadsRes.data?.data || leadsRes.data || []);

            } catch (err) {
                console.error(err);
            }
        };

        fetchData();
    }, []);

    const stats = useMemo(() => {
        const total = apartments?.length || 0;

        const sold = apartments.filter(a =>
            a.status === false || a.status === "false" || a.status === 0
        ).length;

        const available = apartments.filter(a =>
            a.status === true || a.status === "true" || a.status === 1
        ).length;

        return {
            total,
            sold,
            available,
            leads: leads?.length || 0
        };
    }, [apartments, leads]);

    useEffect(() => {
        setLoaded(true);

        const interval = setInterval(() => {
            setIndex(prev => (prev + 1) % heroImages.length);
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="landing-wrapper">
            {/* HERO */}
            <section className="hero">

                {heroImages.map((img, i) => (
                    <div
                        key={i}
                        className={`hero-slide ${i === index ? "active" : ""}`}
                        style={{ backgroundImage: `url(${img})` }}
                    />
                ))}

                <div className="hero-overlay" />

                <div className={`hero-content ${loaded ? "show" : ""}`}>

                    <div className="badge">LUXURY RESIDENCE</div>

                    <h1>הסטנדרט החדש של מגורים בירושלים</h1>

                    <p>
                        פרויקט נדל״ן יוקרתי עם אדריכלות מודרנית, חוויית מגורים ועיצוב ברמה בינלאומית
                    </p>

                    <div className="hero-actions">
                        <button onClick={() => navigate("/projects")}>
                            כניסה לפרויקטים
                        </button>

                        {/* <button onClick={() => navigate("/appartments/1")}>
                            צפייה בדירות
                        </button> */}
                    </div>

                    <div className="hero-stats">
                        <span>{stats.total} דירות</span>
                        <span>{Math.round((stats.sold / stats.total) * 100)}% נמכרו</span>
                        <span>{stats.leads} מתעניינים</span>
                    </div>

                </div>
            </section>

            {/* FEATURES */}
            <section className="features">

                <div className="feature-card">🏙️ נוף אורבני פתוח</div>
                <div className="feature-card">🏢 לובי בעיצוב אדריכלי</div>
                <div className="feature-card">🚗 חניון חכם</div>
                <div className="feature-card">🛗 מעליות מהירות</div>
                <div className="feature-card">🌿 מרחבים ירוקים</div>

            </section>

            {/* FLOATING GALLERY */}
            <section className="floating-gallery">

                {heroImages.map((img, i) => (
                    <div
                        key={i}
                        className="floating-card"
                        style={{
                            backgroundImage: `url(${img})`,
                            transform: `rotate(${i % 2 === 0 ? 2 : -2}deg)`
                        }}
                    />
                ))}

            </section>

            {/* STATS */}
            <section className="stats">

                <div className="stat">
                    <h2>{stats.total}</h2>
                    <p>סה״כ דירות</p>
                </div>

                <div className="stat">
                    <h2>{stats.available}</h2>
                    <p>פנויות</p>
                </div>

                <div className="stat">
                    <h2>{stats.sold}</h2>
                    <p>נמכרו</p>
                </div>

                <div className="stat">
                    <h2>{stats.leads}</h2>
                    <p>מתעניינים</p>
                </div>

            </section>

            {/* CTA */}
            <section className="cta">
                <h2>רוצה לראות דירה שמתאימה לך?</h2>
                <button onClick={() => navigate("/projects")}>
                    כנס עכשיו
                </button>
            </section>

        </div>
    );
}