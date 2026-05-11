import axios from "axios";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addProject, setIsManager } from "./ProjectSlice";
import NavManager from "./NavManager";
// import './App.css'; // ייבוא קובץ CSS

export default function Projects() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const isManager = useSelector(state => state.projects.isManager);
    const [showFormManager, setShowFormManager] = useState(false);
    const [detailsManager, setDetailsManager] = useState({ id: "", email: "" });
    const [projects, setProjects] = useState([]);

    function getallProjects() {
        axios.get("https://localhost:7199/api/project/getallProjects").then(res => {
            var projectFromServer = res.data;
            dispatch(addProject(projectFromServer));
            setProjects(projectFromServer);
        });
    }

    const handleSubmitManager = () => {
        axios.get(`https://localhost:7199/api/Manager/CheckManagerExist/${detailsManager.id}/${detailsManager.email}`)
            .then(() => {
                dispatch(setIsManager(true));
                setShowFormManager(false);
            })
            .catch(err => {
                console.error(err);
                alert("Error: Manager not found or invalid data.");
            });
    };

    useEffect(() => {
        getallProjects();
    }, []);

    return (
        <div className="home-page">
            <header className="home-header">
                <h1>הפרויקטים שלנו</h1>
                <p>בחרו פרויקט כדי לצפות בדירות הזמינות.</p>
                {isManager &&
                    <NavManager />
                }
                {!isManager && (
                    <>
                        <button
                            className="project-button"
                            style={{ backgroundColor: location.pathname === "/" ? "#e8ca6a" : "#2aa3a3" }}
                            onClick={() => setShowFormManager(true)}
                        >
                            כניסה כמנהל
                        </button>
                        <button
                            className="project-button"
                            style={{ backgroundColor: location.pathname === "/about" ? "#e8ca6a" : "#2aa3a3" }}
                            onClick={() => navigate("/about")}
                        >
                            אודות
                        </button>
                    </>
                )}
            </header>
            <div className="projects-grid">
                {projects.map((project) => (
                    <div key={project.id} style={{ backgroundImage: `url(/images/${project.image})`, borderRadius: '20px' }} className="project-card">
                        <div className="project-overlay">
                            <h2>{project.name}</h2>
                            <p>{project.description}</p>
                            <button className="project-button" onClick={() => navigate(`/appartments/${project.id}`)}>
                                לצפייה בדירות
                            </button>
                        </div>
                    </div>
                ))}
            </div>
            {/* הצגת טופס כניסה כמנהל */}
            {showFormManager && <div className="modal-overlay">
                <div className="modal">
                    <h2 className="form-title">טופס כניסת מנהל</h2>
                    <div className="interest-form">
                        <form onSubmit={(e) => {
                            e.preventDefault();
                            const errors = [];
                            // בדיקות תקינות
                            if (!/^\d{9}$/.test(detailsManager.id)) {
                                errors.push("תעודת זהות חייבת להכיל בדיוק 9 ספרות");
                            }
                            if (!/^\S+@\S+\.\S+$/.test(detailsManager.email)) {
                                errors.push("אימייל לא חוקי");
                            }
                            if (errors.length > 0) {
                                alert(errors.join("\n"));
                                return;
                            }

                            // אם הכל תקין – שליחה
                            handleSubmitManager();
                        }}>
                            <div className="input-group">
                                <label htmlFor="email">אימייל</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    placeholder="הכנס אימייל"
                                    value={detailsManager.email}
                                    onChange={e => setDetailsManager(prev => ({ ...prev, email: e.target.value }))}
                                    required
                                />
                            </div>
                            <div className="input-group">
                                <label htmlFor="id">תעודת זהות</label>
                                <input
                                    type="text"
                                    id="id"
                                    name="id"
                                    placeholder="הכנס תעודת זיהות"
                                    value={detailsManager.id}
                                    onChange={e => setDetailsManager(prev => ({ ...prev, id: e.target.value }))}
                                    required
                                />
                            </div>

                            <div className="modal-buttons">
                                <button type="submit" className="save-button">כניסה</button>
                                <button type="button" className="back-button" onClick={() => setShowFormManager(false)}>חזור</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>}
        </div>
    );
}
