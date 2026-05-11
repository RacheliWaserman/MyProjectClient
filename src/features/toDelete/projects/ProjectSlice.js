
const initialState = {
    projects: [
    ]
}

    const ProjectSlice = createSlice({
    name: "projects",
    initialState,
    reducers: { 
        addProject: (state, action) => {
            const newRecipy = action.payload
         state.recipies=[...state.recipies,newRecipy] //  state.recipies.push(newRecipy)   
        },

        setProject: (state, action) => {
            const recipies = action.payload
            state.recipies=recipies 
        }, 

        getProjectById: (state, action) => {
            const recipies = action.payload
            state.recipies=recipies 
        }, 

    }
})

export const {addRecipy,setRecipy} = ProjectSlice.actions;
export default ProjectSlice.reducer;