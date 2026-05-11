
import { useState, useEffect } from "react";

const adsArray = [
    {
        title: "מבצע חמים בירושלים!",
        text: "דירות יוקרה במרכז העיר עם הנחה של 10% ומבצעי ריהוט מפוארים. הזדמנות ייחודית שלא תחזור!",
        images: ["/images/pic_1.jpg", "/images/pic_2.jpg", "/images/pic_3.jpg"]
    },
    {
        title: "הטבה מיוחדת",
        text: "רכישת דירה עכשיו מגיעה עם חבילת ריהוט מודרנית ומרווחת, לעיצוב מושלם לבית שלך. המבצע מוגבל בזמן!",
        images: ["/images/pic_4.jpg", "/images/pic_5.jpg", "/images/pic_6.jpg"]
    },
    {
        title: "קופון בלעדי",
        text: "הזינו את הקופון JLMVIP ותיהנו ממחיר מיוחד לכל דירה בפרויקט החדש שלנו. ליווי אישי חינם לכל התהליך.",
        images: ["/images/pic_7.jpg", "/images/pic_1.jpg", "/images/pic_2.jpg"]
    },
    {
        title: "פרויקט יוקרתי בירושלים",
        text: "דירות במרכז העיר עם מרפסות גדולות ונוף פתוח. עיצוב מודרני ונוחות מושלמת – אל תחמיצו!",
        images: ["/images/pic_3.jpg", "/images/pic_4.jpg", "/images/pic_5.jpg"]
    },
    {
        title: "הצעת השקעה",
        text: "השקעה חכמה עם תשואה מובטחת בפרויקטים יוקרתיים. הזדמנות ייחודית למעוניינים ברווחיות ונוחות יחד.",
        images: ["/images/pic_6.jpg", "/images/pic_7.jpg", "/images/pic_1.jpg"]
    },
    {
        title: "דירות חלום בלב ירושלים",
        text: "הזדמנות נדירה לרכוש דירה במיקום הכי מרכזי בעיר, עם נוף פנורמי מרהיב. כל דירה מעוצבת בקפידה עם חומרים איכותיים, מטבח מודרני, חדרי רחצה מרווחים ומרפסות גדולות. בנוסף, רוכשי הדירות זכאים לחבילת ריהוט יוקרתית ולתמיכה מלאה בתהליך הרכישה.",
        images: ["/images/pic_2.jpg", "/images/pic_3.jpg", "/images/pic_4.jpg"]
    },
    {
        title: "מבצע להשקעה בפרויקט יוקרתי",
        text: "השקעה חכמה עם תשואה גבוהה וצפי עליית ערך. הפרויקט כולל בניינים עם עיצוב מודרני, חניה פרטית, חדר כושר ובריכה משותפת. כל דירה מגיעה עם טכנולוגיות חכמות לבית, חימום תת-רצפתי ומערכות בידוד מתקדמות. הזדמנות ייחודית לרכישה עם תנאי מימון נוחים ומבצעים מוגבלים.",
        images: ["/images/pic_5.jpg", "/images/pic_6.jpg", "/images/pic_7.jpg"]
    },
    {
        title: "מבצע חמים בירושלים!",
        text: "דירות יוקרה במרכז העיר עם הנחה של 10% ומבצעי ריהוט מפוארים. הזדמנות ייחודית שלא תחזור!",
        images: ["/images/pic_1.jpg", "/images/pic_2.jpg", "/images/pic_3.jpg"]
    },
    {
        title: "הטבה מיוחדת",
        text: "רכישת דירה עכשיו מגיעה עם חבילת ריהוט מודרנית ומרווחת, לעיצוב מושלם לבית שלך. המבצע מוגבל בזמן!",
        images: ["/images/pic_4.jpg", "/images/pic_5.jpg", "/images/pic_6.jpg"]
    }
];

const coupons = ["JLMVIP10", "PREMIUM20", "LUXURY5", "SPECIAL15", "EXCLUSIVE25"];

export default function AdsWithGallery() {
    const [currentAd, setCurrentAd] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [coupon, setCoupon] = useState("");
    const [currentImage, setCurrentImage] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            const randomIndex = Math.floor(Math.random() * adsArray.length);
            setCurrentAd(adsArray[randomIndex]);
            setShowModal(true);
            setCoupon(coupons[Math.floor(Math.random() * coupons.length)]);
            setCurrentImage(0);
        }, 180000); // כל 180 שניות
        return () => clearInterval(interval);
    }, []);

    if (!currentAd || !showModal) return null;

    const nextImage = () => setCurrentImage((currentImage + 1) % currentAd.images.length);
    const prevImage = () => setCurrentImage((currentImage - 1 + currentAd.images.length) % currentAd.images.length);
    const copyCoupon = () => {
        navigator.clipboard.writeText(coupon);
        alert(`הקופון ${coupon} הועתק!`);
    };

    return (
        <div style={{
            position: "fixed", top: 0, left: 0, width: "100%", height: "100%",
            backgroundColor: "rgba(0,0,0,0.7)", display: "flex",
            alignItems: "center", justifyContent: "center", zIndex: 9999
        }}>
            <div style={{
                backgroundColor: "#fdfcf7", padding: "25px", borderRadius: "15px",
                maxWidth: "600px", width: "90%", textAlign: "center",
                position: "relative", boxShadow: "0 10px 25px rgba(0,0,0,0.4)"
            }}>
                <button onClick={() => setShowModal(false)} style={{
                    position: "absolute", top: "15px", right: "15px",
                    background: "transparent", border: "none", fontSize: "1.5rem", cursor: "pointer"
                }}>×</button>

                <h2 style={{ marginBottom: "15px", fontSize: "1.8rem", fontWeight: "bold", color: "#222" }}>{currentAd.title}</h2>
                <div style={{ position: "relative" }}>
                    <img src={currentAd.images[currentImage]} alt={currentAd.title}
                        style={{ width: "100%", borderRadius: "12px", marginBottom: "15px" }} />
                    {currentAd.images.length > 1 && <>
                        <button onClick={prevImage} style={{
                            position: "absolute", top: "50%", left: "10px", transform: "translateY(-50%)",
                            background: "rgba(0,0,0,0.5)", color: "#fff", border: "none",
                            borderRadius: "50%", width: "35px", height: "35px", cursor: "pointer"
                        }}>‹</button>
                        <button onClick={nextImage} style={{
                            position: "absolute", top: "50%", right: "10px", transform: "translateY(-50%)",
                            background: "rgba(0,0,0,0.5)", color: "#fff", border: "none",
                            borderRadius: "50%", width: "35px", height: "35px", cursor: "pointer"
                        }}>›</button>
                    </>}
                </div>
                <p style={{ fontSize: "1rem", lineHeight: "1.6", color: "#555", marginBottom: "20px" }}>{currentAd.text}</p>

                <h3>קופון אקראי לשימוש:</h3>
                <div style={{ fontWeight: "bold", fontSize: "1.2rem", margin: "10px 0" }}>{coupon}</div>
                <button onClick={copyCoupon} style={{
                    padding: "10px 20px", backgroundColor: "#b5854c", color: "#fff",
                    border: "none", borderRadius: "8px", cursor: "pointer", marginBottom: "10px"
                }}>העתק קופון</button>
            </div>
        </div>
    );
}