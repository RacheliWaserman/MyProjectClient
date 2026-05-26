import axios from "axios";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addProject, setIsManager } from "../../Store/ProjectSlice";
import NavManager from "../NavManager/NavManager";
import "./Projects.css";

/**
 * קומפוננטת Projects - מציגה את רשימת הפרויקטים ומאפשרת כניסה כמנהל
 */
export default function Projects() {

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const isManager = useSelector(state => state.projects.isManager);

    const [showFormManager, setShowFormManager] = useState(false);

    const [detailsManager, setDetailsManager] = useState({
        id: "",
        email: ""
    });

    const [projects, setProjects] = useState([]);

    /**
     * פונקציה לשליפת כל הפרויקטים מהשרת והעדכון ב־Redux ובסטייט המקומי
     */
    function getallProjects() {

        axios.get("https://localhost:7199/api/project/getallProjects")

            .then(res => {

                const projectFromServer = res.data;

                dispatch(addProject(projectFromServer));

                setProjects(projectFromServer);
            })

            .catch(err => {

                console.error("שגיאה בטעינת פרויקטים:", err);
            });
    }

    /**
     * פונקציה לבדיקת פרטי מנהל מול השרת
     */
    const handleSubmitManager = () => {

        const attempts = getManagerAttempts();

        const now = new Date();

        // בדיקה אם חסום
        if (attempts.blockedUntil && new Date(attempts.blockedUntil) > now) {

            alert(`חסמת זמנית! נסה שוב ב-${new Date(attempts.blockedUntil).toLocaleTimeString()}`);

            return;
        }

        axios.get(`https://localhost:7199/api/Manager/CheckManagerExist/${detailsManager.id}/${detailsManager.email}`)

            .then(res => {

                handleSuccess();

                dispatch(setIsManager(true));

                setShowFormManager(false);
            })

            .catch(err => {

                if (err.response && err.response.status === 404) {

                    handleFailedAttempt();
                }

                else {

                    console.error(err);

                    alert("שגיאה בשרת – נסה שוב מאוחר יותר.");
                }
            });
    };

    const managerAttemptsKey = "managerLoginAttempts";

    /**
     * מחזיר את הנתונים של ניסיונות כניסה
     */
    function getManagerAttempts() {

        const data = localStorage.getItem(managerAttemptsKey);

        return data
            ? JSON.parse(data)
            : { attempts: 0, blockedUntil: null };
    }

    /**
     * מעדכן את הנתונים של ניסיונות כניסה
     */
    function setManagerAttempts(attemptsObj) {

        localStorage.setItem(
            managerAttemptsKey,
            JSON.stringify(attemptsObj)
        );
    }

    /**
     * טיפול בכישלון ניסיון התחברות
     */
    function handleFailedAttempt() {

        let attempts = getManagerAttempts();

        attempts.attempts += 1;

        if (attempts.attempts >= 5) {

            attempts.blockedUntil = new Date(Date.now() + 5 * 60 * 1000);

            attempts.attempts = 0;

            alert("חסמת זמנית לאחר 5 ניסיונות שגויים. המתן 5 דקות.");
        }

        else {

            alert(`פרטי מנהל שגויים. נותרו ${5 - attempts.attempts} ניסיונות`);
        }

        setManagerAttempts(attempts);
    }

    /**
     * טיפול בהצלחה
     */
    function handleSuccess() {

        localStorage.removeItem(managerAttemptsKey);
        alert("התחברת בהצלחה כמנהל!");
    }

    // טעינת פרויקטים
    useEffect(() => {

        getallProjects();

    }, []);

    return (

        <div className="home-page">

            <header className="home-header">

                <h1>הפרויקטים שלנו</h1>

                <p>בחרו פרויקט כדי לצפות בדירות הזמינות.</p>

                {isManager && <NavManager />}

                {!isManager && (

                    <>

                        <button
                            className="project-button"
                            style={{
                                backgroundColor:
                                    window.location.pathname === "/"
                                        ? "#e8ca6a"
                                        : "#2aa3a3"
                            }}
                            onClick={() => setShowFormManager(true)}
                        >
                            כניסה כמנהל
                        </button>

                        <button
                            className="project-button"
                            style={{
                                backgroundColor:
                                    window.location.pathname === "/about"
                                        ? "#e8ca6a"
                                        : "#2aa3a3"
                            }}
                            onClick={() => navigate("/about")}
                        >
                            אודות
                        </button>

                        {/* כפתור חדש */}
                        <button
                            className="project-button"
                            style={{
                                backgroundColor:
                                    window.location.pathname === "/lead-history"
                                        ? "#e8ca6a"
                                        : "#2aa3a3"
                            }}
                            onClick={() => navigate("/lead-history")}
                        >
                           הסטוריה
                        </button>

                    </>
                )}

            </header>

            <div className="projects-grid">

                {projects.map((project) => (

                    <div
                        key={project.id}
                        style={{
                            backgroundImage: `url(/images/${project.image})`,
                            borderRadius: '20px'
                        }}
                        className="project-card"
                    >

                        <div className="project-overlay">

                            <h2>{project.name}</h2>

                            <p>{project.description}</p>

                            <button
                                className="project-button"
                                onClick={() => navigate(`/appartments/${project.id}`)}
                            >
                                לצפייה בדירות
                            </button>

                        </div>

                    </div>
                ))}

            </div>

            {showFormManager &&

                <div className="modal-overlay">

                    <div className="modal">

                        <h2 className="form-title">
                            טופס כניסת מנהל
                        </h2>

                        <div className="interest-form">

                            <form onSubmit={(e) => {

                                e.preventDefault();

                                const errors = [];

                                if (!/^\d{9}$/.test(detailsManager.id)) {

                                    errors.push(
                                        "תעודת זהות חייבת להכיל בדיוק 9 ספרות"
                                    );
                                }

                                if (!/^\S+@\S+\.\S+$/.test(detailsManager.email)) {

                                    errors.push("אימייל לא חוקי");
                                }

                                if (errors.length > 0) {

                                    alert(errors.join("\n"));

                                    return;
                                }

                                handleSubmitManager();
                            }}>

                                <div className="input-group">

                                    <label htmlFor="email">
                                        אימייל
                                    </label>

                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        placeholder="הכנס אימייל"
                                        value={detailsManager.email}
                                        onChange={e =>
                                            setDetailsManager(prev => ({
                                                ...prev,
                                                email: e.target.value
                                            }))
                                        }
                                        required
                                    />
                                </div>

                                <div className="input-group">

                                    <label htmlFor="id">
                                        תעודת זהות
                                    </label>

                                    <input
                                        type="text"
                                        id="id"
                                        name="id"
                                        placeholder="הכנס תעודת זיהות"
                                        value={detailsManager.id}
                                        onChange={e =>
                                            setDetailsManager(prev => ({
                                                ...prev,
                                                id: e.target.value
                                            }))
                                        }
                                        required
                                    />
                                </div>

                                <div className="modal-buttons">

                                    <button
                                        type="submit"
                                        className="save-button"
                                    >
                                        כניסה
                                    </button>

                                    <button
                                        type="button"
                                        className="back-button"
                                        onClick={() => setShowFormManager(false)}
                                    >
                                        חזור
                                    </button>

                                </div>

                            </form>

                        </div>

                    </div>

                </div>
            }

        </div>
    );
}