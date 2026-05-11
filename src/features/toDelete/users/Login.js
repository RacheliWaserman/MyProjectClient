import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import { onUserLoggedIn } from './usersSlice';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';

const Login = () => {

  const users = useSelector((state) => state.users.users);
  const dispatch = useDispatch();
  // const navigate = useNavigate();

  const[email, setEmail] = useState("")
  const[passWord, setPassWord] = useState("")

  const connect = () => {
    axios.post("http://localhost:8000/login", {email: email, password: passWord}).then(res=>{
      const user = res.data.currentUser
      console.log(user)
      if(user == undefined)
      {
        alert("הפרטים שגויים... אנא הכנס שנית")
      }
      else
      {
        alert("התחברת בהצלחה")
        dispatch(onUserLoggedIn(user))
      }
    })  
}
  return (

    <div>
      <form>
        <h1>התחברות</h1>
        <label>אימייל </label>
        <input type="email" name="email" onBlur={(e) => setEmail(e.target.value)} />
        <label>סיסמא </label>
        <input type="password" name="pasword" onBlur={(e) => setPassWord(e.target.value)} />
        <Link className='link' to="/register">למעבר להרשמה</Link>
        <button type="button" onClick={() => connect()}>התחבר</button>
      </form>
    </div>
  )
}

export default Login