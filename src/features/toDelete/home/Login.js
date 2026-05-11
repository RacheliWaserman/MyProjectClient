import { Link, useNavigate } from "react-router-dom"

const Login = () => {
    const navigate = useNavigate(); 
    const navigateFunc = ()=>{
        navigate("/home")
    }
    return(
        <div>
            <h1>ברוכים הבאים לאתר העולמי שלנו</h1> 
            <header>
                <nav>
                    <button onClick={()=>{navigateFunc()}}>כניסה</button>                        
                </nav>
            </header>
        </div>
    )
}

export default Login