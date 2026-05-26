import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import {
    BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid,
    PieChart, Pie, Cell, LineChart, Line, Legend, ResponsiveContainer
} from "recharts";
import NavManager from "../NavManager/NavManager";
import "./ManagerReports.css";

export default function ManagerReports() {
    const [leads, setLeads] = useState([]);
    const [apartments, setApartments] = useState([]);
    const [buyers, setBuyers] = useState([]);
    const [projects, setProjects] = useState([]);
    const [buildings, setBuildings] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [statusFilter, setStatusFilter] = useState("all");
    const [search, setSearch] = useState("");

    const fetchData = async () => {
        try {
            setLoading(true);
            setError(null);

            const results = await Promise.allSettled([
                axios.get("https://localhost:7199/api/LeadDetails/getAllLeadsDetails"),
                axios.get("https://localhost:7199/api/Appartment/GetAllAppartments"),
                axios.get("https://localhost:7199/api/BuyerDetails/getAllBuyerDetails"),
                axios.get("https://localhost:7199/api/Project/getAllProjects"),
                axios.get("https://localhost:7199/api/Building/getAllBuildings"),
            ]);

            const [leadsRes, apartmentsRes, buyersRes, projectsRes, buildingsRes] = results;

            setLeads(leadsRes?.value?.data || []);
            setApartments(apartmentsRes?.value?.data || []);
            setBuyers(buyersRes?.value?.data || []);
            setProjects(projectsRes?.value?.data || []);
            setBuildings(buildingsRes?.value?.data || []);

        } catch {
            setError("שגיאה כללית בטעינת נתונים");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    /* ================= FILTER ================= */
    const filteredApartments = useMemo(() => {
        let data = [...apartments];

        if (statusFilter === "available") data = data.filter(a => a.status);
        if (statusFilter === "sold") data = data.filter(a => !a.status);

        if (search.trim()) {
            const q = search.toLowerCase();
            data = data.filter(a =>
                JSON.stringify(a).toLowerCase().includes(q)
            );
        }

        return data;
    }, [apartments, statusFilter, search]);

    /* ================= KPI ================= */
    const stats = useMemo(() => {
        const total = filteredApartments.length;
        const sold = filteredApartments.filter(a => !a.status).length;

        return {
            apartmentsCount: total,
            availableApartments: total - sold,
            soldApartments: sold,
            leadsCount: leads.length,
            customersCount: buyers.length
        };
    }, [filteredApartments, leads, buyers]);

    /* ================= DATA ================= */
    const summaryData = useMemo(() => ([
        { name: "מתעניינים", value: leads.length },
        { name: "לקוחות", value: buyers.length },
        { name: "דירות", value: filteredApartments.length }
    ]), [leads, buyers, filteredApartments]);

    const statusData = useMemo(() => {
        const map = { "פנויות": 0, "נמכרות": 0 };

        filteredApartments.forEach(a => {
            a.status ? map["פנויות"]++ : map["נמכרות"]++;
        });

        return Object.entries(map).map(([name, value]) => ({ name, value }));
    }, [filteredApartments]);

    const projectData = useMemo(() => {
        const map = {};

        filteredApartments.forEach(a => {
            const building = buildings.find(b => b.id === a.buildingId);
            const project = building
                ? projects.find(p => p.id === building.projectId)
                : null;

            const name = project?.name || "לא ידוע";
            map[name] = (map[name] || 0) + 1;
        });

        return Object.entries(map).map(([name, value]) => ({ name, value }));
    }, [filteredApartments, buildings, projects]);

    /* ================= PASTEL COLORS ================= */
    const COLORS = [
        "#A7F3D0",
        "#BFDBFE",
        "#FDE68A",
        "#FECACA",
        "#FED7AA"
    ];

    if (loading) return <div className="loading">טוען...</div>;
    if (error) return <div className="error">{error}</div>;

    return (
        <div className="reports-page rtl">

            <header className="details-header">
                <h1>דשבורד דוחות</h1>
                <NavManager />
            </header>

            <button className="manager-button" onClick={fetchData}>
                רענון נתונים
            </button>

            {/* FILTERS */}
            <div className="filters-bar">

                <select
                    className="filter-select"
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                >
                    <option value="all">הכל</option>
                    <option value="available">פנויות</option>
                    <option value="sold">נמכרות</option>
                </select>

                <input
                    className="filter-input"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="חיפוש חכם..."
                />
            </div>

            {/* KPI */}
            <div className="dashboard-grid">

                <div className="widget pastel-blue">
                    <h3>סה״כ דירות</h3>
                    <h2>{stats.apartmentsCount}</h2>
                </div>

                <div className="widget pastel-green">
                    <h3>פנויות</h3>
                    <h2>{stats.availableApartments}</h2>
                </div>

                <div className="widget pastel-pink">
                    <h3>נמכרו</h3>
                    <h2>{stats.soldApartments}</h2>
                </div>

                <div className="widget pastel-yellow">
                    <h3>מתעניינים</h3>
                    <h2>{stats.leadsCount}</h2>
                </div>

                <div className="widget pastel-mint">
                    <h3>לקוחות</h3>
                    <h2>{stats.customersCount}</h2>
                </div>

            </div>

            {/* GRAPHS */}
            <div className="dashboard-grid">

                <div className="widget" style={{ gridColumn: "span 6" }}>
                    <h3>סיכום נתונים</h3>
                    <ResponsiveContainer width="100%" height={260}>
                        <BarChart data={summaryData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Bar dataKey="value" fill="#A7F3D0" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                <div className="widget" style={{ gridColumn: "span 6" }}>
                    <h3>סטטוס דירות</h3>
                    <ResponsiveContainer width="100%" height={260}>
                        <PieChart>
                            <Pie
                                data={statusData}
                                dataKey="value"
                                nameKey="name"
                                outerRadius={90}
                                label
                            >
                                {statusData.map((_, i) => (
                                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip />
                        </PieChart>
                    </ResponsiveContainer>
                </div>

                <div className="widget" style={{ gridColumn: "span 12" }}>
                    <h3>דירות לפי פרויקטים</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={projectData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Line type="monotone" dataKey="value" stroke="#60A5FA" />
                        </LineChart>
                    </ResponsiveContainer>
                </div>

            </div>
        </div>
    );
}