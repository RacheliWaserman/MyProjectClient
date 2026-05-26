import axios from "axios";
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "../LeadAppartments.css";

export default function LeadAppartments() {

    const navigate = useNavigate();
    const location = useLocation();

    const [leadId, setLeadId] = useState("");
    const [apartments, setApartments] = useState([]);
    const [searched, setSearched] = useState(false);

    const isActive = (path) => location.pathname === path;

    const buttonStyle = (path) => ({
        backgroundColor: isActive(path) ? "#e8ca6a" : "#2aa3a3",
        color: "white",
        border: "none",
        padding: "10px 18px",
        borderRadius: "12px",
        cursor: "pointer",
        fontWeight: "bold",
        marginLeft: "8px"
    });

    const handleSearch = async () => {

        if (!/^\d{9}$/.test(leadId)) {
            alert("תעודת זהות חייבת להכיל 9 ספרות");
            return;
        }

        try {
            const response = await axios.get(
                "https://localhost:7199/api/Leads/GetAllLeadAppartments",
                { params: { leadId } }
            );

            setApartments(response.data);
            setSearched(true);

        } catch (err) {
            console.error(err);
            alert("שגיאה בטעינת הנתונים");
        }
    };

    return (
        <div style={{
            padding: "40px 20px",
            direction: "rtl",
            fontFamily: "Arial",
            background: "#f4f6f9",
            minHeight: "100vh",
            display: "flex",
            justifyContent: "center",
            fontSize: "16px"
        }}>

            <div style={{ width: "100%", maxWidth: "1150px" }}>

                {/* כותרת */}
                <div style={{ marginBottom: "25px" }}>
                    <h1 style={{ fontSize: "30px" }}>
                        היסטוריית התעניינות
                    </h1>
                    <p style={{ color: "#666" }}>
                        דירות שנשמרו עבורך
                    </p>
                </div>

                {/* ניווט */}
                <div style={{ marginBottom: "20px" }}>
                    <button style={buttonStyle("/")} onClick={() => navigate("/projects")}>
                        פרויקטים
                    </button>

                    {/* <button style={buttonStyle("/lead-history")} onClick={() => navigate("/lead-history")}>
                        היסטוריה
                    </button> */}
                </div>

                {/* חיפוש */}
                <div style={{
                    background: "white",
                    padding: "20px",
                    borderRadius: "16px",
                    boxShadow: "0 4px 14px rgba(0,0,0,0.08)",
                    display: "flex",
                    gap: "12px",
                    alignItems: "center",
                    marginBottom: "25px"
                }}>

                    <input
                        style={{
                            padding: "12px",
                            borderRadius: "10px",
                            border: "1px solid #ddd",
                            width: "260px"
                        }}
                        placeholder="הכנס תעודת זהות"
                        value={leadId}
                        onChange={(e) => setLeadId(e.target.value)}
                    />

                    <button
                        onClick={handleSearch}
                        style={{
                            background: "#2aa3a3",
                            color: "white",
                            border: "none",
                            padding: "12px 18px",
                            borderRadius: "10px",
                            fontWeight: "bold"
                        }}
                    >
                        חיפוש
                    </button>

                </div>

                {/* תוצאות */}
                {searched && (
                    <div style={{
                        background: "white",
                        borderRadius: "16px",
                        padding: "18px",
                        boxShadow: "0 4px 14px rgba(0,0,0,0.08)"
                    }}>

                        {apartments.length === 0 ? (
                            <p style={{ textAlign: "center", color: "#888" }}>
                                לא נמצאו דירות
                            </p>
                        ) : (
                            <table style={{
                                width: "100%",
                                borderCollapse: "separate",
                                borderSpacing: "0 10px"
                            }}>

                                <thead>
                                    <tr style={{ color: "#444" }}>
                                        <th>דירה</th>
                                        <th>בניין</th>
                                        <th>קומה</th>
                                        <th>חדרים</th>
                                        <th>גודל</th>
                                        <th>מחיר</th>
                                        <th>סטטוס</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {apartments.map((apt) => {

                                        // 🔥 בדיקה אם הדירה שייכת למתעניין הנוכחי
                                        const isMine = apt.leadId === Number(leadId);

                                        return (
                                            <tr
                                                key={apt.id}
                                                style={{
                                                    textAlign: "center",
                                                    background: isMine ? "#eef2ff" : "white",
                                                    boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                                                    borderRadius: "12px",
                                                    transition: "0.2s"
                                                }}
                                            >

                                                <td>{apt.id}</td>
                                                <td>{apt.buildingId}</td>
                                                <td>{apt.floor}</td>
                                                <td>{apt.numOfRooms}</td>
                                                <td>{apt.appartmentSize}</td>
                                                <td>{apt.price?.toLocaleString()}</td>

                                                <td>

                                                    {apt.status ? (

                                                        <span style={{
                                                            padding: "6px 12px",
                                                            borderRadius: "20px",
                                                            background: "#dcfce7",
                                                            color: "#166534",
                                                            fontWeight: "bold"
                                                        }}>
                                                            פנויה
                                                        </span>

                                                    ) : isMine ? (

                                                        <div>
                                                            <span style={{
                                                                padding: "6px 12px",
                                                                borderRadius: "20px",
                                                                background: "#fde68a",
                                                                color: "#92400e",
                                                                fontWeight: "bold"
                                                            }}>
                                                                נרכש על ידך
                                                            </span>
                                                        </div>

                                                    ) : (

                                                        <div>
                                                            <span style={{
                                                                padding: "6px 12px",
                                                                borderRadius: "20px",
                                                                background: "#fee2e2",
                                                                color: "#991b1b",
                                                                fontWeight: "bold"
                                                            }}>
                                                                נמכרה
                                                            </span>

                                                            {apt.buyerName && (
                                                                <div style={{
                                                                    fontSize: "12px",
                                                                    color: "#555",
                                                                    marginTop: "4px"
                                                                }}>
                                                                    נרכש ע״י: {apt.buyerName}
                                                                </div>
                                                            )}
                                                        </div>

                                                    )}

                                                </td>

                                            </tr>
                                        );
                                    })}
                                </tbody>

                            </table>
                        )}

                    </div>
                )}

            </div>
        </div>
    );
}