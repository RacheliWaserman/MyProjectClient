import { useNavigate } from "react-router-dom"

const Project = () => {
    const navigate = useNavigate()
    const navigateFunc=()=>{
        navigate("/appartments")
    }
    return(
        <div>
            <div class="project">
                <h3>פרויקט 1</h3>
                <p>פרטים:</p>
                <p>חקע הי9ם יה34 יון</p>
                <p>לרוטיק קעטו' גון'נ</p>
                <button onClick={()=>{navigateFunc()}}>לדירות</button>
            </div>
            <div class="project">
                <h3>פרויקט 2</h3>
                <p>פרטים:</p>
                <p> הי9ם כעעעע יון</p>
                <p>לרוטיק ' גוןע'נ</p>
                <button onClick={()=>{navigateFunc()}}>לדירות</button>            </div>
            <div class="project">
                <h3>פרויקט 3</h3>
                <p>פרטים:</p>
                <p>עגר הי9ם גכנ יון</p>
                <p>לרוטיק ג' גון'נ</p>
                <button onClick={()=>{navigateFunc()}}>לדירות</button>
            </div>
        </div>
    )
}
export default Project