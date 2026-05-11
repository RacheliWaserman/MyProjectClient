import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

// const projects = [

//     { id: 1, name: "פרויקט הים הטורקיזי", description: "מגדלי יוקרה עם נוף לים, דירות 3–5 חדרים.", image: "/images/pic_1.jpg", },
//     { id: 2, name: "פרויקט הזהב העירוני", description: "מגורים במרכז העיר, קרוב לכל מה שחשוב.", image: "/images/pic_6.jpg", },
//     { id: 3, name: "פרויקט הטורקיז הירוק", description: "שכונה ירוקה ושקטה למשפחות, פארקים ושבילים.", image: "/images/pic_3.jpg", },
// ];

export default function Home() {
    const navigate = useNavigate();
    const handleViewApartments = (projectId) => { navigate(`/appartment/${projectId}`); };

    const [projects, setProjects] = useState([])
    function getallProjects()
    {
        axios.get("https://localhost:7120/Project/getallProjects").then(res=>{
            var projectFromServer = res.data
            setProjects(projectFromServer)
        })
    }
    return (
        <div className="home-page">
        <header className="home-header">
            <h1>הפרויקטים שלנו</h1>
            <p>בחרו פרויקט כדי לצפות בדירות הזמינות.</p>
        </header>
        <div className="projects-grid">
            {projects.map((project) =>
            (
                <div key={project.id}
                className="project-card" style={{ backgroundImage: `url(${project.image})` }} >
                <div className="project-overlay">
                    <h2>{project.name}</h2>
                    <p>{project.description}</p>
                    <button className="project-button" onClick={() => handleViewApartments(project.id)} > לצפייה בדירות </button>
                </div>
            </div>))}
        </div>
    </div>);
}

// const Home = () => {
//    const [customers,setustomers]=useState([])
// //   function getall() {
// //     axios.get("https://localhost:7120/Customer/GetAllAllowCustomer").then(res=>{
// //     var arr = res.data
// //     setustomers(arr)
// //     })
// //   }
//     return (
//         <div className='home'>
//             <h1>דף הבית</h1>
//             <header>
//                 <nav>
//                     <Link class="link" to="/home">דף הבית</Link>
//                     <Link class="link" to="/about">אודות</Link>
//                     <Link class="link" to="/administratorLogin">כניסה כמנהל</Link>
//                     <Link class="link" to="/myHistory">ההיסטוריה שלי</Link>
//                 </nav>
//             </header>
//             <div class="projectPage">
//                 <Project/>
//             </div>
//             {/* <button onClick={()=>{getall()}}>רשימת הלקוחות הרשאים לקנות:</button>
//             <div className='customers'>
//                 {customers.map(r => {
//                 return <div className="customer">
//                         <p>שם: {r.firstName} {r.lastName}</p>
//                         <p>מספר זהות: {r.id}</p>
//                         </div>
//                 })}
//             </div> */}
//         </div>
//     )
// }
//  export default Home