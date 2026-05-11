import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import Recipy from '../recipies/Recipy'

const UserProfile = () => {

   const  user = useSelector((state) => state.users.loggedInUser)
   const recipies = useSelector((state) => state.recipies.recipies)
   const navigate = useNavigate()

   const [fRecipy, setFRecipy] = useState([])
   const [uRecipy, setURecipy] = useState([])
   


  useEffect(() => {  
    
    if(user == null)
    navigate("/login")
    const arrFavoriate = []
    for (let i = 0; i < user?.favorites?.length; i++) {
    const favoriateRecipy = recipies?.find(r => r.id == user?.favorites[i]);
    arrFavoriate.push(favoriateRecipy)
   }
   const userRecipy = recipies?.filter(r => r.userId == user?.id);
   console.log(userRecipy);

   setFRecipy(arrFavoriate)
   setURecipy(userRecipy)
  }, [user?.favorites])

  
  return (
    <div>
        {user != null && <h1>שלום ל{user.userName}</h1>}

      <hr />
      <h2> :המתכונים שיצרת </h2>
      <div style={{display:'flex'}}>
        {uRecipy.map(r=><Recipy author={r?.author} name={r?.name} img={r?.img} level={r?.level} time={r?.time} numOfProducts={r?.ingredients.length} />)}
      </div>
      
      <hr />
      <h2> :המתכונים שאהבת </h2>
      <div style={{display:'flex'}}>
        {fRecipy.map(r=><Recipy author={r?.author} name={r?.name} img={r?.img} level={r?.level} time={r?.time} numOfProducts={r?.ingredients.length} />)}
      </div>
       
    </div>
  )
}

export default UserProfile