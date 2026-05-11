import React, { useState } from 'react'
import { FaPlus } from 'react-icons/fa'
import { useDispatch, useSelector } from 'react-redux';
import { addRecipy } from './recipiesSlice';
import axios from 'axios';

const AddRecipy = () => {

    const currentUser = useSelector(state => state.users.loggedInUser);
    const dispatch = useDispatch()

    const [recipy, setRecipy] = useState({
        id: 0,
        name: "",
        desc: "",
        level: "",
        time: "",
        category: "",
        ingredients: [],
        instructions: "",
        img: "pizza.jpg",
        userId: 0,
        author: ""
    })

    const [ingredientValue, setIngredientValue] = useState("");
    const [ingredients, setIngredients] = useState([]);

    const onInputChange = (name, value) => {
        const modifiedRecipy = { ...recipy };
        modifiedRecipy[name] = typeof (value) == Number ? Number(value) : value;
        setRecipy(modifiedRecipy);
    }

    const addIngredient = () => {
        const modifiedIngredients = [...ingredients];
        modifiedIngredients.push(ingredientValue);
        setIngredients(modifiedIngredients);
    }

    const saveRecipy = () => {
        if(currentUser === null)
        {
           alert("מצטערים, זמנית לאניתן לשמור מתכונים נוספים באתר");
           return; 
        }
        const newRecipy = {...recipy}
        newRecipy.author = currentUser.username
        newRecipy.userId = currentUser.id

        newRecipy.ingredients = ingredients;
       axios.post("http://localhost:8000/addRecipy", newRecipy).then(res => {
            const newId = res.data.insertedId;
            newRecipy.id = newId;

            dispatch(addRecipy(newRecipy))
        })
    }

    return (
        <div >
            <form className='addRecipyForm'>
                <h1>הוספת מתכון חדש</h1>
                <label>שם המתכון </label>
                <input type="text" name="name" onChange={(e) => onInputChange(e.target.name, e.target.value)}/>
                <label>כמה מילים על המתכון  </label>
                <input type="text" name="desc" onChange={(e) => onInputChange(e.target.name, e.target.value)} />
                <label>קטגוריה </label>
                <input type="text" name="category" placeholder='מאפים / קינוחים / מנה ראשונה' onChange={(e) => onInputChange(e.target.name, e.target.value)}/>
                <label>מרכיבים </label>
                <div id="addIngredientForm">
                    <input type='text' name="ingredient" placeholder='דוגמא: 2 כוסות קמח....' onChange={e => setIngredientValue(e.target.value)} />
                    <button type="button" onClick={() => { addIngredient() }}>הוספת רכיב <FaPlus /></button>
                </div>
                <ul >
                    {ingredients.length == null ? "הכנס רכיבי מתכון" : ingredients.map(ing => <li>{ing}</li>)}
                </ul>
                <label>זמן הכנה </label>
                <input type="text" name="time" placeholder='30 דקות' onChange={(e) => onInputChange(e.target.name, e.target.value)}/>
                <label>רמת קושי </label>
                <input type="text" name="level" placeholder='קל / בינוני / קשה' onChange={(e) => onInputChange(e.target.name, e.target.value)}/>
                <label>אופן  ההכנה </label>
                <textarea  name="instructions" placeholder='הקלידי את ההנחיות כאן...' onChange={(e) => onInputChange(e.target.name, e.target.value)}/>

                <button type='button' onClick={() => { saveRecipy() }}>הוסף מתכון</button>
            </form>
        </div>
    )
}

export default AddRecipy