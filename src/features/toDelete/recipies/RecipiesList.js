import React, { useEffect, useState } from 'react'
import Recipy from './Recipy'
import { useDispatch, useSelector } from 'react-redux'
import { setRecipy } from './recipiesSlice';
import axios from 'axios';

const RecipiesList = () => {

    const recipies = useSelector((state) => state.recipies.recipies);
    const[filteredRecipies, setFilteredRecipies] = useState([])
    const dispatch = useDispatch()

     useEffect(() => {
        axios.get("http://localhost:8000/getRecipies").then(res=>{
        var arr=res.data
        dispatch(setRecipy(arr))
        setFilteredRecipies(arr);
        })  
    }, [])

     const filterRecipies = (searchTxt) => {
        const newArr = recipies.filter(r => r.name.includes(searchTxt));
        setFilteredRecipies(newArr);
    }

    return (
        <div>
            <h1>נבחרת המתכונים שלנו</h1>
            <div id="search">
                <input  placeholder={"הקלד את מה שאתה רוצה לחפש..."} onChange={(e) => { filterRecipies(e.target.value); }} />
            </div>
            <div className='recipiesList'>
                 {filteredRecipies.map((r) => <Recipy id={r.id} author={r.author} name={r.name} img={r.img} level={r.level} time={r.time} numOfProducts={r.ingredients?.length} />)}
            </div>
        </div>
    )
}

export default RecipiesList