import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    recipies: [
        // {
        //     id: 1,
        //     name: "עוגת קפה מדהימה",
        //     desc: "עוגה קלילה ומהירה..... לכם ישאר רק להנות",
        //     level: "קל",
        //     time: "25 דקות",
        //     category: "עוגות",
        //     ingredients: [
        //         "3 כוסות קמח",
        //         "1 כוס סוכר",
        //         "2 ביצים",
        //         "1 כפית קפה"
        //     ],
        //     instructions: "ערבבי את הבלילה.  \n הכניסי לתנור \n אפי 20 דקות בחום של 180 מעלות",
        //     img: "p2.jpg",
        //     userId: 1,
        //     author:"חנה לוי"
        // },
        // {
        //     id: 2,
        //     name: "עוגת שוקולד טעימה",
        //     desc: "עוגה קלילה ומהירה..... לכם ישאר רק ללק את האצבעות",
        //     level: "קשה",
        //     time: "40 דקות",
        //     category: "עוגות",
        //     ingredients: [
        //         "3 כוסות קמח",
        //         "1 כוס סוכר",
        //         "1 חבילת שוקולד"
        //     ],
        //     instructions: "ערבבי את הבלילה.  \n הכניסי לתנור \n אפי 20 דקות בחום של 200 מעלות",
        //     img: "p3.jpg",
        //     userId: 1,
        //     author:"תרצה לוי"

        // }
    ]
}

//{reducer:?, actions:?}
    const recepiesSlice = createSlice({
    name: "users",
    initialState,
    reducers: { 
        addRecipy: (state, action) => {
            const newRecipy = action.payload
         state.recipies=[...state.recipies,newRecipy] //  state.recipies.push(newRecipy)   
        },

        setRecipy: (state, action) => {
            const recipies = action.payload
            state.recipies=recipies 
        }
    }
})

export const {addRecipy,setRecipy} = recepiesSlice.actions;
export default recepiesSlice.reducer;