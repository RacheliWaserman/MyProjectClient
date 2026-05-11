import { Link } from "react-router-dom"

const MyHistory = () => {
    return(
        <div>
            <h1>ההיסטוריה שלי</h1>
            <header>
                <nav>
                    <Link class="link" to="/home">דף הבית</Link>
                    <Link class="link" to="/about">אודות</Link>
                    <Link class="link" to="/administratorLogin">כניסה כמנהל</Link>
                    <Link class="link" to="/myHistory">ההיסטוריה שלי</Link>
                </nav>
            </header>
        </div>
    )
}
export default MyHistory