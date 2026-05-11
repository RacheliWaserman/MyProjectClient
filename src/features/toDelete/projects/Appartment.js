import React, { useMemo, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
const projects = [
    { id: 1, name: "פרויקט הים הטורקיזי" },
    { id: 2, name: "פרויקט הזהב העירוני" },
    { id: 3, name: "פרויקט הטורקיז הירוק" },]
    ; /* ===== נתוני דירות (דוגמה) ===== */
const allApartments = [
    { id: 101, projectId: 1, number: "1A", rooms: 3, floor: 2, size: 85, price: 1750000, status: "פנויה", direction: "צפון", },
    { id: 102, projectId: 1, number: "1B", rooms: 4, floor: 5, size: 110, price: 2250000, status: "נמכרה", direction: "מערב", },
    { id: 103, projectId: 1, number: "1C", rooms: 5, floor: 8, size: 135, price: 2950000, status: "פנויה", direction: "דרום", },
    { id: 201, projectId: 2, number: "2A", rooms: 3, floor: 1, size: 78, price: 1650000, status: "פנויה", direction: "מזרח", },
    { id: 202, projectId: 2, number: "2B", rooms: 4, floor: 4, size: 105, price: 2150000, status: "פנויה", direction: "צפון", },
    { id: 301, projectId: 3, number: "3A", rooms: 4, floor: 3, size: 98, price: 1950000, status: "נמכרה", direction: "דרום", },
    { id: 302, projectId: 3, number: "3B", rooms: 5, floor: 6, size: 128, price: 2650000, status: "פנויה", direction: "מערב", },];
/* ===== קומפוננטת עמוד הדירות ===== */
export default function Appartments() {
    const { projectId } = useParams();
    const navigate = useNavigate();
    const numericProjectId = Number(projectId);
    const project = projects.find((p) => p.id === numericProjectId);
    const [filters, setFilters] = useState({ minRooms: "", maxPrice: "", status: "הכל", });
    const handleChange = (e) => { const { name, value } = e.target; setFilters((prev) => ({ ...prev, [name]: value })); };
    const filteredApartments = useMemo(() => {
        return allApartments.filter((apt) => apt.projectId === numericProjectId).filter((apt) => {
            if (filters.minRooms && apt.rooms < Number(filters.minRooms)) return false;
            if (filters.maxPrice && apt.price > Number(filters.maxPrice)) return false; if (filters.status !== "הכל" && apt.status !== filters.status) return false; return true;
        });
    }, [numericProjectId, filters]);
    if (!project) {
        return (<div className="apartments-page"> <div className="apartments-header">
            <h1>הפרויקט לא נמצא</h1>
            <button className="back-button" onClick={() => navigate("/home")}> חזרה לעמוד הבית </button>
        </div>
        </div>);
    }
    return (<div className="apartments-page"> {/* כותרת עליונה */} <header className="apartments-header">
        <div>
            <h1>דירות ב{project.name}</h1>
            <p>השתמשו במסננים כדי למצוא את הדירה המתאימה לכם.</p>
        </div> <button className="back-button" onClick={() => navigate("/home")}> חזרה לפרויקטים </button>
    </header> {/* אזור סינון */} <section className="filters-panel"> <div className="filter-group">
        <label>מינימום חדרים</label> <input type="number" name="minRooms" min="1" value={filters.minRooms} onChange={handleChange} placeholder="למשל 3" /> </div>
            <div className="filter-group"> <label>מחיר מקסימלי (₪)</label> <input type="number" name="maxPrice" min="0" value={filters.maxPrice} onChange={handleChange} placeholder="למשל 2200000" /> </div> <div className="filter-group"> <label>סטטוס</label> <select name="status" value={filters.status} onChange={handleChange} > <option value="הכל">הכל</option> <option value="פנויה">פנויה</option> <option value="נמכרה">נמכרה</option> </select> </div> </section> {/* טבלת דירות */} <section className="table-wrapper"> {filteredApartments.length === 0 ? (<div className="no-results"> לא נמצאו דירות התואמות למסננים שנבחרו. </div>) : (<table className="apartments-table"> <thead> <tr> <th>מס' דירה</th> <th>חדרים</th> <th>קומה</th> <th>גודל (מ"ר)</th> <th>כיוון</th> <th>מחיר (₪)</th> <th>סטטוס</th> </tr> </thead> <tbody> {filteredApartments.map((apt) => (<tr key={apt.id}> <td>{apt.number}</td> <td>{apt.rooms}</td>
                <td>{apt.floor}</td>
                <td>{apt.size}</td>
                <td>{apt.direction}</td>
                <td>{apt.price.toLocaleString("he-IL")}</td>
                <td> <span className={apt.status === "פנויה" ? "status-chip available" : "status-chip sold"} >
                    {apt.status} </span> </td> </tr>))} </tbody> </table>)} </section> </div>);
}