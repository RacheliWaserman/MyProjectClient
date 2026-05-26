import axios from "axios";
import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { setIsManager } from "./ProjectSlice";
import NavManager from "./NavManager";

export default function Appartments() {
    const navigate = useNavigate();
    const { projectId } = useParams();
    const numericProjectId = Number(projectId);

    const projectsArr = useSelector((state) => state.projects.projectsArr);

    const [buildings, setBuildings] = useState([]);
    const [appartments, setAppartments] = useState([]);
    const [filters, setFilters] = useState({ maxFloor: "", maxRooms: 0, maxSize: 0, maxPrice: "", succah: "all", status: "all" });
    const [selectedApartment, setSelectedApartment] = useState(null);
    const [showForm, setShowForm] = useState(false);
    const [interestedPerson, setInterestedPerson] = useState({ Id: "", firstName: "", lastName: "", email: "", phone: "", birthDate: new Date() });
    const isManager = useSelector(state => state.projects.isManager);
    const dispatch = useDispatch()
    // שליחת נתונים לשרת
    useEffect(() => {
        axios.get("https://localhost:7199/api/Building/getAllBuildings")
            .then(res => setBuildings(res.data));
        axios.get("https://localhost:7199/api/Appartment/getallAppartments")
            .then(res => setAppartments(res.data));
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFilters((prev) => ({ ...prev, [name]: value }));
    };

// const viewLeadApartments = async (leadId) => {
//     try {
//         const res = await axios.get("https://localhost:7199/api/Leads/GetAllLeadAppartments", {
//             params: { leadId }
//         });
//         setAppartments(res.data); // או סטייט נפרד אם רוצים לא לערבב עם הדירות הרגילות
//         setView("leadAppartments"); // מצב מיוחד להצגה
//     } catch (err) {
//         console.error("Error loading lead appartments:", err);
//         alert("שגיאה בטעינת הדירות של המתעניין");
//     }
// };

    const filteredApartments = useMemo(() => {
        const buildingsOfProject = buildings.filter(b => b.projectId === numericProjectId).map(b => b.id);
        return appartments.filter(apt => buildingsOfProject.includes(apt.buildingId))
            .filter(apt => {
                if (filters.maxRooms && apt.numOfRooms > Number(filters.maxRooms)) return false;
                if (filters.maxFloor && apt.floor > Number(filters.maxFloor)) return false;
                if (filters.maxSize && apt.appartmentSize > Number(filters.maxSize)) return false;
                if (filters.maxPrice && apt.price > Number(filters.maxPrice)) return false;
                if (filters.succah !== "all") {
                    const aptSuccah = apt.succah ? "true" : "false";
                    if (aptSuccah !== filters.succah) return false;
                }
                if (filters.status !== "all") {
                    const aptStatus = apt.status ? "true" : "false";
                    if (aptStatus !== filters.status) return false;
                }
                return true;
            });
    }, [appartments, buildings, numericProjectId, filters]);

    const handleSubmitInterest = async (e) => {
        e.preventDefault();
        const birthDateForServer = interestedPerson.birthDate.toISOString();

        try {
            // 1. שליחה לשרת
            const response = await axios.put(
                "https://localhost:7199/api/Leads/AddLead",
                { ...interestedPerson, birthDate: birthDateForServer },
                {
                    params: {
                        appartmentId: selectedApartment.id
                    },
                    headers: {
                        "Content-Type": "application/json"
                    }
                }
            );
            alert("טופס המתעניין נשלח בהצלחה!");
            setShowForm(false);
            setSelectedApartment(null);
        }
        catch (error) {
            console.error("FULL ERROR:", error);
            console.log("SERVER RESPONSE:", error.response?.data);
            const message = error.response?.data?.message || error.response?.data || "שגיאה בהוספת מתעניין.";
            alert(message);
        }
    };

    const handleUpdateApartment = () => {
        axios.put("https://localhost:7199/api/Appartment/updateAppartment", selectedApartment)
            .then(response => {
                alert("הדירה עודכנה בהצלחה!");
                setShowForm(false); // סגירת הטופס
                setSelectedApartment(null); // סגירת חלון הדירה
                axios.get("https://localhost:7199/api/Appartment/GetAllAppartments").then(res => {
                    var appartmentsFromServer = res.data
                    dispatch(setAppartments(appartmentsFromServer))
                    setAppartments(appartmentsFromServer)
                })

            })
            .catch(error => {
                console.error(error);
                alert("שגיאה בעדכון הדירה.");
            });
    };

    if (!projectsArr) {
        return (
            <div className="apartments-page">
                <div className="apartments-header">
                    <h1>הפרויקט לא נמצא</h1>
                    <button className="back-button" onClick={() => navigate("/home")}>חזרה לעמוד הבית</button>
                </div>
            </div>
        );
    }

    return (
        <div className="apartments-page">
            {/* כותרת עליונה */}
            <header className="apartments-header">
                <div>
                    <h1>דירות בפרויקט</h1>
                    <p>השתמשו במסננים כדי למצוא את הדירה המתאימה לכם.</p>
                </div>
                <div>
                    {isManager && <NavManager />}
                    {!isManager && (
                        <>
                            <button
                                className="project-button"
                                style={{ backgroundColor: location.pathname === "/" ? "#e8ca6a" : "#2aa3a3" }}
                                onClick={() => navigate("/")}
                            >
                                לפרויקטים
                            </button>
                            <button
                                className="project-button"
                                style={{ backgroundColor: location.pathname === "/about" ? "#e8ca6a" : "#2aa3a3" }}
                                onClick={() => navigate("/about")}
                            >
                                אודות
                            </button>
                            {/* <button
    className="manager-button"
    onClick={() => viewLeadApartments(interestedPerson.Id)}
>
    הצג כל הדירות שהתעניינתי בהן
</button> */}
                        </>
                    )}
                </div>
            </header>

            <hr></hr>
            <br></br>

            {/* אזור סינון */}
            <section className="filters-panel">
                <div className="filter-group">
                    <label>קומה מקסימלית</label>
                    <input type="number" name="maxFloor" min="0" value={filters.maxFloor} onChange={handleChange} placeholder="למשל 3" />
                </div>
                <div className="filter-group">
                    <label> מס' חדרים מקסימלי</label>
                    <input type="number" name="maxRooms" value={filters.maxRooms} onChange={handleChange} placeholder="למשל 5" />
                </div>
                <div className="filter-group">
                    <label>גודל מקסימלי במטרים</label>
                    <input type="number" name="maxSize" value={filters.maxSize} onChange={handleChange} placeholder='למשל 450 מ"ר' />
                </div>
                <div className="filter-group">
                    <label>מחיר מקסימלי (₪)</label>
                    <input type="number" name="maxPrice" min="0" value={filters.maxPrice} onChange={handleChange} placeholder="למשל 2200000" />
                </div>
                <div className="filter-group">
                    <label>סוכה</label>
                    <select name="succah" value={filters.succah} onChange={handleChange}>
                        <option value="all">הכל</option>
                        <option value="true">סוכה</option>
                        <option value="false">ללא סוכה</option>
                    </select>
                </div>
                <div className="filter-group">
                    <label>סטטוס</label>
                    <select name="status" value={filters.status} onChange={handleChange}>
                        <option value="all">הכל</option>
                        <option value="true">פנויה</option>
                        <option value="false">נמכרה</option>
                    </select>
                    {/* קומה, מספר חדרים, גודל, מחיר סופי, סוכה, סטטווס */}
                </div>
            </section>

            {/* טבלת דירות*/}
            <section className="table-wrapper">
                {filteredApartments.length === 0 ? (
                    <div className="no-results">לא נמצאו דירות התואמות למסננים שנבחרו.</div>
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
                            </tr>
                        </thead>
                        <tbody>
                            {filteredApartments.map((apt) => (
                                <tr key={apt.id} onClick={() => (apt.status && setSelectedApartment(apt))}
                                    style={{ cursor: apt.status ? "pointer" : "not-allowed", opacity: apt.status ? 1 : 0.5, transition: "all 0.3s ease" }}>
                                    <td>{apt.id}</td>
                                    <td>{apt.buildingId}</td>
                                    <td>{apt.floor}</td>
                                    <td>{apt.appartmentNumInFloor}</td>
                                    <td>{apt.numOfRooms}</td>
                                    <td>{apt.appartmentSize}</td>
                                    <td>{apt.pricePerMeter}</td>
                                    <td>{apt.price.toLocaleString()}</td>
                                    <td>{apt.succah ? "כן" : "לא"}</td>
                                    <td>
                                        <span className={apt.status ? "status-chip available" : "status-chip sold"}>
                                            {apt.status ? "פנוי" : "נמכר"}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </section>

            {/* חלון דירה, מתעניין ועדכון */}
            {selectedApartment && (
                <div className="modal-overlay">
                    <div className="modal">
                        {!showForm ? (
                            <>
                                <h2 className="modal-title">פרטי דירה {selectedApartment.id}</h2>
                                <div className="modal-content">
                                    <p><strong>בניין:</strong> {selectedApartment.buildingId}</p>
                                    <p><strong>קומה:</strong> {selectedApartment.floor}</p>
                                    <p><strong>מספר דירה בקומה:</strong> {selectedApartment.appartmentNumInFloor}</p>
                                    <p style={{ color: selectedApartment.appartmentSize > 100 ? "limegreen" : "black" }}><strong>גודל דירה: </strong> {selectedApartment.appartmentSize} מ"ר</p>
                                    <p><strong>מחיר למטר:</strong> {selectedApartment.pricePerMeter.toLocaleString()} ₪</p>
                                    <p><strong>מחיר:</strong> {selectedApartment.price.toLocaleString()} ₪</p>
                                    <p><strong>סוכה:</strong> {selectedApartment.succah ? "✅" : "❎"}</p>
                                </div>

                                {/* כפתורי הפעולה */}
                                <div className="modal-buttons">
                                    {isManager ? (
                                        <button onClick={() => setShowForm(true)} className="modal-button update-btn">עדכון</button>
                                    ) : (
                                        <button onClick={() => setShowForm(true)} className="modal-button interest-btn">אני מתעניין</button>
                                    )}
                                    <button onClick={() => setSelectedApartment(null)} className="modal-button close-btn">סגור</button>
                                </div>
                            </>
                        ) : (
                            // טופס התענינות
                            <div className="interest-form">
                                <h2 className="form-title">טופס התעניינות - דירה {selectedApartment.id}</h2>
                                <form onSubmit={handleSubmitInterest}>
                                    <div className="input-group">
                                        <label htmlFor="id">תעודת זיהות</label>
                                        <input type="number" id="id" name="Id" placeholder="הכנס תעודת זיהות" value={interestedPerson.Id} onChange={e => setInterestedPerson(prev => ({ ...prev, Id: e.target.value }))} required />
                                    </div>
                                    <div className="input-group">
                                        <label htmlFor="firstName">שם פרטי</label>
                                        <input type="text" id="firstName" name="firstName" placeholder="הכנס שם פרטי" value={interestedPerson.firstName} onChange={e => setInterestedPerson(prev => ({ ...prev, firstName: e.target.value }))} required />
                                    </div>
                                    <div className="input-group">
                                        <label htmlFor="lastName">שם משפחה</label>
                                        <input type="text" id="lastName" name="lastName" placeholder="הכנס שם משפחה" value={interestedPerson.lastName} onChange={e => setInterestedPerson(prev => ({ ...prev, lastName: e.target.value }))} required />
                                    </div>
                                    <div className="input-group">
                                        <label htmlFor="email">אימייל</label>
                                        <input type="email" id="email" name="email" placeholder="הכנס אימייל" value={interestedPerson.email} onChange={e => setInterestedPerson(prev => ({ ...prev, email: e.target.value }))} required />
                                    </div>
                                    <div className="input-group">
                                        <label htmlFor="phone">טלפון</label>
                                        <input type="number" name="phone" placeholder="הכנס טלפון" value={interestedPerson.phone} onChange={e => setInterestedPerson(prev => ({ ...prev, phone: e.target.value }))} required />
                                    </div>
                                    <div className="input-group">
                                        <label htmlFor="birthDate">תאריך לידה</label>
                                        <input type="date" id="birthDate" name="birthDate" value={interestedPerson.birthDate.toISOString().split('T')[0]} onChange={e => setInterestedPerson(prev => ({ ...prev, birthDate: new Date(e.target.value) }))} required />
                                    </div>
                                    <div className="modal-buttons">
                                        <button type="submit" className="save-button" >שלח</button>
                                        <button type="button" className="back-button" onClick={() => setShowForm(false)}>חזור</button>
                                    </div>
                                </form>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* אם הוקלק כפתור עדכון, תצוגת טופס לעדכון פרטי הדירה */}
            {selectedApartment && showForm && isManager && (
                <div className="modal-overlay">
                    <div className="modal">
                        <h2>עדכון פרטי דירה {selectedApartment.id}</h2>

                        <div className="input-group">
                            <label>קומה:</label>
                            <input type="number" placeholder="הכנס קומה" value={selectedApartment.floor}
                                onChange={e => setSelectedApartment(prev => ({ ...prev, floor: e.target.value }))} />
                        </div>

                        <div className="input-group">
                            <label>מספר דירה בקומה:</label>
                            <input type="number" placeholder="הכנס מספר דירה בקומה" value={selectedApartment.appartmentNumInFloor}
                                onChange={e => setSelectedApartment(prev => ({ ...prev, appartmentNumInFloor: e.target.value }))} />
                        </div>

                        <div className="input-group">
                            <label>מספר חדרים:</label>
                            <input type="number" placeholder="הכנס מספר חדרים" value={selectedApartment.numOfRooms}
                                onChange={e => setSelectedApartment(prev => ({ ...prev, numOfRooms: e.target.value }))} />
                        </div>

                        <div className="input-group">
                            <label>גודל דירה:</label>
                            <input type="number" placeholder='הכנס גודל דירה(מ"ר)' value={selectedApartment.appartmentSize}
                                onChange={e => setSelectedApartment(prev => ({ ...prev, appartmentSize: e.target.value }))} />
                        </div>

                        <div className="input-group">
                            <label>מחיר סופי (מ"ר):</label>
                            <input type="number" placeholder="הכנס מחיר" value={selectedApartment.price}
                                onChange={e => setSelectedApartment(prev => ({ ...prev, price: e.target.value }))} />
                        </div>

                        <div className="input-group">
                            <label>סוכה:</label>
                            <input type="text" placeholder="הכנס מצב סוכה" value={selectedApartment.succah ? "✔️" : "✖️"}
                                onChange={e => setSelectedApartment(prev => ({ ...prev, succah: e.target.value == "✔️" ? true : false }))} />
                        </div>

                        {/* <div className="input-group">
                            <label>סטטוס דירה:</label>
                            <input type="text" placeholder="הכנס סטטוס דירה" value={selectedApartment.status ? "פנויה" : "נמכרה"}
                                onChange={e => setSelectedApartment(prev => ({ ...prev, status: e.target.value == "פנויה" ? true : false }))} />
                        </div> */}

                        <div className="modal-buttons">
                            <button className="save-button" onClick={handleUpdateApartment}>שמור שינויים</button>
                            <button className="back-button" onClick={() => setShowForm(false)}>חזור</button>
                        </div>
                    </div>
                </div>
            )}

            {/* {view === "leadAppartments" && appartments.length > 0 && (
    <table className="apartments-table">
        <thead>
            <tr>
                <th>מס' דירה</th>
                <th>בניין</th>
                <th>קומה</th>
                <th>מספר חדרים</th>
                <th>גודל (מ"ר)</th>
                <th>מחיר</th>
                <th>סטטוס</th>
            </tr>
        </thead>
        <tbody>
            {appartments.map((apt) => (
                <tr key={apt.id}>
                    <td>{apt.id}</td>
                    <td>{apt.buildingId}</td>
                    <td>{apt.floor}</td>
                    <td>{apt.numOfRooms}</td>
                    <td>{apt.appartmentSize}</td>
                    <td>{apt.price.toLocaleString()}</td>
                    <td>{apt.status ? "פנוי" : "נמכר"}</td>
                </tr>
            ))}
        </tbody>
    </table>
)} */}
        </div>
    );
}