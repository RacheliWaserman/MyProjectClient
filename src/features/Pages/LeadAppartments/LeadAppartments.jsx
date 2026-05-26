import axios from "axios";
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./LeadAppartments.css";

export default function LeadAppartments() {

    const navigate = useNavigate();
    const location = useLocation();

    const [leadId, setLeadId] = useState("");
    const [apartments, setApartments] = useState([]);
    const [searched, setSearched] = useState(false);

    const isActive = (path) => location.pathname === path;

    const buttonStyle = (path) => ({
        backgroundColor: isActive(path) ? "#e8ca6a" : "#93c5fd",
        color: "black",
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
        <div className="reports-page">

            <div style={{ width: "100%", maxWidth: "1150px", margin: "0 auto" }}>

                {/* כותרת */}
                <div>
                    <h1>היסטוריית התעניינות</h1>
                    <p>דירות שנשמרו עבורך</p>
                </div>

                {/* ניווט */}
                <div className="filters-bar">
                    <button
                        style={buttonStyle("/")}
                        onClick={() => navigate("/projects")}
                    >
                        פרויקטים
                    </button>
                </div>

                {/* חיפוש */}
                <div className="card-3d filters-bar">

                    <input
                        className="soft-select"
                        placeholder="הכנס תעודת זהות"
                        value={leadId}
                        onChange={(e) => setLeadId(e.target.value)}
                    />

                    <button
                        className="refresh-btn"
                        onClick={handleSearch}
                    >
                        חיפוש
                    </button>

                </div>

                {/* תוצאות */}
                {searched && (
                    <div className="card-3d" style={{ marginTop: "20px" }}>

                        {apartments.length === 0 ? (
                            <p style={{ textAlign: "center" }}>
                                לא נמצאו דירות
                            </p>
                        ) : (
                            <table style={{ width: "100%", borderCollapse: "collapse" }}>

                                <thead>
                                    <tr>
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

                                        const isMine = apt.leadId === Number(leadId);

                                        return (
                                            <tr
                                                key={apt.id}
                                                className={`card-3d ${
                                                    apt.status
                                                        ? "pastel-green"
                                                        : isMine
                                                            ? "pastel-yellow"
                                                            : "pastel-red"
                                                }`}
                                                style={{
                                                    textAlign: "center"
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
                                                        <span>פנויה</span>
                                                    ) : isMine ? (
                                                        <span>נרכש על ידך</span>
                                                    ) : (
                                                        <span>נמכרה</span>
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