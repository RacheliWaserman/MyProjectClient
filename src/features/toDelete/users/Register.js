import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { onUserRegistered } from './usersSlice'
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Register = () => {

    const dispatch = useDispatch()
    const navigate = useNavigate();
    const users = useSelector((state) => state.users.users);

    const [nameValue, setNameValue] = useState("")
    const [emailValue, setEmailValue] = useState("")
    const [passWordValue, setPassWordValue] = useState("")
  
    const createPerson = () => {
    const user = users.find(u => u.email == emailValue);
       if (user != undefined)
            alert("האימייל כבר קיים במערכת");
        else {
            alert("נרשמת בהצלחה");
            const newUser = 
            {
                id: users.length + 1,
                userName: nameValue,
                email: emailValue,
                password: passWordValue,
                favorites:[]
            };
            axios.post("http://localhost:8000/register", newUser).then(res => {
                const newId = res.data.insertedId;
                newUser.id = newId;
                dispatch(onUserRegistered(newUser))
            })
        }
        
}
    return (
        <div>
            <form>
                <h1>הרשמה</h1>
                <label>שם משתמש</label>
                <input type="text" name="username" onChange={(e) => {setNameValue(e.target.value)}} />
                <label>אימייל </label>
                <input type="email" name="email" onChange={(e) => {setEmailValue(e.target.value)}}/>
                <label>סיסמא </label>
                <input type="password" name="pasword" onChange={(e) => {setPassWordValue(e.target.value)}}/>
                <Link className='link' to="/login">למעבר להתחברות</Link>
                <button type="button" onClick={() => { createPerson() }}>הרשם</button>
            </form>

        </div>

    )
}

export default Register