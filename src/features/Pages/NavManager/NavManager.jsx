import { useNavigate, useLocation } from "react-router-dom";
import { setIsManager } from "../../Store/ProjectSlice";
import { useDispatch } from "react-redux";
import "./NavManager.css";

export default function NavManager() {
    const navigate = useNavigate();
    const location = useLocation();
    const dispatch = useDispatch();

    const changeStatusManager = () => {
        dispatch(setIsManager(false));
        navigate("/");
    };

    const isActive = (path) => location.pathname === path;

    return (
        <div>
            <button
                className={isActive("/about") ? "project-button" : "manager-button"}
                onClick={() => navigate("/about")}
            >
                אודות
            </button>

            <button
                className={isActive("/details") ? "project-button" : "manager-button"}
                onClick={() => navigate("/details")}
            >
                צפיה בנתונים
            </button>

            <button
                className={isActive("/managerReports") ? "project-button" : "manager-button"}
                onClick={() => navigate("/managerReports")}
            >
                דוחות
            </button>

            <button
                className={isActive("/projects") ? "project-button" : "manager-button"}
                onClick={() => navigate("/projects")}
            >
                לפרויקטים
            </button>

             <button
                className={isActive("/calender") ? "project-button" : "manager-button"}
                onClick={() => navigate("/calendar")}
            >
                לוח שנה
            </button>

            <button className="manager-button" onClick={changeStatusManager}>
                התחברות כאורח
            </button>
            
        </div>

        
    );
}