import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import NavManager from "./NavManager";
import { useDispatch } from "react-redux";

export default function DetailsForManager() {
    const [view, setView] = useState(null);
    const [data, setData] = useState([]);
    const [search, setSearch] = useState("");
    const [currentAppartmentId, setCurrentAppartmentId] = useState("");
    const [currentLeadName, setCurrentLeadName] = useState("");
    const [apartments, setApartments] = useState([]); // הגדרת apartments
    const [showModal, setShowModal] = useState(false); // הגדרת setShowModal
    const [activeButton, setActiveButton] = useState(""); // סוג הנתונים שנבחר
    const [selectedApartment, setSelectedApartment] = useState(null);
    const [showUpdateForm, setShowUpdateForm] = useState(false);
    const [apartmentLeads, setApartmentLeads] = useState([]); // מתעניינים בדירה ספציפית
    const [showStatusModal, setShowStatusModal] = useState(false);
    const [searchLead, setSearchLead] = useState("");
    const dispatch = useDispatch()

    const exportCSV = (dataset, filename) => {
        if (!dataset || dataset.length === 0) {
            alert("אין נתונים לייצוא");
            return;
        }
        // כותרות מתוך השדות של האובייקט הראשון
        const headers = Object.keys(dataset[0]);
        const csvContent =
            "\uFEFF" + // BOM כדי Excel יקרא UTF-8
            headers.join(",") +
            "\n" +
            dataset
                .map((row) =>
                    headers
                        .map((field) => `"${row[field] ?? ""}"`) // מצטט כל שדה
                        .join(",")
                )
                .join("\n");
        const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = filename;
        a.click();

        URL.revokeObjectURL(url);
    };

    const loadData = (type) => {
        setView(type);
        let url = "";
        if (type === "leads")
            url = "https://localhost:7199/api/LeadDetails/getAllLeadsDetails";
        if (type === "customers")
            url = "https://localhost:7199/api/BuyerDetails/getAllBuyerDetails";
        if (type === "apartments")
            url = "https://localhost:7199/api/Appartment/getallAppartments";

        axios.get(url).then((res) => {
            setData(res.data);
            if (type === "apartments") setApartments(res.data); // <--- עדכון state הדירות
        });
    };

    const filteredData = useMemo(() => {
        return data.filter((item) =>
            JSON.stringify(item).toLowerCase().includes(search.toLowerCase())
        );
    }, [data, search]);

    const getAllAppartmentsForCurrentLead = async (leadId, lastName, firstName) => {
        try {
            const res = await axios.get(
                "https://localhost:7199/api/Leads/GetAllLeadAppartments",
                {
                    params: { leadId },
                }
            );
            setData(res.data || []);
            setView("leadAppartments");
            setCurrentLeadName(`${firstName} ${lastName}`);
        } catch (err) {
            console.error(err);
            setData([]);
        }
    };

    const getAllLeadsOrBuyersOfCurrentAppartment = async (appartmentId, appartmentStatus) => {
        try {
            if (appartmentStatus === true) {
                const res = await axios.get(
                    "https://localhost:7199/api/Leads/GetAllLeadOfCurrentAppartments",
                    { params: { appartmentId: appartmentId } }
                );
                setData(res.data); // מחליף לנתוני מתעניינים
                setView("leadsAppartment");
                setCurrentAppartmentId(appartmentId);
            } else if (appartmentStatus === false) {
                const res = await axios.get(
                    "https://localhost:7199/api/BuyerDetails/GetBuyerDetails",
                    { params: { appartmentId: appartmentId } }
                );
                setData([res.data]); // מחליף לנתוני לקוח
                setView("customer");
                setCurrentAppartmentId(appartmentId);
            }
        } catch (err) {
            console.error(err);
        }
    };

    const handleUpdateApartment = () => {
        if (!selectedApartment) return;

        axios.put("https://localhost:7199/api/Appartment/updateAppartment", selectedApartment)
            .then(response => {
                alert("הדירה עודכנה בהצלחה!");
                setShowUpdateForm(false);
                setSelectedApartment(null);

                // רענון הנתונים
                axios.get("https://localhost:7199/api/Appartment/getallAppartments").then(res => {
                    var appartmentsFromServer = res.data
                    dispatch(setAppartments(appartmentsFromServer))
                    setApartments(appartmentsFromServer)
                });
            })
            .catch(error => {
                console.error(error);
                alert("שגיאה בעדכון הדירה.");
            });
    };

    const fetchLeadsForApartment = async (apartmentId) => {
        try {
            const res = await axios.get("https://localhost:7199/api/Leads/GetAllLeadOfCurrentAppartments", {
                params: { appartmentId: apartmentId }
            });
            setApartmentLeads(res.data || []);
            setShowStatusModal(true);
        } catch (err) {
            console.error(err);
            alert("שגיאה בטעינת מתעניינים לדירה זו");
        }
    };

    const convertLeadToCustomer = async (lead) => {
        try {
            // 1. הוספה כלקוח
            await axios.post("https://localhost:7199/api/BuyerDetails/AddCustomer", {
                ...lead,
                appartmentId: selectedApartment.id
            });

            // 2. מחיקה ממתעניינים
            // await axios.delete("https://localhost:7199/api/Leads/DeleteLead", {
            //     params: { leadId: lead.id }
            // });

            // 3. עדכון סטטוס הדירה
            await axios.put("https://localhost:7199/api/Appartment/updateAppartment", {
                ...selectedApartment,
                status: false // נמכרה
            });

            // 4. רענון הדירות
            const res = await axios.get("https://localhost:7199/api/Appartment/getallAppartments");
            setApartments(res.data);
            setShowStatusModal(false);
            setSelectedApartment(null);

            alert(`המתעניין ${lead.firstName} ${lead.lastName} הפך ללקוח והדירה נמכרה`);
        } catch (err) {
            console.error("שגיאה בתהליך ההמרה:", err);
            alert("שגיאה בתהליך – לא כל השינויים בוצעו. אנא נסה שוב.");
        }
    };
    return (
        <div className="detailsForManager-Page">
            <h3>להוסיף אפשרות של הצגת חוזה וטופס,
                הוספת סינון(קיימת פונקציה-להוסיף בRETURN),
                להוסיף אפשרות של שינוי סטטוס דירה
            </h3>
            <header className="details-header">
                <div>
                    <h1>צפיה בנתונים</h1>
                    <p>בחר סוג נתונים להצגה</p>
                </div>
                <NavManager />
            </header>

            <hr></hr>

            {/* כפתורי בחירה */}
            <div className="manager-actions-vertical">
                <button
                    className={`manager-button ${activeButton === "leads" ? "active" : ""}`}
                    onClick={() => { loadData("leads"); setActiveButton("leads"); }}
                >
                    מתעניינים
                </button>

                <button
                    className={`manager-button ${activeButton === "customers" ? "active" : ""}`}
                    onClick={() => { loadData("customers"); setActiveButton("customers"); }}
                >
                    לקוחות
                </button>

                <button
                    className={`manager-button ${activeButton === "apartments" ? "active" : ""}`}
                    onClick={() => { loadData("apartments"); setActiveButton("apartments"); }}
                >
                    דירות
                </button>
            </div>

            {/* שדה חיפוש מעוצב */}
            <div className="search-wrapper" style={{ margin: "20px 0", textAlign: "center" }}>
                <input
                    type="text"
                    placeholder="🔍 חפש כאן..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    style={{
                        width: "50%",
                        padding: "12px 20px",
                        borderRadius: "25px",
                        border: "2px solid #00a8a8",
                        fontSize: "1rem",
                        outline: "none",
                        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                        transition: "all 0.3s ease"
                    }}
                    onFocus={(e) => e.target.style.boxShadow = "0 6px 18px rgba(0,0,0,0.2)"}
                    onBlur={(e) => e.target.style.boxShadow = "0 4px 12px rgba(0,0,0,0.1)"}
                />
            </div>

            {/* הצגת דירות */}
            {view === "apartments" && (
                <div className="table-wrapper">
                    <h2>דירות</h2>
                    <button className="manager-button" onClick={() => exportCSV(apartments, "apartments.csv")}> Excel </button>
                    {filteredData.length === 0 ? (
                        <div className="no-results">לא נמצאו נתונים</div>
                    ) : (
                        <table className="apartments-table">
                            <thead>
                                <tr>
                                    <th>🏢 מס' דירה</th>
                                    <th>🏗️ מס' בניין</th>
                                    <th>⬆️ קומה</th>
                                    <th>🚪 מספר דירה בקומה</th>
                                    <th>🛏️ מספר חדרים</th>
                                    <th>📏 גודל דירה (מ"ר)</th>
                                    <th>💰 מחיר למטר (מ"ר)</th>
                                    <th>💵 מחיר סופי (₪)</th>
                                    <th>🌿 סוכה</th>
                                    <th>📌 סטטוס</th>
                                    <th>👤 מתעניינים / לקוחות</th>
                                    <th>✏️ עדכן דירה</th>
                                    <th></th>
                                </tr>
                            </thead>

                            <tbody>
                                {filteredData.map((item, i) => (
                                    <tr key={i}>
                                        {Object.entries(item).map(([key, val], j) => (
                                            <td key={j}>
                                                {key === "status" ? (
                                                    <span
                                                        className={val ? "status-chip available" : "status-chip sold"}
                                                    >
                                                        {val ? "פנוי" : "נמכר"}
                                                    </span>
                                                ) : (
                                                    String(val)
                                                )}
                                            </td>
                                        ))}
                                        <td>
                                            <button
                                                className="manager-button"
                                                onClick={() => getAllLeadsOrBuyersOfCurrentAppartment(item.id, item.status)}
                                            >
                                                מתעניינים / לקוחות
                                            </button>
                                        </td>
                                        <td>
                                            <button
                                                className="manager-button"
                                                disabled={!item.status} // אם הדירה נמכרה, הכפתור לא פעיל
                                                onClick={() => {
                                                    setSelectedApartment(item);
                                                    setShowUpdateForm(true);
                                                }}
                                            >
                                                עדכן דירה
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            )}

            {/* מתעניינים */}
            {view === "leads" && (
                <div className="table-wrapper">
                    <h2>מתעניינים</h2>
                    <button className="manager-button" onClick={() => exportCSV(data, "leads.csv")}> Excel </button>
                    {filteredData.length === 0 ? (
                        <div className="no-results">לא נמצאו נתונים</div>
                    ) : (
                        <table className="apartments-table">
                            <thead>
                                <tr>
                                    <th>🆔 ID</th>
                                    <th>🧑‍💼 שם פרטי</th>
                                    <th>👨‍💼 שם משפחה</th>
                                    <th>📧 דוא"ל</th>
                                    <th>📞 טלפון</th>
                                    <th>🎂 תאריך לידה</th>
                                    <th>🏢 הצג דירות</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredData.map((item, i) => (
                                    <tr key={i}>
                                        {Object.values(item).map((val, j) => (
                                            <td key={j}>{String(val)}</td>
                                        ))}
                                        <td>
                                            <button
                                                className="manager-button"
                                                onClick={() => getAllAppartmentsForCurrentLead(item.id, item.lastName, item.firstName)}
                                            >
                                                הצג דירות
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            )}

            {/* מתעניינים לדירה נוכחית */}
            {view === "leadsAppartment" && (
                <div className="table-wrapper">
                    <h2>מתעניינים לדירה {currentAppartmentId}</h2>
                    {filteredData.length === 0 ? (
                        <div className="no-results">לא נמצאו נתונים</div>
                    ) : (
                        <table className="apartments-table">
                            <thead style={{ backgroundColor: "#f0f4f7" }}>
                                <tr>
                                    <th>🆔 ID</th>
                                    <th>🧑‍💼 שם פרטי</th>
                                    <th>👨‍💼 שם משפחה</th>
                                    <th>📞 טלפון</th>
                                    <th>📧 דוא"ל</th>
                                    <th>🎂 תאריך לידה</th>
                                    {/*<th>🏢 הצג דירה</th>
                                    <th></th>*/}
                                </tr>
                            </thead>
                            <tbody>
                                {filteredData.map((item, i) => (
                                    <tr key={i}>
                                        {Object.entries(item).map(([key, val], j) => (
                                            <td key={j}>{String(val)}</td>
                                        ))}
                                        {/* <td>
                                            <button
                                                className="manager-button"
                                                onClick={() => sendContactLead(item.id)}
                                            >
                                                הצג טופס
                                            </button>
                                        </td> */}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            )}

            {/* דירות למתעניין נוכחי */}
            {view === "leadAppartments" && (
                <div className="table-wrapper">
                    <h2>דירות למתעניין {currentLeadName}</h2>
                    {filteredData.length === 0 ? (
                        <div className="no-results">לא נמצאו נתונים</div>
                    ) : (
                        <table className="apartments-table">
                            <thead>
                                <tr>
                                    <th>🏢 מס' דירה</th>
                                    <th>🏗️ בניין</th>
                                    <th>⬆️ קומה</th>
                                    <th>🚪 דירה בקומה</th>
                                    <th>🛏️ חדרים</th>
                                    <th>📏 מ"ר</th>
                                    <th>💰 מחיר למ"ר</th>
                                    <th>💵 מחיר סופי</th>
                                    <th>🌿 סוכה</th>
                                    <th>📌 סטטוס</th>
                                    {/* <th>👤 הצג חוזה / פרטים</th> */}
                                </tr>
                            </thead>
                            <tbody>
                                {filteredData.map((item, i) => (
                                    <tr key={i}>
                                        {Object.entries(item).map(([key, val], j) => (
                                            <td key={j}>{String(val)}</td>
                                        ))}
                                        {/* <td>
                                            <button
                                                className="manager-button"
                                                onClick={() => sendContactLead(item.id)}
                                            >
                                                הצג טופס
                                            </button>
                                        </td> */}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            )}

            {/* לקוחות */}
            {view === "customers" && (
                <div className="table-wrapper">
                    <h2>לקוחות</h2>
                    <button className="manager-button" onClick={() => exportCSV(data, "customers.csv")}> Excel </button>
                    {filteredData.length === 0 ? (
                        <div className="no-results">לא נמצאו נתונים</div>
                    ) : (
                        <table className="apartments-table">
                            <thead>
                                <tr>
                                    <th>🆔 ID</th>
                                    <th>🧑‍💼 שם פרטי</th>
                                    <th>👨‍💼 שם משפחה</th>
                                    <th>🎂 תאריך לידה</th>
                                    <th>📞 טלפון</th>
                                    <th>📧 דוא"ל</th>
                                    <th>🏢 הצג חוזה</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredData.map((item, i) => (
                                    <tr key={i}>
                                        {Object.entries(item).map(([key, val], j) => (
                                            <td key={j}>{String(val)}</td>
                                        ))}
                                        <td>
                                            <button className="manager-button">הצג חוזה</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            )}

            {/* לקוח מסוים */}
            {view === "customer" && (
                <div className="table-wrapper">
                    <h2>פרטי לקוח לדירה {currentAppartmentId}</h2>
                    {filteredData.length === 0 ? (
                        <div className="no-results">לא נמצאו נתונים</div>
                    ) : (
                        <table className="apartments-table">
                            <thead>
                                <tr>
                                    {Object.keys(filteredData[0]).map((key) => (
                                        <th key={key}>{key}</th>
                                    ))}
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredData.map((item, i) => (
                                    <tr key={i}>
                                        {Object.entries(item).map(([key, val], j) => (
                                            <td key={j}>{String(val)}</td>
                                        ))}
                                        <td>
                                            <button className="manager-button">הצג חוזה</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            )}

            {/* טופס התעניינות */}
            {view === "lead" && (
                <div className="lead-form">
                    {/* הצג את טופס ההתעניינות כאן */}
                    <h2>הנה כבר זה מגיע...</h2>
                </div>
            )}

            {/* מודל עדכון דירה */}
            {showUpdateForm && selectedApartment && (
                <div className="modal-overlay">
                    <div className="modal">
                        <h2>עדכון פרטי דירה {selectedApartment.id}</h2>

                        {/* בדיקה אם הדירה נמכרה */}
                        {!selectedApartment.status ? (
                            <div className="sold-message">
                                <p>לא ניתן לעדכן גירה מכורה..</p>
                                <button className="back-button" onClick={() => setShowUpdateForm(false)}>סגור</button>
                            </div>
                        ) : (
                            <>
                                <div className="input-group">
                                    <label>קומה:</label>
                                    <input type="number" value={selectedApartment.floor}
                                        onChange={e => setSelectedApartment(prev => ({ ...prev, floor: e.target.value }))} />
                                </div>

                                <div className="input-group">
                                    <label>מספר דירה בקומה:</label>
                                    <input type="number" value={selectedApartment.appartmentNumInFloor}
                                        onChange={e => setSelectedApartment(prev => ({ ...prev, appartmentNumInFloor: e.target.value }))} />
                                </div>

                                <div className="input-group">
                                    <label>מספר חדרים:</label>
                                    <input type="number" value={selectedApartment.numOfRooms}
                                        onChange={e => setSelectedApartment(prev => ({ ...prev, numOfRooms: e.target.value }))} />
                                </div>

                                <div className="input-group">
                                    <label>גודל דירה:</label>
                                    <input type="number" value={selectedApartment.appartmentSize}
                                        onChange={e => setSelectedApartment(prev => ({ ...prev, appartmentSize: e.target.value }))} />
                                </div>

                                <div className="input-group">
                                    <label>מחיר סופי:</label>
                                    <input type="number" value={selectedApartment.price}
                                        onChange={e => setSelectedApartment(prev => ({ ...prev, price: e.target.value }))} />
                                </div>

                                <div className="input-group">
                                    <label>סוכה:</label>
                                    <select value={selectedApartment.succah} onChange={e => setSelectedApartment(prev => ({ ...prev, succah: e.target.value === "true" }))}>
                                        <option value="true">כן</option>
                                        <option value="false">לא</option>
                                    </select>
                                </div>

                                {/* כפתור עדכון סטטוס */}
                                <div className="input-group">
                                    <button className="manager-button" onClick={() => fetchLeadsForApartment(selectedApartment.id)}>
                                        עדכן סטטוס
                                    </button>
                                </div>

                                <div className="modal-buttons">
                                    <button className="save-button" onClick={handleUpdateApartment}>שמור שינויים</button>
                                    <button className="back-button" onClick={() => setShowUpdateForm(false)}>סגור</button>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            )}

            {/* מודל מתעניינים (סטטוס דירה) */}
            {showStatusModal && selectedApartment && (
                <div className="modal-overlay">
                    <div className="modal">
                        <h2>שינוי סטטוס דירה {selectedApartment.id}</h2>

                        {/* חיפוש מתעניינים */}
                        <input
                            type="text"
                            placeholder="חפש מתעניין לפי שם, תעודת זהות או אימייל"
                            value={searchLead}
                            onChange={e => setSearchLead(e.target.value)}
                            style={{ width: "100%", padding: "10px", marginBottom: "15px" }}
                        />

                        {/* רשימת מתעניינים מסוננת */}
                        <div className="leads-grid">
                            {apartmentLeads
                                .filter(lead =>
                                    lead.firstName.toLowerCase().includes(searchLead.toLowerCase()) ||
                                    lead.lastName.toLowerCase().includes(searchLead.toLowerCase()) ||
                                    lead.id.toString().includes(searchLead) ||
                                    (lead.email && lead.email.toLowerCase().includes(searchLead.toLowerCase()))
                                )
                                .map((lead) => (
                                    <div key={lead.id} className="lead-card">
                                        <p><strong>שם:</strong> {lead.firstName} {lead.lastName}</p>
                                        <p><strong>ת"ז:</strong> {lead.id}</p>
                                        <p><strong>דוא"ל:</strong> {lead.email}</p>
                                        <button
                                            className="manager-button"
                                            onClick={() => convertLeadToCustomer(lead)}
                                        >
                                            הפוך ללקוח
                                        </button>
                                    </div>
                                ))}
                        </div>

                        <button className="back-button" onClick={() => setShowStatusModal(false)}>סגור</button>
                    </div>
                </div>
            )}
        </div>
    )
}
