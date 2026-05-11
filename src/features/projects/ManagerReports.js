import { useEffect, useState } from "react";
import axios from "axios";
import {
    BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid,
    PieChart, Pie, Cell, LineChart, Line, Legend, ResponsiveContainer
} from "recharts";
import NavManager from "./NavManager"; // אל תשכח לוודא שהנתיב תקין

export default function ManagerReports() {
    const [leads, setLeads] = useState([]);
    const [apartments, setApartments] = useState([]);
    const [buyers, setBuyers] = useState([]);
    const [projects, setProjects] = useState([]);
    const [buildings, setBuildings] = useState([]);

    // שליפת נתונים מה-API עם useEffect
    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            // קריאה לכל ה-API שמספקים את הנתונים
            const leadsRes = await axios.get("https://localhost:7199/api/LeadDetails/getAllLeadsDetails");
            const apartmentsRes = await axios.get("https://localhost:7199/api/Appartment/GetAllAppartments");
            const buyersRes = await axios.get("https://localhost:7199/api/BuyerDetails/getAllBuyerDetails");
            const projectsRes = await axios.get("https://localhost:7199/api/Project/getAllProjects");
            const buildingsRes = await axios.get("https://localhost:7199/api/Building/getAllBuildings");

            setLeads(leadsRes.data); // עדכון עם נתוני המתעניינים
            setApartments(apartmentsRes.data); // עדכון עם נתוני הדירות
            setBuyers(buyersRes.data); // עדכון עם נתוני הלקוחות
            setProjects(projectsRes.data); // עדכון עם נתוני הפרויקטים
            setBuildings(buildingsRes.data); // עדכון עם נתוני הבניינים
        } catch (error) {
            console.error("Error fetching data:", error);
        }
    };

    /* ================= גרף 1 – כמות רשומות ================= */
    const summaryData = [
        { name: "מתעניינים", value: leads.length },
        { name: "לקוחות", value: buyers.length },
        { name: "דירות", value: apartments.length }
    ];

    /* ================= גרף 2 – סטטוס דירות ================= */
    const statusMap = {};
    apartments.forEach(a => {
        const key = a.status ? "דירות פנויות" : "דירות שנמכרו"; // שינוי כאן
        statusMap[key] = (statusMap[key] || 0) + 1;
    });

    const statusData = Object.keys(statusMap).map(k => ({
        name: k,
        value: statusMap[k]
    }));

    /* ================= גרף 3 – דירות לפי פרויקטים ================= */
    const projectMap = {};

    apartments.forEach(a => {
        const building = buildings.find(b => b.id === a.buildingId); // מציאת הבניין
        const project = building ? projects.find(p => p.id === building.projectId) : null; // מציאת הפרויקט
        const projectName = project ? project.name : "לא ידוע"; // אם אין פרויקט, נציג "לא ידוע"
        projectMap[projectName] = (projectMap[projectName] || 0) + 1; // מיפוי דירות לפי פרויקט
    });

    // מבטיחים שגם פרויקטים ללא דירות יוצגו
    projects.forEach(project => {
        if (!projectMap[project.name]) {
            projectMap[project.name] = 0; // אם לא נמצאה דירה בפרויקט, נשים 0
        }
    });

    // מיפוי הנתונים לצורך הצגת גרף
    const projectData = Object.keys(projectMap).map(k => ({
        name: k,
        value: projectMap[k]
    }));

    const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#a66cff"];

    return (
        <div style={{ padding: "20px", direction: "rtl" }}>
            {/* Header */}
            <header className="details-header">
                <div>
                    <h1>דוחות</h1>
                </div>
                <NavManager />
            </header>

            <hr></hr>

            {/* גרף עמודות */}
            <h2>סיכום נתונים</h2>
            <ResponsiveContainer width="100%" height={300}>
                <BarChart data={summaryData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="value" fill="#00acac" />
                </BarChart>
            </ResponsiveContainer>

            {/* גרף עוגה */}
            <h2>סטטוס דירות</h2>
            <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                    <Pie
                        data={statusData}
                        dataKey="value"
                        nameKey="name"
                        outerRadius={100}
                        label
                    >
                        {statusData.map((entry, index) => (
                            <Cell key={index} fill={COLORS[index % COLORS.length]} />
                        ))}
                    </Pie>
                    <Tooltip />
                </PieChart>
            </ResponsiveContainer>

            {/* גרף קווי – דירות לפי פרויקטים */}
            <h2>דירות לפי פרויקטים</h2>
            <ResponsiveContainer width="100%" height={300}>
                <LineChart data={projectData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="value" stroke="#e8ca6a" />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
}