import { useState } from "react"
import { Link } from "react-router-dom"

const AdministratorLogin = () => {
    const[email, setEmail] = useState("")
    const[passWord, setPassWord] = useState("")

    return(
        <div>
            <h1>כניסה כמנהל</h1>
            <header>
                <nav>
                    <Link class="link" to="/home">דף הבית</Link>
                    <Link class="link" to="/about">אודות</Link>
                    <Link class="link" to="/administratorLogin">כניסה כמנהל</Link>
                    <Link class="link" to="/myHistory">ההיסטוריה שלי</Link>
                </nav>
            </header>
             <form>
                    <h1>התחברות</h1>
                    <label>אימייל </label>
                    <input type="email" name="email" onBlur={(e) => setEmail(e.target.value)} />
                    <label>סיסמא </label>
                    <input type="password" name="pasword" onBlur={(e) => setPassWord(e.target.value)} />
                    <button type="button" >התחבר</button>
                    {/* <Link className='link' to="/register">למעבר להרשמה</Link>
                    <button type="button" onClick={() => connect()}>התחבר</button> */}
                  </form>
        </div>
    )
}
export default AdministratorLogin