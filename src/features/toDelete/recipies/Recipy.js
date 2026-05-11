import React, { useEffect, useState } from 'react'
import { FaClock, FaHeart, FaRegHeart, FaTwitter } from "react-icons/fa"
import { FaRegUser, FaUser } from 'react-icons/fa6'
import { IoFastFoodOutline } from 'react-icons/io5'
import { PiCookingPot } from 'react-icons/pi'
import { SiLevelsdotfyi } from 'react-icons/si'
import { useDispatch, useSelector } from 'react-redux'
import { addFavoriteRecipy } from '../users/usersSlice'
import { setRecipy } from './recipiesSlice'
import { Link } from 'react-router-dom'
import axios from 'axios'

const Recipy = ({id, author, name, img, level, time, numOfProducts}) => {
    const dispatch = useDispatch()
    const  user = useSelector((state) => state.users.loggedInUser)
    const [love,setLove] = useState(0);

    const ILoveIt = (id) => {
        if(love == 1)
            setLove(0);
        else
            setLove(1);
        dispatch(addFavoriteRecipy(id));
    }

    useEffect(()=> {
//////////////////////////////////////////////  השגיאה  !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
//Network Error
//AxiosError: Network Error
    //at XMLHttpRequest.handleError (http://localhost:3000/static/js/bundle.js:8858:14)
    //at Axios.request (http://localhost:3000/static/js/bundle.js:9296:41)//                 
            const u = user?.favorites?.find(l => l.id == id)
            if(u != null)
                if(love == 1)
                    setLove(0)
                else
                    setLove(1)    
    }, []) 

    

    return (
        <div className='recipy'>
            <div className='recipiyHeader'>
                <p class="author">  <span><FaUser /></span>{author}</p>
                <hr />
                <button type='button' style={{color: love == 1 ? 'red' : 'gray'}}  onClick={() => {ILoveIt(id)} }><FaRegHeart /></button>
            </div>
            <img src={"/images/recipies/" + img }/>
            <h1>{name}</h1>
            <div className="details">
                <p> {numOfProducts} <IoFastFoodOutline /></p>
                <p> {time} <FaClock /></p>
                <p> {level} <SiLevelsdotfyi /></p>
            </div>
            <Link to= {`/details/${id}`} className='link'>לפרטים</Link>
        </div>
    )
}
export default Recipy