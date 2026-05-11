import { createSlice } from "@reduxjs/toolkit";

const initialState = {
     users: [

        {
            id: 1,
            username: "חנה לוי",
            email: "m@gmail.com",
            password: "1234",
            favorites: [1]
        },
        {
            id: 2,
            username: "תרצה לוי",
            email: "ch@gmail.com",
            password: "1111",
            favorites: [1, 2]
        }
    ],

    loggedInUser: null,
    count: 0
}

//{reducer:?, actions:?}
const usersSlice = createSlice({
    name: "users",
    initialState,
    reducers: {
        //הרשמה
        onUserRegistered: (state, action) => {
            const newUser = action.payload
            state.users.push(newUser)
            state.loggedInUser = newUser
            state.count = state.count+1
        },

        //התחברות
        onUserLoggedIn: (state, action) => {
            const user = action.payload
            state.loggedInUser = user
        },

        //התנתקות
         onUserLoggedOut: (state) => {
            state.loggedInUser = null
            state.count = state.count-1
        },

        //הוספת מתכון מובחר
        addFavoriteRecipy: (state, action) => {
            const recipy = action.payload
            const index = state.users.findIndex(u => u.id === state.loggedInUser.id)
         state.users[index].favorites=[... state.users[index].favorites,recipy]   

            state.loggedInUser = state.users[index];
        }

        // addPerson: (state, action) => {
        //     const newUser = action.payload;
        //     state.usersArr.push(newUser);
        //     state.loggedInUser = newUser
        // }
    }
})

export const { onUserRegistered, onUserLoggedIn, onUserLoggedOut, addFavoriteRecipy } = usersSlice.actions;
export default usersSlice.reducer;